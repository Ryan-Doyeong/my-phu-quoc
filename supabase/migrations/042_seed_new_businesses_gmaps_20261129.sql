-- =============================================================================
-- Supabase Migration: 042_seed_new_businesses_gmaps_20261129.sql
-- 근거: 2026-11-29 구글맵 신규 업체 발굴 (안티 후보 33곳 → 구글맵 프로필 직접 확인 → 19곳 확정)
-- 내용: 선셋타운·안터이 인근 업체 신규 Upsert (status=published)
-- 참고: Khem Beach 존 업체는 앱 아키텍처상 data/khem-beach-businesses.json 에서 직접 서빙되므로 본 마이그레이션 대상 아님
-- 되돌리기: 아래 slug 들의 status 를 'archived' 로 변경 (삭제 금지)
-- =============================================================================

BEGIN;

-- [local-sunset-315] Times Corner Sky Bar - Rooftop Sunset & Fireworks View (times-corner-sky-bar-sunset-town)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'times-corner-sky-bar-sunset-town', '타임즈 코너 스카이 바 (Times Corner Sky Bar)', 'bars', 'bar',
  'Rooftop bar of the Times Corner hotel on Amalfi Street, with views over Sunset Town for the sunset and the nightly fireworks. It opens in the afternoon from 3 PM.', 'Quầy bar sân thượng của khách sạn Times Corner trên đường Amalfi, ngắm hoàng hôn và pháo hoa đêm của Sunset Town. Mở cửa từ 15:00.', '아말피 거리 타임즈 코너 호텔 루프톱에 있는 바로, 선셋타운의 일몰과 야간 불꽃놀이를 내려다보며 음료를 즐길 수 있습니다. 오후 3시부터 영업합니다.',
  '52 Đường Amalfi, Sunset Town, An Thới, Phú Quốc, An Giang, Vietnam', 'Times Corner Sky Bar - Rooftop Sunset & Fireworks View', 'https://www.google.com/maps/place/Times+Corner+Sky+Bar+-+Rooftop+Sunset+%26+Fireworks+View/data=!4m2!3m1!1s0x31a7970012027603:0x9732fc4485098f0f', NULL,
  '+84 855 655 569', 'http://timescornerphuquoc.com/dining/skybar', '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/times-corner-sky-bar-sunset-town-1.webp', '/covers-photo/times-corner-sky-bar-sunset-town-2.webp', '/covers-photo/times-corner-sky-bar-sunset-town-3.webp', '/covers-photo/times-corner-sky-bar-sunset-town-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['Rooftop Bar', 'Cocktail Bar', 'Sunset View', 'Fireworks View', 'Sunset Town']::text[], '{}'::text[], 10.0285947, 104.0085258,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-316] ỐC BÙNG BINH 2 (oc-bung-binh-2-an-thoi)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'oc-bung-binh-2-an-thoi', '옥 붕 빈 2 (Ốc Bùng Binh 2)', 'dining', 'seafood',
  'Local seafood and snail (ốc) eatery on Nguyễn Văn Cừ Street in An Thới, a casual spot for Vietnamese-style shellfish dishes that stays open late, until 1 AM.', 'Quán ốc và hải sản bình dân trên đường Nguyễn Văn Cừ, An Thới, chuyên các món ốc kiểu Việt, mở cửa đến 1 giờ sáng.', '안터이 응우옌반꾸 거리에 있는 로컬 해산물·달팽이(옥, Ốc) 요리 전문점으로, 베트남식 조개·고둥 요리를 편하게 즐길 수 있으며 새벽 1시까지 영업합니다.',
  '332 Đường Nguyễn Văn Cừ, Ấp 6, An Thới, Phú Quốc, An Giang, Vietnam', 'ỐC BÙNG BINH 2', 'https://www.google.com/maps/place/%E1%BB%90C+B%C3%99NG+BINH+2/data=!4m2!3m1!1s0x31a79700525bc879:0xe5819aacbacd4c93', NULL,
  '+84 989 170 072', 'https://www.facebook.com/share/1EUave6SLS/', '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/oc-bung-binh-2-an-thoi-1.webp', '/covers-photo/oc-bung-binh-2-an-thoi-2.webp', '/covers-photo/oc-bung-binh-2-an-thoi-3.webp', '/covers-photo/oc-bung-binh-2-an-thoi-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['Seafood', 'Snails (Ốc)', 'Local Eatery', 'Nearby (An Thoi)']::text[], ARRAY['Nearby (An Thoi)']::text[], 10.0312081, 104.0173955,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-317] Eggyolk Coffee Phu Quoc (eggyolk-coffee-phu-quoc-sunset-town)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'eggyolk-coffee-phu-quoc-sunset-town', '에그욕 커피 (Eggyolk Coffee Phu Quoc)', 'bars', 'cafe',
  'Coffee shop at the south wing of Kiss Bridge in Sunset Town, known for Vietnamese egg coffee and a handy stop while visiting the bridge. Open until 8:30 PM.', 'Quán cà phê tại cánh nam Cầu Hôn (Kiss Bridge), Sunset Town, nổi tiếng với cà phê trứng, điểm dừng chân tiện lợi khi tham quan cầu. Mở cửa đến 20:30.', '선셋타운 키스 브릿지 남쪽 윙에 있는 카페로, 베트남식 에그 커피로 알려져 있어 키스 브릿지 방문 중 들르기 좋습니다. 저녁 8시 30분까지 영업합니다.',
  'Kiss Bridge (South Wing), Sunset Town, An Thới, Phú Quốc, An Giang, Vietnam', 'Eggyolk Coffee Phu Quoc', 'https://www.google.com/maps/place/Eggyolk+Coffee+Phu+Quoc/data=!4m2!3m1!1s0x31a7954cfc572495:0xf0fbf907645fe636', NULL,
  '+84 944 112 655', 'https://eggyolk.vn/', '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/eggyolk-coffee-phu-quoc-sunset-town-1.webp', '/covers-photo/eggyolk-coffee-phu-quoc-sunset-town-2.webp', '/covers-photo/eggyolk-coffee-phu-quoc-sunset-town-3.webp', '/covers-photo/eggyolk-coffee-phu-quoc-sunset-town-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['Cafe', 'Egg Coffee', 'Kiss Bridge', 'Sunset Town']::text[], '{}'::text[], 10.0270361, 104.0051946,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-318] SURA (sura-korean-bbq-sunset-town)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'sura-korean-bbq-sunset-town', '수라 (SURA Korean BBQ)', 'dining', 'korean',
  'Korean barbecue restaurant on Venice Street (66 Địa Trung Hải) in Sunset Town, grilling Korean-style meats at the table. Open until 10 PM.', 'Nhà hàng thịt nướng Hàn Quốc trên đường Venice (66 Địa Trung Hải), Sunset Town, nướng thịt kiểu Hàn ngay tại bàn. Mở cửa đến 22:00.', '선셋타운 베니스 거리(66 Địa Trung Hải)에 있는 한식 바비큐 전문점으로, 테이블에서 직접 구워 먹는 한국식 고기구이를 즐길 수 있습니다. 밤 10시까지 영업합니다.',
  '66 Địa Trung Hải / Đường Venice, Sunset Town, An Thới, Phú Quốc, An Giang, Vietnam', 'SURA', 'https://www.google.com/maps/place/SURA/data=!4m2!3m1!1s0x31a7950045f9ece9:0x469d08ed653517ae', NULL,
  '+84 768 851 943', NULL, '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/sura-korean-bbq-sunset-town-1.webp', '/covers-photo/sura-korean-bbq-sunset-town-2.webp', '/covers-photo/sura-korean-bbq-sunset-town-3.webp', '/covers-photo/sura-korean-bbq-sunset-town-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['Korean', 'Korean BBQ', 'Sunset Town']::text[], '{}'::text[], 10.032124, 104.0045311,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-319] Hanz Sunset Spa 3 (hanz-sunset-spa-3-positano)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'hanz-sunset-spa-3-positano', '한즈 선셋 스파 3호점 (Hanz Sunset Spa 3)', 'wellness', 'spa',
  'Third branch of Hanz Sunset Spa, on Positano Street in Sunset Town, offering massage and spa treatments until 11:30 PM.', 'Chi nhánh thứ ba của Hanz Sunset Spa trên đường Positano, Sunset Town, cung cấp massage và spa đến 23:30.', '선셋타운 포지타노 거리에 있는 한즈 선셋 스파의 3호점으로, 마사지와 스파 케어를 밤 11시 30분까지 받을 수 있습니다.',
  '07 Đường Positano, Sunset Town, An Thới, Phú Quốc, An Giang, Vietnam', 'Hanz Sunset Spa 3', 'https://www.google.com/maps/place/Hanz+Sunset+Spa+3/data=!4m2!3m1!1s0x31a7952ac170d965:0xc7f2a772c7d091c0', NULL,
  '+84 918 096 336', 'http://hanzsunsetspa.com/', '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/hanz-sunset-spa-3-positano-1.webp', '/covers-photo/hanz-sunset-spa-3-positano-2.webp', '/covers-photo/hanz-sunset-spa-3-positano-3.webp', '/covers-photo/hanz-sunset-spa-3-positano-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['Spa', 'Massage', 'Sunset Town']::text[], '{}'::text[], 10.0302735, 104.00635,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-320] Sip Of Joy Cafe & Social Hub (sip-of-joy-cafe-social-hub)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'sip-of-joy-cafe-social-hub', '십 오브 조이 카페 (Sip Of Joy Cafe & Social Hub)', 'bars', 'cafe',
  'Cafe and social hub in the New An Thới Limoni 1 block (L1.105), just north of Sunset Town, a comfortable place for coffee, drinks and meeting people. Open until 10 PM.', 'Quán cà phê kiêm không gian giao lưu tại khu Limoni 1 (L1.105), New An Thới, ngay phía bắc Sunset Town, nơi thoải mái để uống cà phê và gặp gỡ. Mở cửa đến 22:00.', '선셋타운 바로 북쪽 뉴 안터이 리모니 1 블록(L1.105)에 있는 카페 겸 소셜 허브로, 커피와 음료를 즐기며 쉬거나 사람들과 어울리기 좋습니다. 밤 10시까지 영업합니다.',
  'L1.105 Limoni 1, Khu đô thị New An Thới, An Thới, Phú Quốc, An Giang, Vietnam', 'Sip Of Joy Cafe & Social Hub', 'https://www.google.com/maps/place/Sip+Of+Joy+Cafe+%26+Social+Hub/data=!4m2!3m1!1s0x31a7950041b44dad:0x2706ced65e0dd647', NULL,
  NULL, 'https://www.instagram.com/sipofjoyphuquoc', '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/sip-of-joy-cafe-social-hub-1.webp', '/covers-photo/sip-of-joy-cafe-social-hub-2.webp', '/covers-photo/sip-of-joy-cafe-social-hub-3.webp', '/covers-photo/sip-of-joy-cafe-social-hub-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['Cafe', 'Coworking Friendly', 'Nearby (An Thoi)']::text[], ARRAY['Nearby (An Thoi)']::text[], 10.0360101, 104.0061078,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-321] Sa Pa Cafe & Souvenir (sa-pa-cafe-souvenir-sunset-town)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'sa-pa-cafe-souvenir-sunset-town', '사파 카페 & 수비니어 (Sa Pa Cafe & Souvenir)', 'bars', 'cafe',
  'Cafe with a souvenir corner on Amalfi Street (89-93) in Sunset Town, combining a coffee stop with gift shopping. Open until 8 PM.', 'Quán cà phê kèm góc quà lưu niệm trên đường Amalfi (89-93), Sunset Town, vừa uống cà phê vừa mua quà. Mở cửa đến 20:00.', '선셋타운 아말피 거리(89-93)에 있는 기념품 코너를 겸한 카페로, 커피를 마시며 선물용 기념품도 함께 둘러볼 수 있습니다. 저녁 8시까지 영업합니다.',
  '89-91-93 Đường Amalfi, Sunset Town, An Thới, Phú Quốc, An Giang, Vietnam', 'Sa Pa Cafe & Souvenir', 'https://www.google.com/maps/place/Sa+Pa+Cafe+%26+Souvenir/data=!4m2!3m1!1s0x31a795dda43f5549:0xbf096926185d17a3', NULL,
  '+84 898 309 609', 'https://skyethgroup.com/sa-pa-cafe/', '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/sa-pa-cafe-souvenir-sunset-town-1.webp', '/covers-photo/sa-pa-cafe-souvenir-sunset-town-2.webp', '/covers-photo/sa-pa-cafe-souvenir-sunset-town-3.webp', '/covers-photo/sa-pa-cafe-souvenir-sunset-town-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['Cafe', 'Souvenirs', 'Sunset Town']::text[], '{}'::text[], 10.0333022, 104.0045896,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-322] PHU NAM HOUSE - RESORT (phu-nam-house-resort)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'phu-nam-house-resort', '푸남 하우스 리조트 (Phu Nam House - Resort)', 'hotels', 'boutique_hotel',
  'Small resort-style stay on Nguyễn Văn Cừ Road north of Khem Beach, a quieter base about 10 minutes'' drive from Sunset Town.', 'Khu nghỉ dạng resort nhỏ trên đường Nguyễn Văn Cừ, phía bắc Bãi Khem, yên tĩnh, cách Sunset Town khoảng 10 phút lái xe.', '켐비치 북쪽 응우옌반꾸 도로변에 있는 소규모 리조트형 숙소로, 선셋타운까지 차로 약 10분 거리의 조용한 곳에 머물기 좋습니다.',
  'Đường Nguyễn Văn Cừ, An Thới, Phú Quốc, An Giang, Vietnam', 'PHU NAM HOUSE - RESORT', 'https://www.google.com/maps/place/PHU+NAM+HOUSE+-+RESORT/data=!4m2!3m1!1s0x31a79149856fb437:0xe1f304a1365c167f', NULL,
  '+84 836 721 726', NULL, '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/phu-nam-house-resort-1.webp', '/covers-photo/phu-nam-house-resort-2.webp', '/covers-photo/phu-nam-house-resort-3.webp', '/covers-photo/phu-nam-house-resort-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['boutique_hotel', 'Resort', 'Nearby (An Thoi)']::text[], ARRAY['Nearby (An Thoi)']::text[], 10.0536286, 104.0279759,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-323] Phu Quoc Prison History Museum (phu-quoc-prison-history-museum)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'phu-quoc-prison-history-museum', '푸꾸옥 감옥 박물관 (Di tích Nhà tù Phú Quốc)', 'activities', 'attraction',
  'National historic site on Nguyễn Văn Cừ Road in An Thới, preserving the former Phú Quốc prison (Coconut Tree Prison) and its exhibits on the war-era detention camp. Open daily until 5 PM.', 'Di tích lịch sử quốc gia trên đường Nguyễn Văn Cừ, An Thới, lưu giữ Nhà tù Phú Quốc (Nhà lao Cây Dừa) cùng các hiện vật trưng bày về trại giam thời chiến. Mở cửa hằng ngày đến 17:00.', '안터이 응우옌반꾸 도로변에 있는 국가 사적지로, 전쟁 시기 수용소였던 옛 푸꾸옥 감옥(코코넛 트리 감옥)과 관련 전시를 보존하고 있습니다. 매일 오후 5시까지 개방합니다.',
  '350 Đường Nguyễn Văn Cừ, An Thới, Phú Quốc, An Giang, Vietnam', 'Phu Quoc Prison History Museum', 'https://www.google.com/maps/place/Phu+Quoc+Prison+History+Museum/data=!4m2!3m1!1s0x31a79798731f35f3:0x67cb351d65412a49', NULL,
  NULL, NULL, '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/phu-quoc-prison-history-museum-1.webp', '/covers-photo/phu-quoc-prison-history-museum-2.webp', '/covers-photo/phu-quoc-prison-history-museum-3.webp', '/covers-photo/phu-quoc-prison-history-museum-4.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['attraction', 'History', 'Museum', 'Nearby (An Thoi)']::text[], ARRAY['Nearby (An Thoi)']::text[], 10.0443585, 104.0180085,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-324] Hotel Dell Alba (hotel-dell-alba-sunset-town)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'hotel-dell-alba-sunset-town', '호텔 델 알바 (Hotel Dell'' Alba)', 'hotels', 'boutique_hotel',
  'Boutique hotel on Milan Street (58) in Sunset Town, within walking distance of Kiss Bridge, the night market and the seafront promenade.', 'Khách sạn boutique trên đường Milan (58), Sunset Town, đi bộ được đến Cầu Hôn, chợ đêm và đường dạo biển.', '선셋타운 밀라노 거리(58)에 있는 부티크 호텔로, 키스 브릿지와 야시장, 해안 산책로까지 걸어서 이동할 수 있습니다.',
  '58 Đường Milan, Sunset Town, An Thới, Phú Quốc, An Giang, Vietnam', 'Hotel Dell Alba', 'https://www.google.com/maps/place/Hotel+Dell+Alba/data=!4m2!3m1!1s0x31a797006cdec165:0x7dcac7f78ceb24ed', NULL,
  NULL, 'http://hoteldellalba.com/', '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/hotel-dell-alba-sunset-town-1.webp', '/covers-photo/hotel-dell-alba-sunset-town-2.webp', '/covers-photo/hotel-dell-alba-sunset-town-3.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['boutique_hotel', 'Sunset Town']::text[], '{}'::text[], 10.0311168, 104.0075117,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

