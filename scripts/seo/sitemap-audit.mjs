#!/usr/bin/env node
/**
 * Sitemap full audit script for myphuquoc.net
 * - Uses only Node built-in modules & global fetch (no external dependencies)
 * - Recursively reads sitemap index & child sitemaps
 * - Concurrency: 6, delay between requests: 200ms, timeout: 20s, 1 retry on failure
 * - CLI options: --limit N, --out <path>, --sitemap <url>
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_SITEMAP = 'https://myphuquoc.net/sitemap.xml';
const CONCURRENCY = 6;
const REQUEST_DELAY_MS = 200;
const TIMEOUT_MS = 20_000;
const MAX_RETRIES = 1;
const USER_AGENT = 'MyPhuQuoc-SitemapAudit/1.0 (+https://myphuquoc.net)';

function parseArgs(argv) {
  const opts = {
    sitemap: DEFAULT_SITEMAP,
    limit: null,
    out: null,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--limit' && argv[i + 1] !== undefined) {
      const n = Number.parseInt(argv[++i], 10);
      if (!Number.isFinite(n) || n < 0) {
        throw new Error(`Invalid --limit value: ${argv[i]}`);
      }
      opts.limit = n;
    } else if (arg.startsWith('--limit=')) {
      const n = Number.parseInt(arg.slice('--limit='.length), 10);
      if (!Number.isFinite(n) || n < 0) {
        throw new Error(`Invalid --limit value: ${arg}`);
      }
      opts.limit = n;
    } else if (arg === '--out' && argv[i + 1] !== undefined) {
      opts.out = argv[++i];
    } else if (arg.startsWith('--out=')) {
      opts.out = arg.slice('--out='.length);
    } else if (arg === '--sitemap' && argv[i + 1] !== undefined) {
      opts.sitemap = argv[++i];
    } else if (arg.startsWith('--sitemap=')) {
      opts.sitemap = arg.slice('--sitemap='.length);
    } else if (arg === '-h' || arg === '--help') {
      console.log(
        'Usage: node scripts/seo/sitemap-audit.mjs [--sitemap <url>] [--limit <N>] [--out <path>]'
      );
      process.exit(0);
    }
  }

  return opts;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function decodeHtmlEntities(str) {
  if (!str) return str;
  const named = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    ndash: '–',
    mdash: '—',
    middot: '·',
  };
  return str.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (match, entity) => {
    if (entity.startsWith('#x') || entity.startsWith('#X')) {
      const code = Number.parseInt(entity.slice(2), 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    if (entity.startsWith('#')) {
      const code = Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return named[entity] ?? match;
  });
}

async function fetchWithRetry(url, retries = MAX_RETRIES) {
  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: {
          'user-agent': USER_AGENT,
          accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      });
      // Retry once on transient 5xx or 429 errors
      if ((res.status >= 500 || res.status === 429) && attempt < retries) {
        await res.arrayBuffer().catch(() => {});
        await sleep(500);
        continue;
      }
      const text = await res.text();
      return {
        status: res.status,
        finalUrl: res.url || url,
        text,
        error: null,
      };
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await sleep(500);
      }
    }
  }
  return {
    status: null,
    finalUrl: null,
    text: '',
    error: lastError ? String(lastError.message || lastError) : 'Unknown fetch error',
  };
}

function extractXmlTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)</${tagName}>`, 'i');
  const m = block.match(re);
  if (!m) return null;
  return decodeHtmlEntities(m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim());
}

async function collectSitemapUrls(sitemapUrl, visited = new Set()) {
  if (visited.has(sitemapUrl)) return [];
  visited.add(sitemapUrl);

  const res = await fetchWithRetry(sitemapUrl);
  if (res.status !== 200 || !res.text) {
    throw new Error(
      `Failed to fetch sitemap ${sitemapUrl}: status=${res.status}, error=${res.error}`
    );
  }

  const xml = res.text;
  const entries = [];

  // Check if this is a sitemap index
  if (/<sitemapindex[\s>]/i.test(xml)) {
    const sitemapBlocks = xml.match(/<sitemap\b[^>]*>[\s\S]*?<\/sitemap>/gi) || [];
    for (const block of sitemapBlocks) {
      const loc = extractXmlTag(block, 'loc');
      if (loc) {
        await sleep(REQUEST_DELAY_MS);
        const childEntries = await collectSitemapUrls(loc, visited);
        entries.push(...childEntries);
      }
    }
    return entries;
  }

  // Regular urlset
  const urlBlocks = xml.match(/<url\b[^>]*>[\s\S]*?<\/url>/gi) || [];
  for (const block of urlBlocks) {
    const loc = extractXmlTag(block, 'loc');
    if (!loc) continue;
    const lastmod = extractXmlTag(block, 'lastmod');
    entries.push({
      url: loc,
      sitemapLastmod: lastmod || null,
    });
  }

  return entries;
}

function parseAttributes(tagStr) {
  const attrs = {};
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  // Skip the tag name itself
  const firstSpace = tagStr.search(/\s/);
  if (firstSpace === -1) return attrs;
  const body = tagStr.slice(firstSpace);
  let m;
  while ((m = attrRe.exec(body)) !== null) {
    const key = m[1].toLowerCase();
    const val = m[2] ?? m[3] ?? m[4] ?? '';
    attrs[key] = decodeHtmlEntities(val.trim());
  }
  return attrs;
}

function parseHtmlMetadata(html) {
  // Strip script/style/noscript/template blocks to avoid false positives
  const cleaned = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  // Title
  let title = null;
  const titleMatch = cleaned.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (titleMatch) {
    const t = decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, ' ').trim();
    title = t.length > 0 ? t : null;
  }

  // Meta robots
  const robotsValues = [];
  const metaMatches = cleaned.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metaMatches) {
    const attrs = parseAttributes(tag);
    if (attrs.name && attrs.name.toLowerCase() === 'robots' && attrs.content) {
      robotsValues.push(attrs.content);
    }
  }
  const metaRobots = robotsValues.length > 0 ? robotsValues.join(', ') : null;

  // Canonical & hreflang links
  let canonical = null;
  const hreflang = [];
  const linkMatches = cleaned.match(/<link\b[^>]*>/gi) || [];
  for (const tag of linkMatches) {
    const attrs = parseAttributes(tag);
    if (!attrs.rel) continue;
    const rels = attrs.rel.toLowerCase().split(/\s+/);
    if (rels.includes('canonical') && attrs.href && canonical === null) {
      canonical = attrs.href;
    }
    if (rels.includes('alternate') && attrs.hreflang && attrs.href) {
      hreflang.push({
        lang: attrs.hreflang,
        href: attrs.href,
      });
    }
  }

  const hasXDefault = hreflang.some((h) => h.lang.toLowerCase() === 'x-default');

  return {
    canonical,
    metaRobots,
    title,
    hreflang,
    hasXDefault,
  };
}

async function auditUrl(entry) {
  const res = await fetchWithRetry(entry.url);
  if (res.status === null) {
    return {
      url: entry.url,
      status: null,
      finalUrl: null,
      canonical: null,
      metaRobots: null,
      title: null,
      hreflang: [],
      hasXDefault: false,
      sitemapLastmod: entry.sitemapLastmod,
      error: res.error,
    };
  }

  const meta = parseHtmlMetadata(res.text);
  return {
    url: entry.url,
    status: res.status,
    finalUrl: res.finalUrl,
    canonical: meta.canonical,
    metaRobots: meta.metaRobots,
    title: meta.title,
    hreflang: meta.hreflang,
    hasXDefault: meta.hasXDefault,
    sitemapLastmod: entry.sitemapLastmod,
  };
}

async function runPool(items, concurrency, delayMs, workerFn) {
  const results = new Array(items.length);
  let nextIndex = 0;
  let completed = 0;

  async function worker(workerId) {
    // Stagger initial starts slightly
    if (workerId > 0) {
      await sleep(Math.min(delayMs, 50) * workerId);
    }
    while (true) {
      const idx = nextIndex++;
      if (idx >= items.length) break;
      results[idx] = await workerFn(items[idx], idx);
      completed++;
      if (completed % 100 === 0 || completed === items.length) {
        process.stderr.write(`[sitemap-audit] ${completed}/${items.length} done\n`);
      }
      if (nextIndex < items.length) {
        await sleep(delayMs);
      }
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, (_, i) => worker(i));
  await Promise.all(workers);
  return results;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  process.stderr.write(`[sitemap-audit] Fetching sitemap: ${opts.sitemap}\n`);

  const rawEntries = await collectSitemapUrls(opts.sitemap);

  // Deduplicate by URL while preserving order
  const seen = new Set();
  const deduped = [];
  for (const e of rawEntries) {
    if (!seen.has(e.url)) {
      seen.add(e.url);
      deduped.push(e);
    }
  }

  const target = opts.limit !== null ? deduped.slice(0, opts.limit) : deduped;
  process.stderr.write(
    `[sitemap-audit] Collected ${deduped.length} URLs (auditing ${target.length}, concurrency=${CONCURRENCY}, delay=${REQUEST_DELAY_MS}ms)\n`
  );

  const results = await runPool(target, CONCURRENCY, REQUEST_DELAY_MS, auditUrl);
  const json = JSON.stringify(results, null, 2);

  if (opts.out) {
    const outPath = path.resolve(opts.out);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, json + '\n', 'utf8');
    process.stderr.write(`[sitemap-audit] Wrote ${results.length} records to ${outPath}\n`);
  } else {
    process.stdout.write(json + '\n');
  }
}

main().catch((err) => {
  console.error('[sitemap-audit] Fatal error:', err);
  process.exit(1);
});
