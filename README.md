# Cat Sage · Daily K-Saju — English (미국·영어권용 무료 일일 K-Saju + Zodiac Horoscope + Viral Mini-Modes)

**「냥사주」의 영문판**입니다. 봉봉이·봉순이 두 고양이 도사(duo sages)가 오늘의 일진(日辰)을 만세력으로 계산해 영어 한 줄 팩폭과 점수, 4가지 게이지로 풀어줍니다. 여기에 **12별자리 오늘의 운세(Zodiac Horoscope)** 탭과, 공유용 **🔥 Viral Mini-Modes (4 FREE)** — 동서양 운세 대결 · 펫 사주 · 레드/그린 플래그 영수증 · 2인 궁합 로스트 — 가 더해졌습니다. **100% 무료 · 회원가입 없음 · 결제 없음**.

- 라이브: **https://cat-sage-tau.vercel.app/**
- 저장소: https://github.com/clubchef365/cat-sage
- Vercel 프로젝트: `clubchef365/cat-sage` (Hobby · Framework Preset **Other** · Build Command 없음 · Output Directory `.`)

## 🛠️ 관리자 모드 `/admin` — 문구·BGM·광고 배너 + 📈 통계 (2026-12-23)

사용자 요청 **“해외판 관리자모드에서 문구나.타이틀.서브타이틀 배경음악 직접올릴수있게 해줘”** + 스티어링(광고·배너 관리 / 「300인분」처럼 `📈 통계` 탭)으로, Cat Sage에 **관리자 모드**를 만들고 라이브 배포했습니다.

| 요소 | 내용 |
| --- | --- |
| 관리자 페이지 | https://cat-sage-tau.vercel.app/admin (`admin.html` · `vercel.json` rewrite `/admin` → `/admin.html`, cleanUrls로 `/admin.html`은 308 → `/admin`) · 모바일 우선(≤620px) + PC(≤860px) |
| 인증 | Supabase Auth 이메일/비밀번호 로그인(`POST /auth/v1/token?grant_type=password`) · 등록 관리자는 `public.catsage_admins`(user_id)만 · 관리자 이메일 **clubchef365@gmail.com**(기존 「300인분」 super 관리자, 비밀번호 변경 없이 그대로 로그인) · 비관리자·오류는 차단 |
| Supabase (신규 `catsage_*`만) | `public.catsage_admins` · `public.catsage_settings`(id='main' 1행 seed: hero_title `Cat Sage`, hero_subtitle `Daily K-Saju · Korean Four Pillars`, bubble_left `How’s my day?`, bubble_right `Stars, with claws.`, cta_primary `Get my Free Daily K-Saju`, cta_secondary `Daily Zodiac Horoscope`, notice_text `🐾 Korean Four Pillars · for fun, not fate · 100% free`, share_tagline, bgm_url null, bgm_title `고요한 꿈 (Suno)`, bgm_volume 0.25, ads_config 3슬롯) · `public.catsage_events` · RPC `public.catsage_stats_summary(p_days)` · storage bucket **catsage-assets**(public read · 10MB · audio 6종 + image 4종) · 기존 `300inbun`·`apt_*`·`banners` 버킷/정책은 무변경 |
| RLS/보안 | `catsage_settings` SELECT 공개(anon/authenticated), INSERT/UPDATE/DELETE는 `catsage_is_admin()`만 · `catsage_events` INSERT만 anon/authenticated(SELECT 차단), SELECT는 관리자 · `catsage_admins` 본인 행만 SELECT · RPC는 authenticated + 내부 admin 체크(SECURITY DEFINER) · storage 쓰기는 관리자만 · HTML/JS에는 공개 publishable key(`sb_publishable_…`)만(service_role/PAT/비밀번호 0) |
| 편집 탭 | 문구 8종(타이틀·서브타이틀·좌/우 말풍선·메인/서브 CTA·안내 문구·공유 카드 문구) · `저장하기` · `기본값으로 되돌리기` · BGM 직접 업로드(MP3/M4A/WAV/OGG ≤10MB → `catsage-assets/bgm/<ts>-<name>` → 즉시 `<audio controls>` 미리듣기 → `bgm_url` 저장) · BGM 제목 · 볼륨 5%~80% 슬라이더 · `기본 BGM(고요한 꿈)으로 복원` |
| 광고·배너 관리 | 슬롯 3개(슬롯1 홈 `#adSlotHome` / 슬롯2 결과 `#adSlotMid·#adSlotZMid` / 슬롯3 하단 `#adSlotBottom·#adSlotZBottom·#adSlotBonus`) — ON/OFF · 모드 `sample`(기본 AD · Sample Banner) / `banner`(이미지 ≤5MB → `banners/<ts>-<name>` + 클릭 URL `http/https`만 · `target=_blank rel="noopener noreferrer sponsored"`) / `adsense`(`ca-pub-` + 숫자만 검증 → `<ins class="adsbygoogle">` 안전 삽입, 임의 `<script>` 0) |
| 통계 탭 | `✏️ 편집` \| `📈 통계` · 오늘(1) / 7일 / 30일 + `새로고침` · KPI(PV·UV·운세 완료·공유·배너 클릭·BGM 재생) · CSS 일별 PV 막대 차트 · 유입경로 TOP(utm_source/리퍼러) · 바이럴 4종 인기 · 슬롯별 배너 클릭 · 모바일/PC 비율 (외부 라이브러리 0) |
| 라이브 연동 | `index.html`이 로드 직후 기본값 렌더 → 백그라운드 `GET /rest/v1/catsage_settings?id=eq.main` → 텍스트·`bgmAudio.src`·볼륨·광고 슬롯 반영 · `file://`/오프라인(`navigator.onLine=false`)은 조용히 기본값·샘플 배너(외부 요청 0, 콘솔 에러 0) · 푸터에 작은 `Admin` 링크 |
| 경량 트래킹 | `page_view`·`saju_complete`·`zodiac_complete`·`viral_play`·`share_click`·`share_save`·`ad_click`·`bgm_play` fire-and-forget INSERT(`visitor_id` localStorage UUID · `utm_source`/`utm_campaign` · `device`) · 실패해도 UI 영향 0 |
| 검증 | 로컬 `reports/cat-sage-admin/verify_local.py` **129/129 PASS** · 보안 E2E `verify_security.py` **26/26 PASS**(anon SELECT/PATCH/INSERT/DELETE · events SELECT · RPC · admins · storage 403 등) · 라이브 `verify_live.py` **46/46 PASS**(홈 375·Share·K-Saju·Zodiac·바이럴·BGM·트래킹·admin 로그인/목 인증 편집·통계, 콘솔 에러 0, 가로 넘침 0) · 테스트 이벤트 6건 검증 후 DELETE |
| 빌드 | `index.html` **1,029,197 B** · md5 **`0d8a3f8120fa67fb20d14b9312fd82c7`**(직전 1,010,883 B 대비 +18,314 B) · `admin.html` **58,513 B** · md5 **`568d53fc65340c80887c51e057efbea9`** · `vercel.json` 699 B |
| 배포 | `clubchef365/cat-sage` `main`: `818b6d3` → (경로 수정) **`23edeafdbfffa8aa7d4d6d1e98c3ecbabf8d729c`** — repo 루트 `index.html`(blob `3829260f1d6a`) · `admin.html`(blob `cd613b3e6606`) · `vercel.json`(blob `03114c04cc1a`) · 임시 fine-grained PAT `pickle-temp-cat-sage-admin-1223`(Contents R/W + Metadata R/O · Only cat-sage · 30일) → `vault capture-secret GITHUB_TEMP_CATSAGE_ADMIN --click` → Git Data API 푸시 → 라이브 확인 후 Settings에서 삭제·삭제 토큰 HTTP 401 확인·`vault delete-secret` |
| 라이브 | `/` HTTP/2 200 · 1,029,197 B · etag/md5 `0d8a3f8120fa67fb20d14b9312fd82c7` · `/admin` HTTP/2 200 · 58,513 B · etag/md5 `568d53fc65340c80887c51e057efbea9` · `/admin.html` 308 → `/admin` |
| 산출물 | `reports/cat-sage-admin/` — `live-home-375.png` · `live-admin-login-375.png` · `live-admin-editor-375.png` · `live-admin-ads-375.png` · `live-admin-bgm-375.png` · `live-admin-stats-375.png` · `local-*` · `local-verify_result.json` · `security-e2e.json` · `live-verify_result.json` · `01_schema.sql` |

## 🔍 SEO · 공유(OG) 메타태그 — `/admin` 관리 + 서버 주입 `middleware.js` (2026-12-23)

카톡·인스타·스레드·X·디스코드 공유 봇은 JS를 실행하지 않으므로, `middleware.js`(Vercel Routing Middleware)가 `/`의 HTML 응답에 Supabase `catsage_settings`의 SEO 값을 **실시간 서버 주입**합니다. `/admin`의 `✏️ 편집` 탭에 **SEO · 공유 메타태그** 카드를 추가해 제목·설명·키워드·OG 제목/설명/이미지를 직접 편집·업로드합니다.

