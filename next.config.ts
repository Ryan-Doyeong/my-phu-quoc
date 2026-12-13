import type { NextConfig } from 'next'

const BANNED_GOOGLE_API_ENV_KEYS = [
  'GOOGLE_PLACES_API_KEY',
  'GOOGLE_MAPS_API_KEY',
  'NEXT_PUBLIC_GOOGLE_PLACES_API_KEY',
  'NEXT_PUBLIC_GOOGLE_MAPS_API_KEY',
] as const

for (const key of BANNED_GOOGLE_API_ENV_KEYS) {
  if (process.env[key]?.trim()) {
    throw new Error(
      `[Banned Config] ${key} 사용이 원천 금지되어 있습니다 (베트남 현지 사용 불가 정책). 환경변수에서 제거하고 무키 공개 Google Maps URL(lib/mapsLink.ts)만 사용하세요.`
    )
  }
}

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: 'https', hostname: '**' }] },
  experimental: {
    cpus: 4,
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.myphuquoc.net' }],
        destination: 'https://myphuquoc.net/:path*',
        permanent: true,
      },
      // P1-FIX-A (2026-12-13): 깨진 리디렉션 체인 교정 (오탈자 대상 자체가 비공개 404 → 최종 200 허브로 단일 301)
      {
        source: '/business/sunset-house-phu-quoc-buggy-sevices',
        destination: '/taxi-tour',
        statusCode: 301,
      },
      {
        source: '/:locale(en|vi)/business/sunset-house-phu-quoc-buggy-sevices',
        destination: '/taxi-tour',
        statusCode: 301,
      },
      {
        source: '/tw/business/sunset-house-phu-quoc-buggy-sevices',
        destination: '/zh/taxi-tour',
        statusCode: 301,
      },
      {
        source: '/:locale(ko|zh|ru|ja|hi)/business/sunset-house-phu-quoc-buggy-sevices',
        destination: '/:locale/taxi-tour',
        statusCode: 301,
      },
      {
        source: '/business/l-a-hillside-aparment-sunset-town-phu-quoc',
        destination: '/hotels',
        statusCode: 301,
      },
      {
        source: '/:locale(en|vi)/business/l-a-hillside-aparment-sunset-town-phu-quoc',
        destination: '/hotels',
        statusCode: 301,
      },
      {
        source: '/tw/business/l-a-hillside-aparment-sunset-town-phu-quoc',
        destination: '/zh/hotels',
        statusCode: 301,
      },
      {
        source: '/:locale(ko|zh|ru|ja|hi)/business/l-a-hillside-aparment-sunset-town-phu-quoc',
        destination: '/:locale/hotels',
        statusCode: 301,
      },
      // P1-FIX-A (2026-12-13): /vi/ 비공개 업체 체인 오류 교정 (단일 301 → 영문 카테고리 허브 200)
      {
        source: '/vi/business/mia-phu-quoc',
        destination: '/directory/bars',
        statusCode: 301,
      },
      {
        source: '/vi/business/coconut-spa-cafe',
        destination: '/directory/wellness',
        statusCode: 301,
      },
      // P1-FIX-A (2026-12-13): 동일 업체 구 슬러그 → 정식 슬러그 1:1 301 (3종, 언어 유지, /tw/ → /zh/). 메종 카이저(지점 2곳, PR #173)·루미 스파(주소 다름)는 제외
      ...[
        ['maharaja-lounge-100-pure-veg-authentic-indian-restaurant-sunset-town', 'maharaja-lounge-sunset-town'],
        ['nha-thuoc-fpt-long-chau', 'fpt-long-chau-an-thoi'],
        ['pharmacy-amalfi-67-sunset-town-phuong-an-thoi-dac-khu-phu-quoc', 'pharmacy-amalfi-67-sunset-town'],
      ].flatMap(([oldSlug, newSlug]) => [
        {
          source: `/business/${oldSlug}`,
          destination: `/business/${newSlug}`,
          statusCode: 301 as const,
        },
        {
          source: `/:locale(en|vi)/business/${oldSlug}`,
          destination: `/business/${newSlug}`,
          statusCode: 301 as const,
        },
        {
          source: `/tw/business/${oldSlug}`,
          destination: `/zh/business/${newSlug}`,
          statusCode: 301 as const,
        },
        {
          source: `/:locale(ko|zh|ru|ja|hi)/business/${oldSlug}`,
          destination: `/:locale/business/${newSlug}`,
          statusCode: 301 as const,
        },
      ]),
      // 시맨틱 슬러그 전환 (2026-11-15): SOLANA Spa Sunset Town Phú Quốc 임시 슬러그 -> 정식 슬러그 301 영구 리다이렉트
      {
        source: '/business/sunset-place-9',
        destination: '/business/solana-spa-sunset-town-phu-quoc',
        statusCode: 301,
      },
      {
        source: '/en/business/sunset-place-9',
        destination: '/business/solana-spa-sunset-town-phu-quoc',
        statusCode: 301,
      },
      {
        source: '/:locale(ko|zh|ru|ja|hi|vi)/business/sunset-place-9',
        destination: '/:locale/business/solana-spa-sunset-town-phu-quoc',
        statusCode: 301,
      },
      // Search Console 404 정리 (2026-11-09): 옛 워드프레스 한글 슬러그 -> 새 사이트 대응 페이지 301
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%ED%98%B8%ED%85%94',  // /푸꾸옥-호텔
        destination: '/ko/hotels',
        permanent: true,
      },
      {
        source: '/category/%ED%91%B8%EA%BE%B8%EC%98%A5-%ED%98%B8%ED%85%94',  // /category/푸꾸옥-호텔
        destination: '/ko/hotels',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%97%AC%ED%96%89-%EC%A4%80%EB%B9%84-%EB%B0%8F-%EC%A3%BC%EC%9D%98%EC%82%AC%ED%95%AD',  // /푸꾸옥-여행-준비-및-주의사항
        destination: '/ko/news',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%84%A0%EC%85%8B%ED%83%80%EC%9A%B4-%ED%8B%B0%EC%BC%93-%EC%B5%9C%EC%A0%80%EA%B0%80-%EA%B5%AC%EB%A7%A4',  // /푸꾸옥-선셋타운-티켓-최저가-구매
        destination: '/ko/sunset-town-shows',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%84%A0%EC%85%8B%ED%83%80%EC%9A%B4-%ED%8B%B0%EC%BC%93-%EC%B5%9C%EC%A0%80%EA%B0%80-%EA%B5%AC%EB%A7%A4-2',  // /푸꾸옥-선셋타운-티켓-최저가-구매-2
        destination: '/ko/sunset-town-shows',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%88%EC%82%AC%EC%A7%80-%EB%A3%A8%EB%AF%B8%EC%8A%A4%ED%8C%8C',  // /푸꾸옥-마사지-루미스파
        destination: '/ko/directory/wellness',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%ED%8A%B8%EB%A1%9C%ED%94%BC%EC%B9%B4-%ED%8E%98%EC%8A%A4%ED%8A%B8',  // /푸꾸옥-트로피카-페스트
        destination: '/ko/events',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%EC%B6%94%EC%B2%9C-%EB%B0%A9%EB%B2%952',  // /푸꾸옥-맛집-추천-방법2
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%97%AC%ED%96%89-%EC%B6%94%EC%B2%9C-%EB%B0%A9%EB%B2%953',  // /푸꾸옥-여행-추천-방법3
        destination: '/ko/itineraries',
        permanent: true,
      },
      {
        source: '/home/about',
        destination: '/ko/about',
        permanent: true,
      },
      // Search Console 404 정리 2차 (2026-11-09): 나머지 옛 워드프레스 슬러그 -> 새 사이트 대응 페이지 301 (slider-2, 강릉 아르떼뮤지엄은 대응 페이지 없어 404 유지)
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%97%AC%ED%96%89-%EA%B1%B4%EA%B0%95',  // /푸꾸옥-여행-건강
        destination: '/ko/emergency',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%B3%91%EC%9B%90',  // /푸꾸옥-병원
        destination: '/ko/emergency',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80-3',  // /푸꾸옥-맛집-한국관-3
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%EC%B6%94%EC%B2%9C-%EB%B0%A9%EB%B2%951',  // /푸꾸옥-맛집-추천-방법1
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%EC%84%A0%EC%85%8B%EB%B6%84%EC%8B%9D',  // /푸꾸옥-맛집-선셋분식
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91',  // /푸꾸옥-맛집
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%EC%97%90%EB%A6%AD%EC%B9%B4%EC%9D%B4%EC%A0%80',  // /푸꾸옥-맛집-에릭카이저
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%8D%BC%ED%8B%B4-%ED%95%98%EB%85%B8%EC%9D%B4',  // /푸꾸옥-맛집-퍼틴-하노이
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-apec',  // /푸꾸옥-apec
        destination: '/ko/news',
        permanent: true,
      },
      {
        source: '/apec-%ED%91%B8%EA%BE%B8%EC%98%A5-2',  // /apec-푸꾸옥-2
        destination: '/ko/news',
        permanent: true,
      },
      {
        source: '/category/info/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%97%AC%ED%96%89',  // /category/info/푸꾸옥-여행
        destination: '/ko/news',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%88%EC%82%AC%EC%A7%80-%ED%95%9C%EC%A6%88',  // /푸꾸옥-마사지-한즈
        destination: '/ko/directory/wellness',
        permanent: true,
      },
      {
        source: '/2026-%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%84%A0%EC%85%8B%ED%83%80%EC%9A%B4-%EA%B1%B0%EB%A6%AC-%EB%B6%84%EC%84%9D',  // /2026-푸꾸옥-선셋타운-거리-분석
        destination: '/ko/zones/sunset-town',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%84%A0%EC%85%8B%ED%83%80%EC%9A%B4-%EC%A7%80%EB%8F%84',  // /푸꾸옥-선셋타운-지도
        destination: '/ko/map',
        permanent: true,
      },
      {
        source: '/category/%ED%91%B8%EA%BE%B8%EC%98%A5-%ED%88%AC%EC%96%B4',  // /category/푸꾸옥-투어
        destination: '/ko/activities',
        permanent: true,
      },
      // Search Console 404 정리 3차 (2026-12-06): 옛 워드프레스 404 주소 7건 -> 새 사이트 대응 페이지 301 (/wp-admin/admin-ajax.php는 404 유지)
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%ED%98%BC%EB%98%94%EC%84%AC-%EC%BC%80%EC%9D%B4%EB%B8%94%EC%B9%B4',  // /푸꾸옥-혼똔섬-케이블카
        destination: '/ko/news/hon-thom-cable-car-tickets-hours-2026',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%86%8C%EC%8B%9D',  // /푸꾸옥-소식
        destination: '/ko/news',
        permanent: true,
      },
      {
        source: '/category/%ED%91%B8%EA%BE%B8%EC%98%A5-%EC%86%8C%EC%8B%9D',  // /category/푸꾸옥-소식
        destination: '/ko/news',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91-%ED%95%9C%EA%B5%AD%EA%B4%80',  // /푸꾸옥-맛집-한국관
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/category/%ED%91%B8%EA%BE%B8%EC%98%A5-%EB%A7%9B%EC%A7%91',  // /category/푸꾸옥-맛집
        destination: '/ko/directory/dining',
        permanent: true,
      },
      {
        source: '/%ED%91%B8%EA%BE%B8%EC%98%A5-%ED%98%B8%ED%85%94-%EC%B4%9D%EC%A0%95%EB%A6%AC',  // /푸꾸옥-호텔-총정리
        destination: '/ko/hotels',
        permanent: true,
      },
      {
        source: '/post-slider/slider-2',
        destination: '/ko',
        permanent: true,
      },
      // Ryan 15차 지시: /partners, /for-businesses 6개 언어 홈으로 임시 리다이렉트 (307)
      {
        source: '/partners',
        destination: '/',
        permanent: false,
      },
      {
        source: '/partners/:path*',
        destination: '/',
        permanent: false,
      },
      {
        source: '/:locale(ko|zh|ru|ja|hi)/partners',
        destination: '/:locale',
        permanent: false,
      },
      {
        source: '/:locale(ko|zh|ru|ja|hi)/partners/:path*',
        destination: '/:locale',
        permanent: false,
      },
      {
        source: '/en/partners',
        destination: '/',
        permanent: false,
      },
      {
        source: '/en/partners/:path*',
        destination: '/',
        permanent: false,
      },
      {
        source: '/for-businesses',
        destination: '/',
        permanent: false,
      },
      {
        source: '/for-businesses/:path*',
        destination: '/',
        permanent: false,
      },
      {
        source: '/:locale(ko|zh|ru|ja|hi)/for-businesses',
        destination: '/:locale',
        permanent: false,
      },
      {
        source: '/:locale(ko|zh|ru|ja|hi)/for-businesses/:path*',
        destination: '/:locale',
        permanent: false,
      },
      {
        source: '/en/for-businesses',
        destination: '/',
        permanent: false,
      },
      {
        source: '/en/for-businesses/:path*',
        destination: '/',
        permanent: false,
      },
    ]
  },
}
export default nextConfig