-- [local-sunset-325] MELLON Oasis (mellon-oasis-sunset-town)
INSERT INTO public.businesses (
  slug, public_name, category, subcategory,
  description_en, description_vi, description_ko,
  address, google_maps_name, google_maps_url, google_place_id,
  phone, website_url, opening_hours,
  status, verification_status, verification_note,
  gallery_urls, price_level, highlights, services,
  source_label, tags, badges, lat, lng,
  data_confidence, photo_permission, published_at, updated_at
) VALUES (
  'mellon-oasis-sunset-town', '멜론 오아시스 (MELLON Oasis)', 'hotels', 'boutique_hotel',
  'Boutique stay in the Địa Trung Hải (Mediterranean) quarter of Sunset Town on Positano Street, close to the cafes and restaurants of the Amalfi and Venice streets.', 'Nơi lưu trú boutique tại khu Địa Trung Hải, đường Positano, Sunset Town, gần các quán cà phê và nhà hàng trên đường Amalfi và Venice.', '선셋타운 지중해(Địa Trung Hải) 구역 포지타노 거리에 있는 부티크 숙소로, 아말피·베니스 거리의 카페와 식당이 가깝습니다.',
  '91 Đường Positano (Địa Trung Hải), Sunset Town, An Thới, Phú Quốc, An Giang, Vietnam', 'MELLON Oasis', 'https://www.google.com/maps/place/MELLON+Oasis/data=!4m2!3m1!1s0x31a7953a6ce1aff9:0x7c2f89a960043eb7', NULL,
  '+84 889 372 500', NULL, '{}'::jsonb,
  'published', 'verified', 'Google Maps profile checked 2026-11-29 (new business discovery: name, address, phone, open status, rating, coordinates)',
  ARRAY['/covers-photo/mellon-oasis-sunset-town-1.webp', '/covers-photo/mellon-oasis-sunset-town-2.webp', '/covers-photo/mellon-oasis-sunset-town-3.webp']::text[], NULL, '[]'::jsonb, '[]'::jsonb,
  'Google Maps', ARRAY['boutique_hotel', 'Sunset Town']::text[], '{}'::text[], 10.0331392, 104.0041591,
  'high', true, NOW(), NOW()
)
ON CONFLICT (slug) DO UPDATE SET
  public_name = EXCLUDED.public_name,
  category = EXCLUDED.category,
  subcategory = EXCLUDED.subcategory,
  description_en = EXCLUDED.description_en,
  description_vi = EXCLUDED.description_vi,
  description_ko = EXCLUDED.description_ko,
  address = EXCLUDED.address,
  google_maps_name = EXCLUDED.google_maps_name,
  google_maps_url = EXCLUDED.google_maps_url,
  phone = COALESCE(EXCLUDED.phone, public.businesses.phone),
  website_url = COALESCE(EXCLUDED.website_url, public.businesses.website_url),
  status = 'published',
  verification_status = 'verified',
  verification_note = EXCLUDED.verification_note,
  gallery_urls = CASE WHEN array_length(EXCLUDED.gallery_urls, 1) > 0 THEN EXCLUDED.gallery_urls ELSE public.businesses.gallery_urls END,
  tags = EXCLUDED.tags,
  badges = EXCLUDED.badges,
  lat = EXCLUDED.lat,
  lng = EXCLUDED.lng,
  photo_permission = EXCLUDED.photo_permission OR public.businesses.photo_permission,
  updated_at = NOW();

COMMIT;