| 요소 | 내용 |
| --- | --- |
| DB 컬럼 (`public.catsage_settings` 신규 6개만, RLS/권한 변경 없음) | `seo_title` 기본 `Cat Sage — Daily K-Saju & Zodiac Cat Oracle` · `seo_description` 기본 `Free daily Korean Four Pillars (K-Saju) & Zodiac readings by two mystical Korean fortune-telling cats. No signup needed.` · `seo_keywords` 기본 `K-Saju, Korean astrology, daily horoscope, Four Pillars, tarot cat, free fortune` · `og_title` 기본 `Cat Sage — Your stars, with claws.` · `og_description` 기본 `Two Korean fortune-telling cats read your day for free. 5-second K-Saju + Daily Zodiac.` · `og_image_url` 기본 `null`(빈 값 → 기본 썸네일 `/assets/og-default.jpg`) · SQL `reports/cat-sage-admin/02_seo_migration.sql` |
| 관리자 UI (`admin.html` · `✏️ 편집` 맨 아래 카드 `#hSeo`) | 브라우저 제목(`#fSeoTitle` ≤120) · 검색 설명(`#fSeoDescription` ≤320, textarea) · 키워드(`#fSeoKeywords` ≤300) · 공유 제목(`#fOgTitle` ≤120) · 공유 설명(`#fOgDescription` ≤300) · 공유 이미지 업로드(`#ogImageFile`, PNG/JPG/WEBP ≤5MB → `catsage-assets/og/<ts>-<name>` → `#ogImagePrev` 1200×630 미리보기) · `기본 썸네일로 되돌리기`(`#btnOgImageClear`) · 저장 시 `catsage_settings` PATCH (`seo_title`·`seo_description`·`seo_keywords`·`og_title`·`og_description`·`og_image_url`) · `기본값으로 되돌리기`가 SEO 필드도 복원 |
| `middleware.js` (루트 · `package.json` `"type":"module"`) | `export const config = { matcher: ['/', '/index.html'] }` — 그 외 경로(`/admin`·`/assets/*`·정적 파일)는 즉시 통과(호출 0). `GET /rest/v1/catsage_settings?id=eq.main&select=seo_title,seo_description,seo_keywords,og_title,og_description,og_image_url` (anon publishable 키, 1.5s `AbortController` 타임아웃)과 원본 HTML 패스를 병렬로 실행 → `<title>`, `meta description`·`keywords`, `og:title`·`og:description`·`og:image`, `twitter:card`(`summary_large_image`)·`twitter:title`·`twitter:description`·`twitter:image`를 **HTML-escape 치환**(`& < > " '`). 응답 헤더 `Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300` · `x-catsage-seo: injected|defaults|fallback`(디버그) · 보안 헤더 6종 재적용 |
| 무중단 보장 | Supabase 실패/1.5s 초과 → 기본값으로 주입(`defaults`) · 원본 HTML 패스 실패 → `x-middleware-next: 1` 통과(정적 파일 그대로) · 패치 예외 → 원본 HTML 그대로(`fallback`) · 내부 원본 요청은 `?__catsage_seo_raw=1` + `x-catsage-seo-raw: 1` 가드로 재귀 없음 · `GET` 외 메서드는 통과 |
| `index.html` 정적 기본 태그 | `<title>`·`description`·`keywords`·`canonical`·`og:type/site_name/locale/url/title/description/image(1200×630)/image:width/height/alt`·`twitter:card=summary_large_image`·`twitter:title/description/image`가 DB 기본값과 동일하게 정적으로 들어 있음(JS 없는 크롤러·오프라인 미니앱도 동일) · 기본 썸네일 `assets/og-default.jpg` (1200×630 · 113,777 B · 두 고양이 도사 + "Cat Sage — Your stars, with claws." · 생성 스크립트 `cat-sage/tmp/make_og_default.py`) |
| JS hydration (`src/app.js` `applySettings`) | `loadLiveSettings` select에 `seo_*`·`og_*` 추가 → `document.title`·`meta description`·`keywords`·`og:title`·`og:description`·`og:image`·`twitter:title`·`twitter:description`·`twitter:image` 동기화(값 없으면 정적 유지) · `hero_title`은 더 이상 `document.title`을 덮어쓰지 않음 |
| 실시간 주입 검증 | DB `seo_title`→`Cat Sage — Live SEO Test 1223` 등 6필드 PATCH → 수초 내 `curl`(kakaotalk-scrap UA) 원본 HTML에 반영 확인 → 기본값으로 원복 후 `md5`가 로컬 `index.html`과 일치 |
| 배포 | `clubchef365/cat-sage` `main`: **`68623818e3cd028bd6fbb44df628a2e30db1336c`** (index.html·admin.html·middleware.js·package.json·assets/og-default.jpg) → **`98f7e8fde2e8234926d77e9647eaa7877ada1237`** (BGM 스티어링 3차 index.html) → README 커밋(본 문서) · 임시 fine-grained PAT `pickle-temp-cat-sage-seo-1223`(7일 · Only cat-sage · Contents R/W) captured via vault → 삭제 + 삭제 토큰 HTTP 401 확인 + `vault delete-secret GITHUB_TEMP_CATSAGE_SEO` |
| 라이브 | `https://cat-sage-tau.vercel.app/` HTTP/2 200 · **1,036,033 B · md5 `f377d7fe47ac0cd34cdbcd3cebab5615`** · `x-catsage-seo: injected` · `cache-control: public, max-age=0, s-maxage=60, stale-while-revalidate=300` · `/index.html` 308 → `/` · `/admin` 200 · 65,364 B · md5 `6c973e194e81d9ea096091c9171b4dce` · `/assets/og-default.jpg` 200 image/jpeg 113,777 B · `assets/bgm-lofi.mp3` 200 · 648,545 B 무변경 |
| 검증 | 미들웨어 단위 `cat-sage/tmp/test_middleware.mjs` **37/37 PASS**(matcher·escape·기본값·타임아웃 1,510ms·origin 실패 통과·가드) · 로컬 `cat-sage/tmp/verify_local_seo.py` **49/49 PASS**(375×812) · 라이브 `reports/cat-sage-admin/verify_live_seo.py` **100/100 PASS** (`seo-live-verify.json`): raw HTML `curl`/`kakaotalk-scrap`/`facebookexternalhit` 3 UA 모두 title/description/keywords/og 6종/twitter 4종 확인 · anon PATCH/INSERT/DELETE 401 · anon storage `og/` 업로드 403 · RLS/권한 무변경 · `/admin` SEO 섹션(실제 라이브 페이지 + 목 인증) 스크린샷 · BGM 첫 탭 재생(`readyState 4`, `paused:false`) · 테스트 트래킹 2건 삭제 |
| 스크린샷/산출 | `reports/cat-sage-admin/live-admin-seo-375.png` · `live-admin-seo-full-375.png` · `live-seo-home-375.png` · `local-seo-admin-375.png` · `local-seo-home-375.png` · `seo-live-verify.json` · `seo-local-verify.json` · `middleware-unit.log` · `seo-push1.log` · `seo-push2.log` · `live-raw-kakao.html` · `live-realtime.html` · `live-reverted.html` · `02_seo_migration.sql` |
| BGM 스티어링 3차 (`src/app.js`·`src/template.html`) | `<audio id="bgmAudio">` `preload="auto"` · `start()`는 `applyVol(0.05)`로 시작(0 금지) 후 `fadeIn` → `BGM_VOLUME` · `playing`은 `audio.play()` resolve && `!audio.paused`일 때만 `true`, reject 시 즉시 `false` · 첫 제스처 리스너 `touchstart`·`pointerdown`·`touchend`·`click`·`keydown`(capture, passive) + `window click` bubble · `disarm`은 재생 확정 시에만 · `setSrc()`는 같은 URL(`audio.src === url`)이면 `audio.load()` 안 함 · `BGM_MUTED_KEY`는 `catsage_bgm_muted` 그대로 · 로컬 검증 49/49에 포함(같은 URL load 0회 · reject → 다음 버튼 클릭 재시도 · 스크롤 `touchstart`/`pointerdown` 재생) |

## 🎵 BGM 「고요한 꿈」 — 동양풍 로파이 + 코너 `🔇/🔊` 토글 (2026-12-23)

사용자가 직접 만든 유료 **Suno 곡 「고요한 꿈」**을 Cat Sage 배경음악으로 넣었습니다. 원본은 `attachments/2026-12-23/고요한 꿈-4053b2e1a14940508f9b44f0a4b75c08.mp3` (54.04s · 48kHz stereo · 190kbps · 1,287,888 B · 커버 아트 포함). 사용자가 유료 Suno 구독으로 상업적(AdSense) 사용 가능함을 확인해 주어, 처음 생성한 AI 트랙 대신 이 곡을 그대로 사용했습니다.

| 요소 | 내용 |
| --- | --- |
| 음원 (`assets/bgm-lofi.mp3`) | `ffmpeg`: 앞 0.10s 무음 정리(`atrim=start=0.10`) + `+1.65dB` 정적 게인 → 44.1kHz stereo `libmp3lame` 96kbps joint-stereo, 커버 아트 제거, 제목 태그 `고요한 꿈`. **53.94s · 648,545 B · md5 `a1ed03ed253d2bf4910825a01d6f1c43`** (원본 1.29MB → −50%), −14.42 LUFS · true peak −1.95 dBFS. 끝은 자연 페이드아웃(−47dB) → 시작 전 0.04s 여백 → 첫 음, `loop` 시 자연스럽게 이어짐 |
| 배치 | `index.html` 본문 맨 앞 `<audio id="bgmAudio" src="assets/bgm-lofi.mp3" loop preload="none">` — **base64 인라인 없음**(index.html 은 +9,406 B만 증가) · Vercel 정적 파일 `assets/bgm-lofi.mp3` + `cat-sage/assets/bgm-lofi.mp3` 동일 사본 |
| 코너 토글 | 홈 헤더 날짜 칩 바로 오른쪽 `.head-tools` 안 **`#btnBgmToggle`** (34×34 @375 → `≤350px` 27×27) — 잉크 테두리 1.5px + 2px 잉크 그림자 원형 필 · 결과/별자리(`#viewResult`)·바이럴(`#viewBonus`) 헤더 오른쪽에도 27×27 `[data-bgm-toggle]` — 전부 같은 상태로 동기화 |
| 상태 표시 | 꺼짐: `🔇` 회색(grayscale) / 재생 중: `.is-playing` 코럴→골드 그라디언트 + 골드·코럴 글로우 + 아이콘 `bgmIconPulse 2.4s` + 링 `bgmRing 2.4s` · `aria-pressed`·`aria-label`·`title` 갱신 · `prefers-reduced-motion: reduce`면 펄스·링 없음 |
| 첫 터치 자동 재생 | 첫 `pointerdown`/`touchstart`/`click`/`keydown`(캡처 단계, 어디든) → `audio.play()` 성공 후 `volume` 0 → 0.25 rAF 램프 **1.2s**(버튼으로 켤 땐 0.45s) · `localStorage['catsage_bgm_muted'] === '1'`이면 자동 재생 안 함 · 토글 버튼 자체를 첫 터치하면 버튼 클릭이 처리 · `play()` 거부는 조용히 무시(콘솔 에러 0) |
| 토글 저장 | 누를 때마다 `localStorage['catsage_bgm_muted']` `'1'`(음소거) / `'0'`(재생) 저장 · 일시정지 시 220ms 페이드아웃 후 `pause()` · 다시 켜면 현재 위치에서 이어 재생 · 재방문 시 음소거 상태면 🔇 유지 |
| 375/320 레이아웃 | 375: 홈 헤더 한 줄(브랜드 192.6 + 날짜 칩 104.5 + 토글 34 = 339 = 375−36) · 320: 날짜 칩 8.2px·패딩 6px, 토글 27px, 결과 헤더 패딩 7px로 한 줄 유지 · 넘침 0 · CTA 위치 불변(375 y=734–788 · 320 y=713.6–767.6, 812 폴드 위) · `≤374px`에서만 브랜드 서브라인 줄바꿈 |
| 무결성 | 기존 4눈 깜빡임·꼬리 2개·「야—옹~」 입·루비 수정구·말풍선 2개·`↗ Share` 모달·1080×1350 인트로 카드·결과·별자리·바이럴 4종·광고 슬롯 그대로 · 외부 요청 0 · `fetch(`·WebSocket 없음 · `https://` 문자열은 공유 URL 1곳뿐 |
| 구현 | `cat-sage/src/template.html`(`.head-tools`·`.bgm-toggle*` CSS, `@keyframes bgmIconPulse/bgmRing`, `≤380px`·`≤374px`·`≤350px` 보정, `<audio id="bgmAudio">`, 홈 `#btnBgmToggle`, 결과·바이럴 `[data-bgm-toggle]`) · `cat-sage/src/app.js`(`bgm` 컨트롤러 · `#app` 클릭 위임 · `window.__catSage.bgm`) · `cat-sage/assets/bgm-lofi.mp3` (+ `src/assets/`) |
| 검증 | 로컬 `reports/cat-sage-bgm/verify_bgm_local.py` **103/103 PASS** (`local-verify_result.json`): 음원 태그·base64 오디오 없음 · 375/320/340/355/370/414 헤더 스윕(줄바꿈·넘침 0) · CTA 폴드 위 · 첫 탭 재생 + 볼륨 램프(0.01→0.25, ~1.2s, 0.25 초과 없음) · `currentTime` 진행 · `loop` · duration 53.94 · 토글 일시정지/재개·`localStorage` 저장·재로드 후 음소거 유지·키다운 시작·토글 첫 탭 시작 · 결과/별자리/바이럴 헤더 토글 동기화 · reduced-motion · 콘솔·페이지 에러 0 · 외부 요청 0 |
| 빌드 | `cat-sage/index.html` **1,010,883 B** · md5 **`bc0732bfe4501493ca46d1f31ff71069`** · sha256 `51eaf5e762a9feefe965a41fb1cfea9d2b519da36c886cd524e9c0b29ccca56a` (직전 1,001,477 B 대비 **+9,406 B**) |
| 배포 | `clubchef365/cat-sage` `main`: `c6e95fa` → **`363cebcc728190924280bce789c02bfa9438570b`** (tree `8e9b2bb6c0d25486b7d5474db1e5d95f6291f927` · `index.html` blob `96f4c44d9b2ae213c4a622ed6946fb85189682ba` · `assets/bgm-lofi.mp3` blob `bfccce2f0647163a45a513741f99b5bdf3d9a557`) · 임시 fine-grained PAT `pickle-temp-cat-sage-bgm-1223` (clubchef365 · Only `clubchef365/cat-sage` · Contents R/W + Metadata R/O · 7일) → `vault capture-secret GITHUB_TEMP_CATSAGE_BGM --click e587`(확인 대화상자 Generate token)으로 값 비노출 캡처 → Git Data API 푸시 → 라이브 확인 후 Settings에서 삭제 · 삭제 토큰 HTTP 401 확인 · `vault delete-secret` · `browser_close` |
| 라이브 | https://cat-sage-tau.vercel.app/ **HTTP/2 200 · 1,010,883 B · etag/md5 `bc0732bfe4501493ca46d1f31ff71069`** · https://cat-sage-tau.vercel.app/assets/bgm-lofi.mp3 **HTTP/2 200 · 648,545 B · `audio/mpeg` · etag/md5 `a1ed03ed253d2bf4910825a01d6f1c43`** (`accept-ranges: bytes` · `inline; filename="bgm-lofi.mp3"`) · 보안 헤더 5종 |
| 산출물 | `reports/cat-sage-bgm/` — `bgm-lofi.mp3`(미리보기 사본) · `local-home-375.png` · `local-home-playing-375.png` · `local-home-320.png` · `local-result-375.png` · `local-bonus-375.png` · `local-reduced-motion-375.png` · `local-verify_result.json`(103/103) · `live/live-home-375.png` · `live/live-verify_result.json` |

