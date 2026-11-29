-- =============================================================================
-- Supabase Migration: 041_recheck_existing_businesses_20261129.sql
-- 근거: 2026-11-29 게시 업체 172곳 구글맵 프로필 전수 재확인 (Claude 내장 브라우저 직접 열람, 안티 검색은 1차 보조)
-- 내용: 폐업 2곳·임시휴업 1곳 삭제 없이 status='private', 전화번호 10곳 교정/보충, 상호 변경 1곳 + 구글맵 표기명 1곳
-- 되돌리기: 임시휴업(mia-phu-quoc)은 영업 재개 시 status='published'로 복구
-- =============================================================================

BEGIN;

-- 1. 폐업·임시휴업 → 비공개
UPDATE public.businesses SET status = 'private', updated_at = NOW() WHERE slug = 'sunsettown-exchange' OR id = 'local-sunset-274';
UPDATE public.businesses SET status = 'private', updated_at = NOW() WHERE slug = 'senthy-coffee-lounge' OR id = 'local-sunset-156';
UPDATE public.businesses SET status = 'private', updated_at = NOW() WHERE slug = 'mia-phu-quoc' OR id = 'local-sunset-177';

-- 2. 전화번호 교정·보충 (구글맵 프로필 기준)
UPDATE public.businesses SET phone = '+84 973 468 889', updated_at = NOW() WHERE slug = 'lord-of-the-bao-sunset-town' OR id = 'local-sunset-305';
UPDATE public.businesses SET phone = '+84 973 468 889', updated_at = NOW() WHERE slug = 'nambo-kitchen' OR id = 'local-sunset-92';
UPDATE public.businesses SET phone = '+84 973 468 889', updated_at = NOW() WHERE slug = 'tribal-grill-ribs-burger-beer' OR id = 'local-sunset-137';
UPDATE public.businesses SET phone = '+84 868 997 338', updated_at = NOW() WHERE slug = 'coastal-living-hotel-phu-quoc' OR id = 'local-sunset-coastal-living';
UPDATE public.businesses SET phone = '+84 919 774 515', updated_at = NOW() WHERE slug = 'phung-hung-fish-sauce-an-thoi' OR id = 'local-sunset-309';
UPDATE public.businesses SET phone = '+84 795 250 005', updated_at = NOW() WHERE slug = 'apnaa-indian-dhaba-sunset-town' OR id = 'local-sunset-303';
UPDATE public.businesses SET phone = '+84 941 384 388', updated_at = NOW() WHERE slug = 'maa-indian-sunset-town' OR id = 'local-sunset-301';
UPDATE public.businesses SET phone = '+84 969 462 591', updated_at = NOW() WHERE slug = 'swad-kitchen-sunset-town' OR id = 'local-sunset-302';
UPDATE public.businesses SET phone = '+84 1800 1000', updated_at = NOW() WHERE slug = 'sunworld-hon-thom-hon-thom-cable-car-phu-quoc' OR id = 'local-sunset-259';
UPDATE public.businesses SET phone = '+84 886 045 888', updated_at = NOW() WHERE slug = 'kiss-bridge' OR id = 'local-sunset-255';

-- 3. 상호 변경
UPDATE public.businesses SET public_name = '곡 비엣 (GÓC VIỆT - Taste of Vietnam)', google_maps_name = 'GÓC VIỆT - Taste of Vietnam', updated_at = NOW() WHERE slug = 'times-corner-restaurant' OR id = 'local-sunset-123';
UPDATE public.businesses SET google_maps_name = 'Sun Bavaria Restaurant', updated_at = NOW() WHERE slug = 'sun-bavaria-gastropub' OR id = 'local-sunset-173';

COMMIT;