## 무엇을 하나요

| 화면 | 내용 |
| --- | --- |
| 홈 (`#viewHome`) | Cat Sage 히어로 — **두 고양이 말풍선**: 왼쪽 회색 새끼 고양이 **“How’s my day?”**(크림빛 `#FFF1D2` 말풍선 · 코럴 발도장) · 오른쪽 태비 도사 **“Stars, with claws.”**(`claws.` 코럴 이탤릭 + 금빛 밑줄, 오른쪽이 10px 더 높고 큼), 각자 고양이를 향한 작은 아래쪽 꼬리 달린 2개 말풍선 · 듀오 아래 한 줄 캐치프레이즈 *Korean Four Pillars in plain English.* · **✨ `Daily Zodiac Horoscope` 런처**(히어로 바로 아래 · 누르면 별자리 운세 뷰로 바로 이동, 생년월일 없이도 열림) · 생년월일 입력(Month/Day/Year · 태어난 시간 12시진 + `Time unknown` · Solar/Lunar · 윤달 · Gender, `localStorage` 자동 저장) · 입력 즉시 실제 계산된 **일주 배지**(예: `庚辰 · Steel Dragon · Geng Chen`)와 **서양 별자리 칩**(`♐ Sagittarius`) · `Get my Free Daily K-Saju →` CTA · **📲 `↗ Share` 칩**(특징 4칩 행 오른쪽 — 탭하면 `Share Cat Sage` 공유 시트: `Share Link` / `Copy Link` / `Save Intro Card (1080×1350)`) · **🔥 `Viral Mini-Modes (4 FREE)` 2×2 카드 섹션**(CTA 아래 · 4개 모드 진입) · `AD · Sample Banner`(320×100) |
| 결과 공통 (`#viewResult`) | `‹ Home` · `Cat Sage` · `Edit Birthday` 헤더 · `◀ Yesterday / Today / Tomorrow ▶` 날짜 스위치 · **`🐾 K-Saju │ ✨ Zodiac` 2탭 세그먼트** · 결과 하단에 **🔥 Viral Mini-Modes 컴팩트 칩**(Battle · Pet · Flags · Crush) |
| 결과 · `K-Saju` 탭 | `🐾 The Sage says` 팩폭 한 줄(십신 10종 × 일지 관계 6종 + 기본 = 90개 문구) · 점수 스탬프 `/ 100` · `Money / Love / Work / Energy` 4 게이지 · `Your 5 Elements` 실제 사주 오행 개수 · `Lucky 3`(색·숫자·방향) · `DO / DON'T` · `K-Energy preview`(K-drama · K-pop 한 줄 + Zodiac Sign 보너스 칩) · `AD · Sample Banner`(300×180 인피드 · 320×100 하단) · **`Download Story Card (1080×1350)`** Canvas PNG(`cat-sage-daily.png`) · 면책 *“For cultural & entertainment purposes only. Free daily K-Saju.”* |
| 결과 · `Zodiac` 탭 | 생년월일의 별자리가 자동 선택(예: `1995-12-15` → `♐ Sagittarius`) · **12별자리 칩**(`Aries` ~ `Pisces` 4×3 컴팩트 그리드) · 별자리 심볼·이름(the Archer) · 원소(`Fire / Earth / Air / Water`) · 날짜 범위 · 지배성(`Ruling Planet`) · `✨ The Zodiac says` 위트 한 줄(12별자리 × 5문구 = **60문구**, 날짜 해시로 매일 회전) · 점수 스탬프 `/ 100` · `Love / Money / Work / Energy` 4 게이지 · `DO / DON'T` · `Chemistry`(`Best Match` · `Watch Out`) · `Lucky 3`(`Color / Number / Time`) · `AD · Sample Banner`(300×180 · 320×100) · 면책 *“For entertainment purposes only. Free daily Zodiac Horoscope.”* |
| 바이럴 미니모드 (`#viewBonus`) | `‹ Home` · 4개 모드 빠른 전환 칩 **`Battle` · `Pet` · `Flags` · `Crush`** · 모드별 입력 폼 + 결과 + **`AD · Sample Banner` 1슬롯(320×100)** + **`Download Share Card (1080×1350 PNG)`** Canvas PNG |

## 🔥 Viral Mini-Modes (4 FREE)

홈의 2×2 카드(`#viralSection`) 또는 결과 화면 하단 컴팩트 칩(`#viralChips`)으로 진입합니다. 모두 **결정론적(같은 입력 × 같은 KST 날짜 = 같은 결과)** 이고 외부 요청이 없습니다.

1. **⚔️ `K-Saju vs Zodiac Battle`** — 생년월일(기본: 내 생일, 없으면 예시 `1995-12-15`)로 오늘의 **K-Saju 점수**와 **Western Zodiac 점수**를 비교. 두 점수의 차이로 결론 배지 **`AGREEMENT!`**(≤10) / **`MILD BEEF`**(≤25) / **`FULL EAST-vs-WEST CIVIL WAR`**(>25), 동서양을 대비시킨 고양이 도사의 심판 한 줄, **`Pick your side`**(Team K-Saju / Team Zodiac) 버튼. 예: `1995-12-15` → 61 vs 82 · gap 21 → `MILD BEEF`. 공유 카드 `cat-sage-battle.png`.
2. **🐾 `Pet Saju`** — 반려동물 종류(`Cat` / `Dog` / `Other`) · 이름(선택, 기본 `Mochi`) · 생일/입양일(기본 `2024-06-01`). 실제 일주 엔진으로 **Pet Day Pillar**(예: `丙申 · Fire Monkey`) + **1-line Personality Roast** + **“Why they ignore you today”**(오늘 일진과의 육합·삼합·충·형 관계 기반) + **Treat Probability %** + **Lucky Toy / Lucky Nap Spot** 영수증 카드. 공유 카드 `cat-sage-pet.png`.
3. **🚩 `Today's Red Flag / Green Flag`** — 생년월일 + 오늘 날짜 기반 영수증: **3 Green Flags**(오늘 먹히는 매력) · **3 Red Flags**(오늘 조심할 병크/습관) · **Warning Label** 한 줄 · **Total Chaos Score /100** · **Receipt No.**(`CS-YYYYMMDD-####`). 공유 카드 `cat-sage-flags.png`.
4. **💥 `Roast My Crush / Friend`** — 사람 A(기본: 내 생일) + 사람 B(이름 선택 + 생일, 기본 `1999-05-21`) + 관계(`Crush` / `Bestie` / `Partner` / `Coworker`). 두 사람의 일주 오행 상생·상극 + 일지 관계(육합·삼합·충·형) + 천간합 + 별자리 원소 궁합으로 **Compatibility %**, **“Chance of arguing on a trip: XX%”**, **“Who apologizes first”**, **“Shared Vibe”**, Roast 한 줄 영수증. 공유 카드 `cat-sage-crush.png`.

- 각 모드 결과 하단: `AD · Sample Banner` 1슬롯(320×100) + `Download Share Card (1080×1350 PNG)` 버튼 + 면책.
- 공유 카드는 기존 스토리 카드(`drawShareCard`)와 같은 해상도(1080×1350)·팔레트·고양이 에셋을 쓰는 별도 Canvas 렌더러(`drawBonusCard`)로 생성합니다.

## 📲 홈 `↗ Share` 공유 기능 + 수정구 루비 업그레이드 (2026-12-23)

사용자 요청 **“메인에도 공유기능이 들어가면 좋을거같아”** 로, 홈 화면 특징 4칩 행 오른쪽에 촉각적인 **`↗ Share`** 칩을 넣고 탭하면 크림 카드 모달 **`Share Cat Sage`** 가 열립니다. 같은 빌드에 스티어링 **“유리구 좀더 빨간 느낌으로 해줘”** 도 반영해 가운데 수정구를 루비빛으로 한 단계 올렸습니다(아래 `수정구 루비` 행 — 위 «😺 듀오 입 움직임…» 절의 은은한 로즈 블러시 수치는 그 시점 기록). `clubchef365/cat-sage` `main` → Vercel 라이브 배포·검증 완료. `nyangsaju/` · 기존 애니메이션·결과 화면·바이럴 4종·스토리 카드·광고 슬롯은 그대로.

| 요소 | 내용 |
| --- | --- |
| 홈 배치 | `.feats` 행이 3칩 → **4칩 균등(81px @375 · 68px @320, 높이 30px)**: `⚡ 5-sec chart` · `☀ Free daily` · `🎴 Story card` · **`↗ Share`**(`#btnShareHome`, 흰 바탕 + 잉크 1.6px 테두리 + 2px 잉크 그림자, 코럴 `↗`, 누르면 2px 눌림). 행 높이가 그대로라 **CTA는 y=734~788(812 폴드 위) 그대로**, 헤더·폼·바이럴 위치 불변 |
| 모달 `Share Cat Sage` | `#shareModal`(fixed 하단 시트, `rgba(30,26,23,.58)` 스크림 + 크림 카드 `--paper`, 2px 잉크 테두리·24px 라운드·5px 잉크 그림자) · `role="dialog" aria-modal="true" aria-labelledby="shareTitle"` · 닫기: `✕`(`#shareClose`) · 바깥(스크림) 클릭 · `Escape` · 열면 카드로 포커스 이동·닫으면 `↗ Share` 칩으로 복귀 · `Tab` 포커스 트랩 · `prefers-reduced-motion`에서 전환 없음 · `alert/confirm/prompt` 0 |
| ① `Share Link` | `navigator.share({ title: 'Cat Sage · Daily K-Saju', text: 'Read your day with two Korean fortune-telling cats — free, no signup!', url: 'https://cat-sage-tau.vercel.app/' })`. 성공하면 모달 닫힘 · `AbortError`(사용자 취소)면 그대로 · 그 밖의 오류·`navigator.share` 없는 환경(데스크톱)은 링크 복사로 폴백(하단 설명도 “Copies the link instead”로 바뀜) |
| ② `Copy Link` | `navigator.clipboard.writeText('https://cat-sage-tau.vercel.app/')` → 안 되면 `textarea + document.execCommand('copy')` → 둘 다 실패하면 모달 안 점선 코럴 박스 `#shareFallback`(읽기 전용 입력 `#shareUrlInput`에 URL 자동 선택·포커스, “Long-press to copy the link”). 성공 시 행이 민트색으로 바뀌고 **`Copied! ✓`** 배지가 2.6초 표시 후 자동 복귀, 스크린리더용 `#shareStatus`에도 “Link copied: …” |
| ③ `Save Intro Card (1080×1350)` | Canvas `drawIntroCard()` → **1080×1350 PNG** `cat-sage-intro.png`(숨긴 `#dlCard` 다운로드): 파치먼트 배경·코럴 도트, 좌상단 듀오 아바타 + `Cat Sage` / `DAILY K-SAJU · KOREAN FOUR PILLARS`, 우상단 `FREE · NO SIGNUP` 칩, 크림 말풍선 **“How’s my day?”**(발도장) + 우측 정렬 흰 말풍선 **“Stars, with claws.”**(`claws.` 코럴 이탤릭 + 금빛 하이라이트), 금빛 해 원·점선 링 위 **봉봉·봉순 듀오 도사**(`duo-sages.webp` 820×547), 별 반짝임, 금빛 `100% FREE · NO SIGNUP` 씰, **`Free Daily K-Saju · Zodiac · 4 Viral Modes`** 골드 필, 잉크 푸터 밴드에 `START YOUR FREE DAILY READ →` · **`cat-sage-tau.vercel.app`**(mono 48px) · `CAT SAGE · DAILY K-SAJU · KOREAN FOUR PILLARS` · `#CatSage #DailyKSaju`. 다운로드 후 행에 **`Saved! ✓`** 배지 |
| 수정구 루비 (`533,533`, normal blend 유지) | 스티어링 **“유리구 좀더 빨간 느낌으로 해줘”** — **`sg-halo`**(r118) `#FF6A57`·`#E85843`→`#F49A8A`→투명, `sageHalo` **opacity 0.22↔0.56** · scale .92↔1.24 (3.2s, 기준 opacity .34) · **`sg-core`**(r56) `#FFF6E6` 진주-골드 중심 → `#FFD3A4` → **`#FFA48B`** 코럴-앰버 → **`#E85B49`/`#F07C66`** 루비-로즈 안쪽 가장자리 (0.36↔0.95, scale .95↔1.07) · **`sg-rim`**(r69 stroke 5) `#E04838→#F06A56→#FFAE94→#DC4636`, **opacity 0.22↔0.52** (scale .985↔1.03, 기준 .32) · **`sg-glow`**(r88) 바깥쪽 `#FFD9C2→#FFC2B0→#FF9A84` (0.42↔0.95, 3.6s 유지) · reduced-motion 정지값 halo .44 / rim .38 / core .72 · 픽셀 실측(같은 프레임, t=0 ↔ t=1600): rim `(533,464)` `[253,240,222]→[249,203,184]` R−G **+46** · warm +34, core `(533,500)` R−G **+73** · warm +23, halo `(626,533)` warm +27 — peak saturation 0.26(과포화·네온 아님), 이전 로즈 대비 뚜렷하게 붉음 · 홈 인라인 `<defs>`(`template.html`)와 결과·바이럴용 `sageFxHtml()`(`app.js`) 양쪽 모두 동일 적용 |
| 무결성 | 외부 네트워크 요청 0 · API 키 0 · `https://` 문자열은 공유 URL 1곳뿐 · `fetch(`·`XMLHttpRequest`·`WebSocket` 없음 · 결정론적 렌더(두 번 호출 시 동일 PNG, md5 `ead970e2c702a9603b27b8e69305c021`) |
| 구현 | `cat-sage/src/template.html`(`.feat-share` · `.share-*` CSS + `#shareModal` 마크업) · `cat-sage/src/app.js`(`drawIntroCard()` · `SHARE_URL`/`SHARE_PAYLOAD` · `openShare/closeShare` · `copyShareLink/legacyCopy` · `shareNativeLink` · `downloadIntroCard` · `window.__catSage.introCardDataURL/openShare/closeShare` 노출) |
| 검증 | 로컬 `reports/cat-sage-home-share/verify_share_local.py` **103/103 PASS** · 라이브 `verify_share_live.py` **18/18 PASS** — 375·320 4칩 균등·넘침 0·CTA 폴드 위 · 모달 열기/`Esc`/스크림/`✕`/포커스 복귀/`Tab` 트랩 · 클립보드 성공·`execCommand` 폴백·입력 선택 폴백 · `navigator.share` 목 페이로드 일치/`AbortError`/오류 폴백 · 인트로 카드 다운로드 `cat-sage-intro.png` 1080×1350(로컬=라이브 동일 md5) · **수정구 루비**: gradient 팔레트·이전 로즈 색 잔존 0·`screen` 블렌드 없음·Keyframe opacity 범위(halo .22↔.56 / rim .22↔.52 / core .36↔.95)·dim↔peak 픽셀 R−G·warm 델타·saturation 0.26 · 결과 K-Saju/Zodiac·스토리 카드 다운로드·바이럴 배틀 무회귀 · 콘솔·페이지 에러 0 · 외부 요청 0 · reduced-motion |
| 빌드 | `cat-sage/index.html` **1,001,477 B** · md5 **`623d1b265c4adf21abded3f924a18fba`** · sha256 `f548ccce0f0794d1263f8b401758f21509bfba6f3bdc35ff6916934164919aad` (공유만 넣은 중간 빌드 1,001,507 B · md5 `d33eaa3458cd041ee05f334dc09699f3` → 루비 수정구 반영 · 구 라이브 977,158 B · md5 `87b62277df0b8d6e938b17874cb17a6a` 대비 **+24,319 B**, 재빌드 결정론 확인) |
| 배포 | `clubchef365/cat-sage` `main`: `91ddf32` → `4ef58040ed40382872261e20664ae94bb6816879`(공유 기능 `index.html`, blob `c89eb143aba52ba8afec7350f95adc7c13043a11`) → `6acb5143866ef0f227c527e91f587045a59e4653`(README 기록) → **`adf9ae2c664c465197a0a5158e0c86e64fed3f1c`**(루비 수정구 `index.html`, blob `6aa2267cef36acebf90dbaf6312a0b7b882775d2`, tree `f58abf5c1ea50ae252c65e92f0bc148e4e5c7a03`) → README 갱신 커밋 · 각 푸시마다 임시 fine-grained PAT(`pickle-temp-cat-sage-share-1223`, 이어 `pickle-temp-cat-sage-ruby-1223`; clubchef365 · Only `clubchef365/cat-sage` · Contents R/W + Metadata R/O · 7일) → `vault capture-secret GITHUB_TEMP_CATSAGE_SHARE --click`(확인 대화상자 Generate token)으로 값 비노출 캡처 → Git Data API 푸시 → 라이브 확인 후 Settings에서 삭제·HTTP 401 확인 · `vault delete-secret` · `browser_close` |
| 라이브 | https://cat-sage-tau.vercel.app/ — **HTTP/2 200 · 1,001,477 B · etag/md5 `623d1b265c4adf21abded3f924a18fba`** (로컬과 일치, `last-modified: Tue, 22 Dec 2026 16:49:25 GMT`) · 보안 헤더 5종 |
| 산출물 | `reports/cat-sage-home-share/` — `local-home-375.png` · `local-share-modal-375.png` · `local-copy-badge-375.png` · `local-copy-fallback-375.png` · `local-home-320.png` · `local-share-modal-320.png` · `local-result-375.png` · `share-intro-1080.png` · `local-verify_result.json`(103/103) · `orb-ruby-dim-vs-peak.png` · `orb-rose-vs-ruby-4up.png` · `live/live-home-375.png` · `live/live-share-modal-375.png` · `live/live-copy-badge-375.png` · `live/live-orb-ruby-peak-375.png` · `live/live-intro-saved-375.png` · `live/live-home-320.png` · `live/live-share-modal-320.png` · `live/live-intro-1080.png` · `live/live-verify_result.json`(18/18) · `live_headers.txt` |

## 😺 듀오 입 움직임 「야—옹~」 · 수정구 은은한 로즈 코럴 블러시 (2026-12-23)

사용자 요청 **“입도 움직일수있나?” → “어 지금”** + 지시 **“야옹 처럼”** · **“유리구가 붉은빛나면어때?” → “약간”** 으로, 두 고양이 도사의 **입이 말풍선에 맞춰 천천히 여닫히는 「야—옹~」 한 번의 울음**을 넣고 가운데 수정구에 **은은한 로즈 코럴 블러시**를 더해 `clubchef365/cat-sage` `main` → Vercel 라이브까지 배포했습니다(눈 4개 깜빡임 · 꼬리 2개 흔들림 · 수정구 발광 · 호흡 · boop · 말풍선 · 결과 화면 · 바이럴 4종 · 공유 카드 · `nyangsaju/`는 그대로).

| 요소 | 내용 |
| --- | --- |
| 입 패치 2종 | 눈꺼풀 패치와 같은 방식(1080×720 viewBox 그대로의 RGBA WebP): **`duo-mouth-k.webp` 924 B** (`x377 y360 41×36`) · **`duo-mouth-t.webp` 1,132 B** (`x670 y278 52×37`) — 그림의 닫힌 “w” 입선을 **윗입술**로 그대로 두고 그 아래에 **둥근 연분홍 「메옹」 입**을 얹음(목구멍쪽 짙은 로즈 그림자 → 연분홍 → 작은 혀 + 혀 가운데 선 + 아랫입술 하이라이트, 입술선 잉크: 새끼 `#5A3929` 2.25px · 태비 `#3E2A17` 2.45px). 원본의 입꼬리(새끼 왼쪽 살짝 올라간 미소 · 태비 오른쪽 비스듬한 미소)와 턱 흰털은 그대로 남음 |
| 여닫힘 | `.sg-mouth`가 `scaleY(0)→1`·`opacity 0→1`, origin은 **인중 끝** `397.5px 365.5px`(새끼) · `695.5px 284px`(태비) — 턱이 아래로 떨어지는 듯한 부드러운 열림, 플레이트·떨림 없음 |
| 회색 새끼 | **`sageMeowK 13s linear infinite`** — 한 번의 「야—옹~」 **0.95s**: 0.08s에 열기 시작(0.08→0.34s 여림 `cubic-bezier(.36,.06,.28,1)`, 0.34→0.64s 머무름 **0.30s**, 0.64→1.03s 닫힘 `cubic-bezier(.45,.06,.52,.96)`) → **13.08s**마다 조용한 한 번 울음. 첫 울음은 **“How’s my day?”가 뜨는 순간(0.08s)** |
| 태비 도사 | **`sageMeowT 16s linear infinite`** — 조금 더 느린 **1.10s** 「야—옹~」: 0.60s 열기 시작(0.60→0.92s 열림, 0.92→1.26s 머무름 **0.34s**, 1.26→1.70s 닫힘) → **16.60s**마다 유휴 한 번 울음. 첫 울음은 **“Stars, with claws.”가 막 뜬 직후(0.60s)** — 새끼보다 **0.52s 늦게** 받아치는 대화 리듬(13s·16s 주기가 서로 달라 유휴 때도 서로 어긋나게 번갈아 울음; 100초 안에 두 울음 시작이 겹치는 순간 없음) |
| boop 반응 | 도사를 톡 누르면(클릭 / Enter·Space) 기존 쿠션 리프트(`sageBoop .95s`)와 함께 **태비가 한 번 「야—옹~」 (1.05s WAAPI, offsets 0/.30/.62/1)** — 진행 중인 16s 유휴 주기를 되돌리지 않고 그 위에 덮어쓰고 끝나면 자연 복귀. `prefers-reduced-motion: reduce`에서는 생성 없음·입 닫힘 고정 |
| 수정구 로즈 코럴 블러시 | **`mix-blend-mode: screen` 제거 → normal 합성**(크림 바탕 `#FFF7EB`에서 screen은 붉은빛이 흰색으로 날아감). **`sg-halo`**(r118): `#F6B0A4→#EE7866→#F6B0A4→투명` 은은한 로즈 코랄 아우라, `sageHalo 3.2s` **opacity 0.12↔0.36** · scale .92↔1.24 · **`sg-core`**(r56): 중심 `#FFF9EC` 진주 크림 → `#FFE9BC` 소프트 골드 → 가장자리만 `#FFC9A6→#F5A692` 블러시 코랄(0.36↔0.95, 3.2s) · **`sg-rim`**(r69 stroke 5): `#F09A88→#F4B9A6→#FFE2BC→#EE8E7C` 코랄-로즈골드 링, **opacity 0.12↔0.34** (3.2s) · `sg-glow` r88 `#FFF8E8→#FFE1AF→#FFB8A2`(3.6s, 그대로) · 반짝임 3종은 따뜻한 금빛 `#FFF6DE` 유지 · 중심 `(533, 533)` 그대로 |
| 빛 번짐 픽셀 실측 | 같은 프레임(호흡 정지)에서 **dim(t=0) ↔ peak(t=1600)**: 유리 테두리 `(533,464)` `(252,237,215)→(248,212,186)` **따뜻함 +25**, 코어 가장자리 `(533,481)` **+20**, halo `(533,430)` +7 · `(626,533)` +14 — saturation **0.25** (과포화 아님, 종이 바탕에 은은하게만 보임) |
| reduced motion | `.sg-mouth` `animation: none` · `opacity 0` · `scaleY(0)` 고정 · halo .24 / core .72 / rim .22 정지 |
| 구현 | `cat-sage/src/template.html`(`.sg-mouth*` CSS + `@keyframes sageMeowK/T` · 수정구 gradient/blend/keyframes · 히어로 SVG `<g class="sg-mouths">`) · `cat-sage/src/app.js`(`sageLiveHtml()`에 mouths 그룹 · `sageFxHtml()` 새 gradient · `boopSage()`→`boopMeowTabby()` WAAPI) · `cat-sage/src/build.py`(`live`에 `mouthK`/`mouthT` 추가) · 로컬 제작 스크립트 `cat-sage/src/mouth.py` |
| 검증 | 로컬 `reports/cat-sage-duo-mouth/verify_mouth_local.py` **64/64 PASS** (`local-verify_result.json`) · 라이브 `verify_mouth_live.py` **64/64 PASS** (`live/live-verify_result.json`) — 입 2층 로드 · 박스 좌표 · origin · 20ms 간격 샘플 커브(새끼 0.10→1.00s, 태비 0.62→1.66s, 방향 전환 1회, hold 0.36/0.40s, 20ms 최대 변화 0.17 이하) · 유휴 4~12s 구간 입 닫힘 · 첫 울음 타이밍 · boop WAAPI · 결과 화면(K-Saju·Zodiac) 입 2층 · 수정구 gradient/opacity/픽셀 픽셀 · 320px 넘침 0 · reduced-motion 정지 · 콘솔/페이지 에러 0 · 외부 요청 0 |
| 산출물 | `reports/cat-sage-duo-mouth/` — `kitten-mouth-zoom.png` · `tabby-mouth-zoom.png` (닫힘↔열림 6배 확대) · `duo-talking-preview.gif` (0→2.05s, 50ms 41프레임, 480×206) · `orb-rose-dim-vs-peak.png` · `local-home-375.png` · `local-home-320.png` · `local-result-375.png` · `local-reduced-motion-375.png` · `local-boop-375.png` · `live/` (라이브 스크린샷·`live-verify_result.json`) |
| 빌드 | `cat-sage/index.html` **977,158 B** · md5 **`87b62277df0b8d6e938b17874cb17a6a`** · sha256 `33018786818a595622069e469101c735cb28df64a593171fcc01b9767f9cc5de` (구 970,807 B · md5 `708527c2ee54bbb32f93b8e9ea590a17` 대비 **+6,351 B**) |
| 배포 | `clubchef365/cat-sage` `main`: `9cfceb8` → **`fcd3ff868d7e2259af830004ef598d9523b74f23`** (tree `a694b855cf25427fd49d64875913f8d9756e9189`, `index.html` blob `93a59f0b8a29cc7cc912561d4818d5a323b1716d`) · 임시 fine-grained PAT `pickle-temp-cat-sage-mouth-1223` (clubchef365 · Only `clubchef365/cat-sage` · Contents R/W + Metadata R/O · 7일) → `vault capture-secret GITHUB_TEMP_CATSAGE_MOUTH --click`(확인 대화상자의 Generate token)으로 값 비노출 캡처 → GitHub Git Data API로 푸시 → 라이브 확인 직후 Settings에서 삭제 · 삭제 토큰 HTTP 401 확인 · `vault delete-secret` |
| 라이브 | https://cat-sage-tau.vercel.app/ — **HTTP/2 200 · 977,158 B · etag/md5 `87b62277df0b8d6e938b17874cb17a6a`** (로컬과 일치, `last-modified: Tue, 22 Dec 2026 16:31:29 GMT`) · 보안 헤더 5종 |

## 🐾 봉봉이·봉순이 듀오 도사 히어로 (2026-12-23)

흰 고양이 도사 1마리 컷아웃을 사용자의 실제 반려묘 **봉봉이(회색 아기고양이)·봉순이(고등어 태비)** 를 그린 듀오 도사 일러스트(`reports/my-cats-sage/03-duo-sages.png`, 1248×832)로 교체하고 라이브에 배포했습니다.

| 요소 | 내용 |
| --- | --- |
| 이미지 자산 | `cat-sage/src/assets/duo-sages.webp` **1080×720 (3:2) · 131.2 KB** — `make_duo_assets.py`가 크림 스튜디오 배경을 부드러운 알파로 제거(테두리 플러드필 + 흰 털 보호 그라디언트 가드 + 그림자 알파 램프 + 0.6px 페더), 3:2 균형 패딩 크롭(px) · `duo-avatar.webp` **512×512 · 62.9 KB** (두 도사 얼굴 크롭, 상단 원형 브랜드 배지용) |
| 홈 히어로 (Concept B) | 말풍선을 듀오 **위에** 중앙 정렬(`290×58` @375, 제목 `23px` 한 줄 `Your stars, with claws.`, 서브 `9.7px` 한 줄), 작은 아래쪽 꼬리(15×15, `rotate(90deg)`, 중앙)가 두 도사 사이를 향함 · 듀오 **334×222.7px** (375 기준, 요청 330–345×220–230 안) 중앙 배치 · 히어로 높이 315.1px |
| 0px 가림 | 말풍선↔듀오 사이 13px 간격 — UI 픽셀 ∩ 듀오 알파 **0px** (정지 · 호흡 최고점 모두) · 눈 4개·갓 2개·부채·수정구·찻잔·꼬리 2개 전부 0px. 이미지 테두리는 완전 투명(사각형 경계 없음) |
| 첫 화면 접힘선 | CTA `733–787px` · 안내문 `795–806px` → 812px 접힘선 위 (히어로·여백 소폭 압축) |
| 애니메이션 | 구 단일 고양이 `.sage-fx` 눈꺼풀 · `tail.webp`/`front.webp` 3레이어 제거. `sageBreathe 3.8s ease-in-out infinite` — `translateY(-5px) scale(1.015, 1.032)` · `transform-origin: 50% 94%`(대나무 돗자리 바닥 고정) · 수정구 glow `sageGlow 3.6s` — 1080×720 viewBox의 수정구 중심 `(533, 533)` r 88 정확히 정렬 + glint 3개 · 주변 금빛/코럴 별 4개 `sageTwinkle` · 히어로 스파크 2개 · 탭 boop `sageBoop 0.95s ease-in-out`(부드러운 쿠션 리프트, 960ms 후 숨쉬기 복귀) · `prefers-reduced-motion: reduce` 정지 |
| 결과 헤더 | K-Saju·Zodiac `.result-hero` 228px, `.result-cat` **190×126.7px** 우하단 — 말풍선·점수 스탬프와 0px 겹침 · 브랜드 아바타(홈/결과/보너스 헤더) `duo-avatar.webp` |
| 공유 카드 | `1080×1350` 스토리 카드: 아바타 `duo-avatar.webp`, 우측에 듀오 `(628, 500, 432×288)` — 말풍선·점수 씰·텍스트 컬럼과 겹치지 않음 · 바이럴 4종 공유 카드 아바타도 duo |
| 검증 | `reports/cat-sage-duo/verify_duo_local.py` **41/41 PASS** (`local-verify-duo_result.json`) · 스크린샷 `local-home-375.png` · `local-home-breathe-peak-375.png` · `local-result-ksaju-375.png` · `local-result-zodiac-375.png` · `local-home-320.png` · `local-after-boop-375.png` · `local-share-1080.png` |
| 라이브 | https://cat-sage-tau.vercel.app/ — **HTTP/2 200 · 899,806 B · etag/md5 `8afb9b35ac37014c883d039265464cf6`** (로컬과 일치, `last-modified: Tue, 22 Dec 2026 15:34:31 GMT`) · 보안 헤더 5종 |

### 듀오 배포 (2026-12-23)

- 커밋: 부모 `87bbaeac116425d68ef4362eb9ac297a2a96f502` → **`5e198dd350e3941fe24795beea2d9b8ae0bba38b`** (tree `5842936d4b4f804dd541bef739a299857e0a6058`, `index.html` blob `55c4832c43613f86b3b89b347e682fda6052cbda` 899,806 B · `README.md` 갱신)
- 임시 fine-grained PAT `pickle-temp-cat-sage-duo-1223` (clubchef365 · Only `clubchef365/cat-sage` · Contents R/W + Metadata R/O · 7일) → `vault capture-secret GITHUB_TEMP_CATSAGE_DUO --click e587`로 값 비노출 캡처 → GitHub Git Data API로 1커밋 푸시 → 배포 확인 직후 Settings에서 삭제, 삭제 토큰 HTTP 401 확인, `vault delete-secret GITHUB_TEMP_CATSAGE_DUO`.
- 라이브 검증 `reports/cat-sage-duo/verify_duo_live.py` **15/15 PASS** (`live-verify-duo_result.json`): 홈 좌표 로컬과 동일(히어로 315.1 · 말풍선 289.4×57.5@y82 · 듀오 334×222.7@y152.5 · CTA 733–787 · 안내문 795–806) · UI∩듀오 0px(정지·호흡 최고점) · sageBreathe 3.8s peak translateY −5.0·scale 1.015/1.032·origin(167, 209.297=222.66×0.94) · sageGlow 3.6s origin 533px 533px 중심 (185.34, 317.31) = 계산값 (185.34, 317.31) · boop 0.95s ease-in-out peak −3.99/1.022/0.992/−0.97° → 숨쉬기 복귀 · reduced-motion 정지 · K-Saju 결과 듀오 190×126.7·UI∩듀오 0px · Zodiac 듀오 190×126.7 · 보너스 모드 아바타 512 · 스토리 카드 1080×1350 708,356 B · 320px CTA 769.5·안내문 788.5 · 콘솔/페이지 에러 0 · 요청 호스트 `cat-sage-tau.vercel.app`만
- 라이브 스크린샷: `reports/cat-sage-duo/live-home-375.png` · `live-result-375.png` · `live-result-zodiac-375.png` · `live-breathe-peak-375.png` · `live-home-320.png` · `share-duo-1080.png` (라이브 페이지에서 생성한 1080×1350 PNG)

### 💬 두 고양이 말풍선 대화 히어로 (2026-12-23)

홈 히어로 위의 공용 말풍선 1개를 **고양이별 미니 만화 말풍선 2개**로 교체해 라이브에 배포했습니다(듀오 일러스트·애니메이션·결과 화면·스토리 카드·`nyangsaju/`는 그대로).

| 요소 | 내용 |
| --- | --- |
| 왼쪽 말풍선 (회색 새끼 고양이) | **“How’s my day?”** — 따뜻한 크림 pill `#FFF1D2` · 2px 잉크 테두리 · `15px` 라운드 · `2.5px` 잉크 그림자 · Fraunces 800 `13px`, 앞에 코럴 발도장(paw-dot SVG 12px) · `139.4×28.6 @ (20, 92)` · 오른쪽 말풍선보다 **10px 낮고 작음** |
| 오른쪽 말풍선 (태비 도사) | **“Stars, with claws.”** — 크리스프 화이트 `#FFFDF8` · 2px 잉크 테두리 · `16px` 라운드 · `3px` 그림자 · Fraunces 900 `16.5px`, `claws.` 코럴 이탤릭 + 금빛 밑줄(`::after`) · `172.7×34.2 @ (182.3, 82)` |
| 꼬리 (각자 고양이에게) | 두 말풍선 아래 작은 아래쪽 꼬리 `12×12` (`rotate(90deg)`, 8px 돌출) — 왼쪽 꼬리 중심 **141.4px = 새끼 고양이 두 눈 중앙 141.4px**, 오른쪽 꼬리 중심 **247.3px ≈ 태비 갓 정수리 248.4px**(실측 알파 정점 247.5px) |
| 캐치프레이즈 | 듀오 바로 아래 한 줄 `Korean Four Pillars in plain English.` (`10.2px`, Inter 650, `ink-2`, 중앙 정렬, `y 363.3–376`) → `Daily Zodiac Horoscope` 런처 바로 위 |
| 레이아웃 (375) | 말풍선 줄 `y 82–120.6` · 듀오 `334×222.7 @ (20.5, 136.6)` · 히어로 `60–376`(316px) · CTA `734–788` · 안내문 `796–807` → **812px 접힘선 위 5px 여유** · 가로 넘침 0 · 글자 잘림 0 |
| 등장 애니메이션 | `bubbleIn .46s cubic-bezier(.22,.8,.3,1) both` (`opacity 0→1`, `translateY(4px→0)`), 왼쪽 `delay .08s` → 오른쪽 `delay .43s`(**+0.35s**, 왼쪽이 먼저 말하고 오른쪽이 받아치는 리듬). WAAPI 실측: t=210ms 왼쪽 opacity 0.754·ty 0.98 / 오른쪽 0·ty 4.0, t=560ms 왼쪽 1·0 / 오른쪽 0.754·0.98, t=1000ms 둘 다 1·0. `prefers-reduced-motion: reduce` → 애니메이션 없음·opacity 1·transform none |
| 0px 가림 | UI 픽셀 ∩ 듀오 알파 **0px** — 정지·호흡 최고점 모두, 눈 4·갓 2·부채·수정구·찻잔·꼬리 2 전부 0. 꼬리 끝 여유: 정지 왼쪽 48.0px·오른쪽 17.5px / 호흡 최고점 왼쪽 37.5px·**오른쪽 5.5px**(알파 정점 y 127.5, 꼬리 끝 122.2) |
| 유지 | `sageBreathe 3.8s`(peak −5px · 1.015/1.032 · origin 50% 94%) · `sageGlow 3.6s`(수정구 중심 533,533 · 실측 중심 185.3, 301.5 = 계산값) · `sageTwinkle` 별 4·glint 3·스파크 2 · `sageBoop .95s ease-in-out`(실측 −4.0 / 1.022 / 0.992 / −0.97° → 호흡 복귀) · 결과 헤더(190×126.7·가림 0) · Zodiac · 바이럴 4종 · 스토리 카드 `1080×1350` 708,356 B · 보너스 카드 · 외부 요청 0 |
| 320px | 말풍선 왼쪽 `125.4×27.6 @ (12,96)` · 오른쪽 `154.7×32.6 @ (153.3,86)` · 듀오 `300×200 @ y139.6` · 캐치프레이즈 `343.6–355.6` · CTA `713.6–767.6` · 안내문 `786.6` · 가림 0(정지·호흡 최고점) · 넘침 0 |
| 검증 | 로컬 `reports/cat-sage-duo-bubbles/verify_bubbles_local.py` **54/54 PASS** (`local-verify-bubbles_result.json`) · 라이브 `verify_bubbles_live.py` **25/25 PASS** (`live-verify-bubbles_result.json`) · 스크린샷 `reports/cat-sage-duo-bubbles/live-home-375.png` · `live-home-320.png` · `live-breathe-peak-375.png` · `live-result-375.png` · `share-bubbles-1080.png` (로컬 `local-home-375.png` · `local-home-breathe-peak-375.png` · `local-home-375-normal.png` · `local-home-320.png` 등) |
| 백업 | 이전 빌드(공용 말풍선 `Your stars, with claws.`) `reports/cat-sage-duo-bubbles/backup-before-bubbles.html` (899,806 B · md5 `8afb9b35ac37014c883d039265464cf6` · 커밋 `0c7bc5a`) + 소스 백업 3종 |
| 빌드 | `cat-sage/index.html` **901,917 B** · md5 **`aee631777e43e9177967a9809797b456`** · sha256 `62ccd2929c3f0661fd27a89d0e07b3c8ef07b410bdd8ae9a0ed555ef4f5c290d` (구 899,806 B 대비 +2,111 B) |
| 배포 | `clubchef365/cat-sage` `main`: `0c7bc5a` → **`1936ca8ed342fe1ccad583b802230d4697e9a74b`** (tree `05c1f74d43d4c533308ac0ece6096375a67ed4e5`, `index.html` blob `bac827ad39f58594f694f56420c19c376c86d2af`) · 임시 fine-grained PAT `pickle-temp-cat-sage-bubbles-1223` (clubchef365 · Only `clubchef365/cat-sage` · Contents R/W + Metadata R/O · 7일) → `vault capture-secret GITHUB_TEMP_CATSAGE_BUBBLES --click`으로 값 비노출 캡처 → GitHub Git Data API로 푸시 → 배포 확인 직후 Settings에서 삭제·삭제 토큰 HTTP 401 확인·`vault delete-secret` |
| 라이브 | https://cat-sage-tau.vercel.app/ — **HTTP/2 200 · 901,917 B · etag/md5 `aee631777e43e9177967a9809797b456`** (로컬과 일치, `last-modified: Tue, 22 Dec 2026 15:47:51 GMT`) · 보안 헤더 5종 · 요청 호스트 `cat-sage-tau.vercel.app`만(2건) · 콘솔/페이지 에러 0 |

### 👀 4눈 깜빡임 · 두 꼬리 흔들림 · 수정구 발광 부스트 (2026-12-23)

사용자 요청 **“움직임 눈깜빡.꼬리”** + **“미니앱해외버젼인데 가운데 유리구 빛나거나불빛이 보이게 가능?”** 으로, 듀오 도사에 **네 눈 모두의 엇갈린 자연 깜빡임 · 두 꼬리의 느린 위아래 흔들림 · 수정구 발광 강화**를 넣어 라이브에 배포했습니다(말풍선·호흡·boop·별·glint·스토리 카드·`nyangsaju/`는 그대로).

| 요소 | 내용 |
| --- | --- |
| 눈꺼풀 패치 (4눈) | 눈 둘레 고양이 털을 Laplace 인페인팅 + 곡선 속눈썹 한 붓으로 그린 닫힌 눈 패치 4종 `duo-lidk1/k2/t1/t2.webp` (1,274–1,816 B) — 회색 새끼 눈 둘레는 회색 털, 태비 눈 둘레는 따뜻한 탠 털. `viewBox 1080×720`의 제 눈 위치 그대로 (`lidK1 x308 y293 72×62` · `lidK2 x398 y283 57×58` · `lidT1 x624 y197 66×53` · `lidT2 x712 y204 84×50`) |
| 닫힘 동작 | `.sg-lid`가 `scaleY(0)→1`(위→아래로 감김)·`opacity 0→1`, 눈 위쪽이 origin (`k1 343px 301px` · `k2 425.5px 290.7px` · `t1 656px 204.7px` · `t2 755.5px 210.7px`) — 닫힌 프레임에서 완전히 덮여 눈동자 잔여 0 |
| 회색 새끼 깜빡임 | `sageLidK 21s linear infinite` — 첫 완전 감김 **1.00s** → **7.60s** → **14.75s** + **15.40s**(자연 더블 블링크) → 반복(간격 6.6 / 7.15 / 0.65 / 6.6s, 감김 유지 0.13s, 닫힘 0.067s·열림 0.076s) |
| 태비 도사 깜빡임 | `sageLidT 24s linear infinite` — **2.40s** → **10.18s** → **17.96s** → 반복(간격 7.78 / 7.78 / 8.44s, 감김 유지 0.17s — 더 천천히·길게). 두 고양이의 주기(21s·24s)와 첫 깜빡임(1.0s·2.4s)이 달라 로봇처럼 같이 깜빡이지 않음 |
| 꼬리 레이어 | 왼쪽(회색) `duo-tail-l.webp` 5,164 B · 오른쪽(태비) `duo-tail-r.webp` 6,866 B · 뒤판 `duo-hole-l/r.webp` 6,208 / 8,126 B (지운 꼬리 자리에 `images --edit`로 양탄자 결·옷자락 재구성 + 바닥 그림자 워시 Laplace 보정, 정지 합성 차이 평균 0.16–0.24/255) · 앞 가림(소매) `duo-front-l/r.webp` 5,516 / 4,108 B (청록 옷감 색 분할 + 4px 확장, 뿌리가 옷 뒤로 들어가는 부분만) — viewBox 좌표: hole/tail L `x119 y515 131×128` · R `x805 y511 172×132` · front L `x167 y492 141×117` · R `x822 y487 104×97` |
| 꼬리 흔들림 | 왼쪽 `sageTailL 4.2s ease-in-out infinite` rotate **−10° ↔ +6°**, origin `186px 552px` · 오른쪽 `sageTailR 4.8s ease-in-out infinite` rotate **+6° ↔ −10°**, origin `912px 540px`, `animation-delay −1.35s`로 위상 어긋남 — 두 꼬리가 서로 다른 박자로 부드럽게(멈춤·튐 없음) |
| 수정구 발광 부스트 | `(533,533)` 중심 그대로: **`sg-halo`**(r118, 황금·오팔 radial, `sageHalo 3.2s ease-in-out`: opacity .25↔.78, scale .92↔1.24) · **`sg-core`**(r56, 오팔빛 내부 코어, `sageCore 3.2s`: opacity .36↔.95, scale .95↔1.07) · **`sg-rim`**(r69, 크림→골드→연청→라벤더 gradient stroke 5px, `sageRim 3.2s`: opacity .16↔.60) · **star-cross 반짝임 3개**(p1 531,474×1.35 · p2 586,490×1.05 · p3 475,550×1.1, `sageSparkle 2.6/3.0/2.4s` stagger) — 모두 `mix-blend-mode: screen`, 크림·골드·연청·라벤더 톤. 기존 `sg-glow`(r88, `sageGlow 3.6s`)·glint 3·별 4·`sageBreathe 3.8s`·`sageBoop .95s` 유지 |
| 0.00px 정렬 | 로컬·라이브 실측 halo·core·rim·glow 중심 `(185.34, 301.47)` = 계산값 `(185.34, 301.48)` → **dx 0.00 / dy −0.01px** (실제 화면은 수정구 위쪽 반지름 70·63 안쪽에 머무름) |
| reduced motion | `.sg-tail`·`.sg-lid`·`.sg-halo`·`.sg-rim`·`.sg-core`·`.sg-sparkle` 모두 `animation: none` · 눈 뜬 상태(scaleY 0, opacity 0) · 꼬리 0° · halo .5 / core .72 / rim .38 정지 |
| 구현 | `cat-sage/src/template.html`(CSS 키프레임 + 히어로 SVG의 `sg-live`·`sg-eyes` 빈 그룹·수정구 레이어) · `cat-sage/src/app.js`( `sageLiveHtml()` — `CAT_ASSETS.live` data URI + `liveMeta` 좌표로 레이어 생성, 결과 화면 `sageFxHtml`·홈 히어로 DOMParser 주입) · `cat-sage/src/build.py`(`assets_js()`에 live 10종 + 좌표) · 로컬 빌드 스크립트 `cat-sage/src/masks.py`·`build_layers.py`·`eyes.py` (src는 gitignored) |
| 검증 | 로컬 `reports/cat-sage-duo-live/verify_duo_live_local.py` **28/28 PASS** (`local-verify_result.json`) · 라이브 `verify_duo_live_live.py` **28/28 PASS** (`live-verify_result.json`) — 10장 레이어 로드 · 깜빡임 일정(1.0/7.6/14.75/15.4s · 2.4/10.18/17.96s) · 꼬리 각 −10↔+6° · halo/core dim↔peak · 0.00px 정렬 · 결과 헤더(K-Saju·Zodiac 탭) 레이어 10장 · 320px 넘침 0 · reduced-motion 정지 · 콘솔/페이지 에러 0 · 외부 요청 0 |
| 산출물 | `reports/cat-sage-duo-live/kitten-blink-zoom.png` · `tabby-blink-zoom.png` (닫힌 눈 4x 확대) · `tails-left-right-zoom.png` (왼 −10°/+6° · 오른 +6°/−10° 4패널) · `orb-glow-dim-vs-peak.png` (수정구 흐림↔피크 좌우 비교) · `duo-alive-preview.gif` (48프레임 × 100ms = 4.8s, 360×243, 1.98 MB) · `local-*.png` · `live/*.png` |
| 빌드 | `cat-sage/index.html` **970,807 B** · md5 **`708527c2ee54bbb32f93b8e9ea590a17`** · sha256 `d6fb4d81faed08d0eb48def5c437c7d052e688c2560a5fe03434ff92f6fe4fab` (구 901,917 B 대비 +68,890 B) |
| 배포 | `clubchef365/cat-sage` `main`: `8c86bd2` → **`bfe1dae6377b4004240303889c8a14b1898db79a`** (tree `967018664ab7d7a989460502337dbca3d48d5157`, `index.html` blob `6b6e68bebfa592d5bed81f2b546148ea6f03dee2`) · 임시 fine-grained PAT `pickle-temp-cat-sage-duo-live-1223` (clubchef365 · Only `clubchef365/cat-sage` · Contents R/W + Metadata R/O · 7일) → `vault capture-secret GITHUB_TEMP_CATSAGE_DUOLIVE --click`으로 값 비노출 캡처 → Git Data API로 푸시 → 라이브 확인 직후 Settings에서 삭제·삭제 토큰 HTTP 401 확인·`vault delete-secret` |
| 라이브 | https://cat-sage-tau.vercel.app/ — **HTTP/2 200 · 970,807 B · etag/md5 `708527c2ee54bbb32f93b8e9ea590a17`** (로컬과 일치, `last-modified: Tue, 22 Dec 2026 16:12:48 GMT`) · 보안 헤더 5종 · 요청 호스트 `cat-sage-tau.vercel.app`만 · 콘솔/페이지 에러 0 |

이전 단일 고양이 빌드는 `reports/cat-sage-duo/backup-single-cat.html` (md5 `c219b0cbffb7aa0b017407c745740676` · 843,428 B · 커밋 `87bbaea`)로 백업해 두었습니다. 이후 아래의 히어로 A안·애니메이션 절(2026-12-22)은 당시 단일 고양이 기준 기록입니다.

## 🎨 히어로 A안 — 작은 말풍선 왼쪽 · 고양이 우측 (2026-12-22)

사용자 승인 **A안 (`A안 · 작은 말풍선 왼쪽`)** 을 라이브 히어로에 적용했습니다. 말풍선이 왼쪽 눈을 가리던 기존 구도를 없애고, 얼굴·수염·갓을 100% 노출합니다.

| 요소 | 기존 | **A안 (적용)** |
| --- | --- | --- |
| 히어로 높이 | 308px | **292px** |
| 말풍선 | 228px · `margin-top: 11px` · 패딩 15/15/13/16 · 반경 21 | **178px** · `margin: 9px 0 0 -4px` (x=14) · 패딩 11/12/11/13 · 반경 19 · `box-shadow: 3px 3px 0` |
| 제목 `.big` | 32px · letter-spacing −.9 | **26px** · letter-spacing −.55 |
| 서브 `.sub` | 10.4px 3줄 ("Korean Four Pillars, translated into English you can actually use. No incense, no jargon.") | **9.7px 2줄** `"Korean Four Pillars in plain English."` · `text-wrap: balance` · margin-top 6 |
| 말풍선 꼬리 | 24×24 (`right:-22, bottom:22`) | **15×15** (`right:-12, bottom:18`) |
| 고양이 `.hero-cat` | 235.8×262 (`right:0, bottom:-4`) | **206×228.9** (`right:0, bottom:-2`) |
| 별 장식 `.hero-spark` | right 132 / top 10 · `.s2` right 12 / top 4 | **right 122 / top 14** · **`.s2` right 14 / top 8** |
| 좁은 화면 `≤350px` | 말풍선 204 · 제목 28 · 고양이 203.4×226 · 히어로 276 | 말풍선 **172** · 제목 26 유지 · 고양이 203.4×226 · 히어로 276 |

- 375×812 DPR2 검증: UI footprint ∩ 고양이 알파 = **0 px** (정지·호흡 최고점 모두) — 왼쪽/오른쪽 눈 · 얼굴(수염밴드) · 갓 · 부채 · 수정구 · 꼬리 모두 가림 0. CTA 725~779 · 안내문 789~800 으로 **812px 접힘선 위**에 여유 있게 들어오고, Viral 섹션은 815~.
- 320px 폭에서도 말풍선(172px)이 왼쪽 눈을 가리지 않음(0 px) · 가로 넘침 0 · 제목 2줄 유지.
- 애니메이션은 기존 그대로: 숨쉬기 3.8s · 꼬리 4.2s (+8°↔−18°) · 눈깜빡임 8.4s(첫 완전 감김 ~1000ms) · 수정구 glow 3.6s · 금빛 별 3개 · glint 3개 · boop 0.95s ease-in-out. 꼬리 `transform-origin: 24.6% 80.71%`는 새 크기에서 (50.68px, 184.74px)로 자동 스케일.
- **눈꺼풀 오버레이 스케일**: `.sage-fx` 는 `viewBox="0 0 504 560"` · `preserveAspectRatio="xMidYMid meet"` · `aspect-ratio: 504/560` (0.9) — 206×228.9 도 정확히 0.9 비율이라 강제 감김 프레임에서 양쪽 눈동자가 털색 `rgb(251,240,218)` 로 덮이고 속눈썹 잉크만 남음(변화 bbox 250.5~313.0 × 192.5~207.5 = 스케일된 눈 영역 250.3~313.7 × 191.7~208.5 와 일치).
- `prefers-reduced-motion: reduce` 정지 유지 · 외부 요청 0 · 콘솔/페이지 에러 0 · 가로 넘침 0.

## 🐱 고양이 도사 살아있는 애니메이션 (2026-12-22)

홈 히어로(`#sageHero`)와 K-Saju·Zodiac 결과(`.result-cat`)의 고양이 도사 일러스트에 **순수 CSS 키프레임 + 인라인 SVG 오버레이만으로** 초경량 살아있는 움직임을 입혔습니다. 외부 라이브러리·이미지·동영상 0건, `index.html` 용량 722,411 → 732,090 B(살아있는 애니메이션 +9,679 B) → 839,062 B(꼬리 레이어 +106,972 B) → 843,892 B(꼬리 탁탁 썸프 v2 +4,830 B) → 843,338 B(꼬리 부드러운 위아래 파동 v3 + 숨쉬기 강화 −554 B) → **843,240 B**(boop 부드럽게 완화 −98 B).

| 효과 | 구현 |
| --- | --- |
| 부드러운 숨쉬기 | `.sage-art` — `transform-origin: 50% 95%`(돗자리·발은 거의 고정, 상체·머리·갓이 부풀며 오름), **3.8s** ease-in-out 무한 반복 `translateY(0 → −6px)` + `scale(1, 1 → 1.018, 1.038)` + `rotate(0 → 0.5deg)`. 실측(구 홈 236×262): 상단 16.52px 상승 · 얼굴 12.60px 상승 · 높이 +12.08px · 하단 4.43px (A안 206×228.9에서는 같은 비율 ×0.874 → 상단 ≈14.4px · 얼굴 ≈11.0px) |
| 자연스러운 눈 깜빡임 | `cat-sage-cutout.webp`(504×560)와 같은 비율의 래퍼에 같은 `viewBox="0 0 504 560"` 인라인 SVG — 측정한 눈 좌표(왼쪽 눈 199~264 × 172~204 · 오른쪽 눈 302~354 × 163~195)에 털색(`#fbf0da`) 눈꺼풀과 잉크(`#332313`) 속눈썹 선. 8.4s 주기 키프레임에 첫 감김을 **~1.0초**(11.9% = 999.6ms)로 앞당기고, 0.14s 감김 2회(단일 → 이어서 더블 블링크, 1.00s · 1.57s) |
| 수정구 반짝임 · 금빛 별 | 수정구(`cx 433 cy 468`) 위 `sageGlow` 3.6s glow pulse + 유리구 안 glint 3개 · 주변 금빛 별 3개 `sageTwinkle` |
| 탭(boop) 반응 | 고양이 도사를 톡 누르면(클릭 / Enter·Space) `.boop` → `sageBoop` **0.95s ease-in-out** 부드러운 쿠션 리프트 + 살짝 끄덕임(`0% → 45% translateY(-4px) scale(1.022, .992) rotate(-1deg) → 100%`) — 스쿼시·바운스 없음, 960ms 타이머로 클래스 제거 후 숨쉬기(3.8s)로 매끄럽게 복귀 |
| 꼬리 부드러운 위아래 파동 (v3) | 원본 504×560 컷아웃을 1:1로 3개 레이어로 분리 — **본체**(`body.webp`, 꼬리 자리를 지운 배경 플레이트로 복원: 지우개로 꼬리를 없앤 일러스트에서 대나무 돗자리·바닥·소매를 다시 채움 + 바닥 그림자는 라플라스 확산) + **꼬리**(`tail.webp`, `transform-origin: 24.6% 80.71%` 뿌리 기준 **4.2s ease-in-out** 무한 · 키프레임 `0%, 100% → rotate(8deg)` · `50% → rotate(-18deg)` = 순수 사인파형 위아래 파동, 총 **26° 스윙**, 멈춤·내리치기·바운스 없음) + **앞 레이어**(`front.webp`, 소매·도포끝이 꼬리 뿌리를 앞에서 가림). 세 레이어 모두 base64 인라인(WebP), 기존 숨쉬기·깜빡임·수정구·boop와 함께 동작 |

- `prefers-reduced-motion: reduce` → 모든 애니메이션 정지, 눈은 뜬 상태로 고정.
- 픽셀 검수: 눈 감은 프레임에서 양쪽 눈동자(232,187 · 327,180)가 `rgb(51,33,19)` → `rgb(251,240,218)`(털색)로 완전히 덮이고, 검은 픽셀은 얇은 속눈썹 선만 남는 것을 확인(`reports/cat-sage-anim/en-blink-check.png`).

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | **단일 파일 앱** (899,806 B · `cat-sage/src/build.py`가 생성). 만세력 엔진(KARI 기준 음력 테이블 + 24절기)·영문 콘텐츠·UI·폰트(Fraunces/Inter/Space Mono, OFL)·이미지(듀오 도사 `duo-sages.webp` 1080×720 + `duo-avatar.webp` 512×512 → base64)·듀오 애니메이션(CSS 키프레임 + 인라인 SVG: 수정구 glow·glint·별)이 모두 인라인. **외부 요청 0건** |
| `vercel.json` | 정적 배포 설정 + 보안 헤더 6종 |
| `.gitignore` | 소스(`src/`)·환경 파일 제외 |

> 빌드 소스(`cat-sage/src/template.html`, `app.js`, `build.py`)와 검증 스크립트는 저장소에 넣지 않습니다. 로컬에서 `python3 cat-sage/src/build.py` 로 `index.html` 재생성 (기존 `nyangsaju/` 원본은 읽기만 함).

## 수익화 모델 (100% 무료 + 애드센스)

- **결제·잠금 해제 없음** ($1.99 결제창 제거). 수익은 디스플레이 광고로만 냅니다.
- 승인 후 실제 AdSense 코드를 넣을 **`AD · Sample Banner` 슬롯**:
  - 홈: `#adSlotHome` — `320×100`
  - K-Saju 탭: `#adSlotMid` `300×180` (인피드) · `#adSlotBottom` `320×100`
  - Zodiac 탭: `#adSlotZMid` `300×180` (인피드) · `#adSlotZBottom` `320×100`
  - 바이럴 미니모드(4종 공통): `#adSlotBonus` `320×100` (모드당 1슬롯 · 결과 하단)
- 샘플 슬롯 클릭 시 “Sample ad slot — a real AdSense unit goes here after approval.” 토스트만 뜨고 이동하지 않습니다.

## 만세력 계산 (실제 계산 기반)

- 엔진: `nyangsaju/build/data.js` + `engine.js` (KARI 기준 음력 1000~2050, 24절기 1939~2028 KST, 음력↔양력, 사주 4기둥·오행·십신)을 그대로 인라인.
- 일진: `NG.termPillars(년, 월, 일)`의 **일주 천간·지지** → 내 일간과 십신(10종) + 일지 관계(같음/육합/삼합/충/형/자형)로 점수·게이지·팩폭을 결정론적으로 계산(같은 날 새로고침해도 같은 결과).
- 예: 1995-12-15 (Time unknown, Male, Solar) → `庚辰 · Steel Dragon`, `♐ Sagittarius`; 2026-12-22(KST) → `庚午 · Metal Horse · 比肩 Mirror Energy` 61점; 12-23 → `辛未 · Metal Goat`; 12-21 → `己巳 · Earth Snake`.
- K-drama / K-pop 한 줄은 실제 연예인·그룹명 없이 저작권 안전한 일반 은유만 사용.

## 별자리 오늘의 운세 (Zodiac Horoscope)

- **결정론적**: 시드 `'cat-sage-zodiac-v1|' + 별자리 + '|' + YYYY-MM-DD(KST)` → FNV-1a + mulberry32. 같은 날 같은 별자리는 새로고침해도 같은 결과, 날짜가 바뀌면 점수·문구·게이지·Lucky·Chemistry가 바뀝니다.
- **날짜 연동**: 결과 화면의 `◀ Yesterday / Today / Tomorrow ▶` 스위치가 K-Saju·Zodiac 두 탭에 공통으로 적용됩니다.
- **문구 풀**: 12별자리 × 5개 위트 한 줄(60문구, 날짜 순환) + 별자리별 `DO` 3 · `DON'T` 3 + 원소별 Lucky 색 + 시간대 9종 + `Best Match` / `Watch Out` 궁합.
- 별자리 데이터: 원소(Fire/Earth/Air/Water) · 지배성(Mars · Venus · Mercury · Moon · Sun · Mercury · Venus · Pluto · Jupiter · Saturn · Uranus · Neptune) · 날짜 범위 · 별칭(the Ram … the Fish).
- 생년월일이 없을 때 홈 런처로 열면 오늘 날짜의 태양 별자리가 기본 선택됩니다.

## 보안 / 개인정보

- API 키·비밀값·`.env`·서버 없음. `index.html` 전체 grep: `http://` 0 · `https://` 0 · `fetch(`/`XMLHttpRequest`/`WebSocket` 0 · `navigator.clipboard` 0 · `AIza…`/`ghp_`/`github_pat_` 0.
- 입력한 생년월일은 브라우저 `localStorage`(`catsage_birth_v1`)에만 저장됩니다. 미니모드 입력은 메모리에만 있고 네트워크로 전송되지 않습니다.
- 폰트·이미지·엔진까지 전부 인라인이라 미니앱 단일 HTML로도 동일하게 동작합니다.

## 검증 (2026-12-22)

- **boop 부드럽게 완화 로컬** `reports/cat-sage-boop-soft/verify_boop_soft_local.py`: **24/24 PASS** (`local-verify-boop-soft_result.json`) — `.sage-art.boop { animation: sageBoop .95s ease-in-out both; }`, 키프레임 `0% translateY(0) scale(1,1) rotate(0deg)` / `45% translateY(-4px) scale(1.022, .992) rotate(-1deg)` / `100%` 복귀, WAAPI duration 950ms·offsets `[0, .45, 1]`, 실측 translateY −4.00px·scaleX 1.022·scaleY 0.992·rotate −0.97°, 최대 속도 0.0165 px/ms·방향 전환 1회(스냅/바운스 없음), 972ms에 `.boop` 제거 → `sageBreathe 3.8s`로 transform 0에서 매끄럽게 복귀·호흡 재개, `.sageTail 4.2s`는 탭 중에도 끊김 없이 계속(15.8° 스윙), Enter/Space 동작, reduced-motion 정지, 에러 0·외부 요청 0
- **꼬리 부드러운 위아래 파동 v3 로컬** `reports/cat-sage-tail-v3/verify_tail_v3_local.py`: **64/64 PASS** (`local-verify-tail-v3_result.json`) — `sageTail 4.2s ease-in-out infinite`, 키프레임 `0%,100% 8° / 50% −18°`, 150ms 간격 29샘플 곡선 단조(하강→상승)·플레이트/슬랩 없음(최대 3.16°/150ms)·대칭, 실시간 −18.0°~+8.0°·방향 반전 2회(바운스 없음), 숨쉬기 `sageBreathe 3.8s` origin 50% 95%·translateY −6px·scale 1.018/1.038 실측(상단 16.52px·얼굴 12.60px·높이 +12.08px), 극단 프레임 `tail-v3-up-375.png`/`tail-v3-down-375.png`·8배 `tail-v3-up-zoom.png`/`tail-v3-down-zoom.png`·`tail-v3-preview.gif`(4.2s 루프 28프레임×150ms), reduced-motion, 기존 애니메이션 유지
- **꼬리 탁탁 썸프 v2 로컬(이력)** `reports/cat-sage-tail-v2/verify_tail_v2_local.py`: **55/55 PASS** (`local-verify-tail-v2_result.json`) — UP −18°(t=480ms)/DOWN +10°(t=960ms) 극단 프레임 `tail-v2-up-375.png`/`tail-v2-down-375.png` 와 8배 확대 `tail-v2-up-zoom.png`/`tail-v2-down-zoom.png`, `tail-v2-preview.gif`(2.4s 루프 24프레임), 비트 표·`tip_dy 12.9 CSS px`, reduced-motion, 기존 애니메이션 유지
- **꼬리 흔들기 로컬(v1, 이력)** `reports/cat-sage-tail/verify_tail_local.py`: **50/50 PASS** (`local-verify-tail_result.json`) — 극단 프레임 `tail-left.png`/`tail-right.png` (+5°/−5°), 레이어·키프레임·reduced-motion·기존 애니메이션 유지
- **고양이 도사 애니메이션 로컬** `reports/cat-sage-anim/verify_anim_local.py`: **52/52 PASS** (`local-verify-anim_result.json`)
  - 호흡 3.8s ease-in-out (`translateY −6px` · `scale 1.018/1.038` · `rotate 0.5deg`) · origin 50% 95% · 눈꺼풀 8.4s 키프레임 — 첫 깜빡임 ~1.0s(999.6ms, 실측 998ms 시작·1117ms 완전 감김) · 0.14s 감김 2회 · 더블 블링크 · 수정구 glow 3.6s · 금빛 별 3개 · glint 3개
  - 강제 감김 픽셀 검수(`en-blink-check.png`, `en-result-face-closed.png`) — 양쪽 눈동자 털색 덮임 · 검은 픽셀은 속눈썹 선만
  - boop 클릭/키보드(0.95s ease-in-out 후 숨쉬기 복귀) · K-Saju 61점·Zodiac 82점 결과 모두 `.result-cat`(171×190) 적용 · `prefers-reduced-motion` 정지 · 콘솔/페이지 에러 0 · 외부 요청 0 · 가로 넘침 0
- **기존 회귀(새 빌드에 재실행)**: `reports/cat-sage-anim/verify_regression_viral_local.py` **109/109 PASS** · `verify_regression_zodiac_local.py` **88/88 PASS**
- **바이럴 4종 로컬** `file://` Playwright 375×812 DPR2: **109/109 PASS** (`reports/cat-sage-viral/verify_viral_local.py` · `local-verify-viral_result.json`)
  - 홈 2×2 `🔥 Viral Mini-Modes (4 FREE)` 섹션(CTA 아래) · 기존 Zodiac 런처/생년월일 폼 무회귀
  - K-Saju `1995-12-15` → `庚辰 · Steel Dragon` → `2026-12-22` `庚午 · Metal Horse` · `比肩 Mirror Energy` · **61점** · Tomorrow `辛未` · Yesterday `己巳` / Zodiac `♐ Sagittarius` **82점** · 12칩 · 결과 하단 컴팩트 칩
  - Battle: 61 vs 82 · gap 21 · `MILD BEEF` · 심판 한 줄 · Pick your side · 날짜 변경 재계산 · 결정론 · PNG 다운로드(1080×1350 `cat-sage-battle.png`)
  - Pet: `Mochi`/`Cat`/`2024-06-01` → `丙申 · Fire Monkey` · Roast · Ignore · Treat 55% · Toy/Nap · `PET-20261222-…` · 종/이름/날짜 변경 재계산 · 결정론 · PNG(1080×1350 `cat-sage-pet.png`)
  - Flags: 3 Green + 3 Red + Warning + Chaos /100 + `CS-20261222-…` · 날짜 변경 재계산 · 결정론 · PNG(1080×1350 `cat-sage-flags.png`)
  - Crush: A `庚辰 · Steel Dragon` ♐ vs B(기본 `1999-05-21`) `癸酉 · Water Rooster` ♊ · Compatibility 83% · Arguing on a trip 35% · Who apologizes first · Shared Vibe · Roast · 이름/생일/관계 변경 재계산 · 4관계×8생일 렌더 · 결정론 · PNG(1080×1350 `cat-sage-crush.png`)
  - 각 모드 `AD · Sample Banner` 1슬롯(320×100) · 콘솔/페이지 에러 0 · 가로 넘침 0(375/320) · 깨진 이미지 0 · 외부 요청 0
- **기존 회귀(구 스위트 재실행)** `reports/cat-sage-viral/verify_regression_ksaju_zodiac.py`: **88/88 PASS** (`regression/local-verify-zodiac_result.json`)
- 라이브 https://cat-sage-tau.vercel.app/ Playwright 375×812 DPR2: `reports/cat-sage-viral/verify_viral_live.py` · `live-verify-viral_result.json`
  - 스크린샷: `reports/cat-sage-viral/live-battle-375.png`, `live-pet-375.png`, `live-flags-375.png`, `live-crush-375.png`, `share-crush-1080.png`(라이브 다운로드)
- **히어로 A안 로컬** `reports/cat-sage-hero-a/verify_hero_a_local.py`: **37/37 PASS** (`local-verify-hero-a_result.json`) — 375×812 DPR2: 말풍선 178px@x14·제목 26px·서브 2줄·고양이 206×228.9·히어로 292px, UI∩고양이 0px(정지·호흡 최고점), CTA 725~779·안내문 789~800(접힘선 위), 강제 감김 눈꺼풀 정렬(양눈 털색 덮임·속눈썹선 유지·bbox 일치), 숨쉬기 3.8s 실측 −6.0px/1.038, 꼬리 4.2s 실측 −18.0°~+8.0°·origin 스케일, 첫 눈감김 1000.0ms, boop 0.95s 실측 −4.0px/1.022/.992/−0.97°·963.9ms 후 숨쉬기 복귀, reduced-motion 정지, 320px 눈 겹침 0·넘침 0, 콘솔 에러 0·외부 요청 0
  - 스크린샷: `local-home-375.png` · `local-breathe-peak-375.png` · `local-blink-open-375.png` / `local-blink-closed-375.png` · `local-blink-check.png`(위=뜬 눈, 아래=감은 눈 확대) · `local-home-320.png`
- `curl -sI https://cat-sage-tau.vercel.app/` → HTTP/2 200 · **843,428 B (md5 `c219b0cbffb7aa0b017407c745740676`)**, 보안 헤더 6종 적용.
