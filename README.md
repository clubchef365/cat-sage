# Cat Sage · Daily K-Saju — English (미국·영어권용 무료 일일 K-Saju + Zodiac Horoscope)

**「냥사주」의 영문판**입니다. 고양이 도사가 오늘의 일진(日辰)을 만세력으로 계산해 영어 한 줄 팩폭과 점수, 4가지 게이지로 풀어줍니다. 여기에 **12별자리 오늘의 운세(Zodiac Horoscope)** 탭이 더해져 별자리만 골라도 오늘의 운세를 볼 수 있습니다. **100% 무료 · 회원가입 없음 · 결제 없음**.

- 라이브: **https://cat-sage-tau.vercel.app/**
- 저장소: https://github.com/clubchef365/cat-sage
- Vercel 프로젝트: `clubchef365/cat-sage` (Hobby · Framework Preset **Other** · Build Command 없음 · Output Directory `.`)

## 무엇을 하나요

| 화면 | 내용 |
| --- | --- |
| 홈 (`#viewHome`) | Cat Sage 히어로 말풍선 *“Your stars, with claws.”* · **✨ `Daily Zodiac Horoscope` 런처**(히어로 바로 아래 · 누르면 별자리 운세 뷰로 바로 이동, 생년월일 없이도 열림) · 생년월일 입력(Month/Day/Year · 태어난 시간 12시진 + `Time unknown` · Solar/Lunar · 윤달 · Gender, `localStorage` 자동 저장) · 입력 즉시 실제 계산된 **일주 배지**(예: `庚辰 · Steel Dragon · Geng Chen`)와 **서양 별자리 칩**(`♐ Sagittarius`) · `Get my Free Daily K-Saju →` CTA · `AD · Sample Banner`(320×100) |
| 결과 공통 (`#viewResult`) | `‹ Home` · `Cat Sage` · `Edit Birthday` 헤더 · `◀ Yesterday / Today / Tomorrow ▶` 날짜 스위치 · **`🐾 K-Saju │ ✨ Zodiac` 2탭 세그먼트**(날짜 스위치 바로 아래 · 기존 K-Saju 결과 카드 바로 위) |
| 결과 · `K-Saju` 탭 | `🐾 The Sage says` 팩폭 한 줄(십신 10종 × 일지 관계 6종 + 기본 = 90개 문구) · 점수 스탬프 `/ 100` · `Money / Love / Work / Energy` 4 게이지 · `Your 5 Elements` 실제 사주 오행 개수 · `Lucky 3`(색·숫자·방향) · `DO / DON'T` · `K-Energy preview`(K-drama · K-pop 한 줄 + Zodiac Sign 보너스 칩) · `AD · Sample Banner`(300×180 인피드 · 320×100 하단) · **`Download Story Card (1080×1350)`** Canvas PNG(`cat-sage-daily.png`) · 면책 *“For cultural & entertainment purposes only. Free daily K-Saju.”* |
| 결과 · `Zodiac` 탭 | 생년월일의 별자리가 자동 선택(예: `1995-12-15` → `♐ Sagittarius`) · **12별자리 칩**(`Aries` ~ `Pisces` 4×3 컴팩트 그리드) · 별자리 심볼·이름(the Archer) · 원소(`Fire / Earth / Air / Water`) · 날짜 범위 · 지배성(`Ruling Planet`) · `✨ The Zodiac says` 위트 한 줄(12별자리 × 5문구 = **60문구**, 날짜 해시로 매일 회전) · 점수 스탬프 `/ 100` · `Love / Money / Work / Energy` 4 게이지 · `DO / DON'T` · `Chemistry`(`Best Match` · `Watch Out`) · `Lucky 3`(`Color / Number / Time`) · `AD · Sample Banner`(300×180 · 320×100) · 면책 *“For entertainment purposes only. Free daily Zodiac Horoscope.”* |

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | **단일 파일 앱** (621,336 B · `cat-sage/src/build.py`가 생성). 만세력 엔진(KARI 기준 음력 테이블 + 24절기)·영문 콘텐츠·UI·폰트(Fraunces/Inter/Space Mono, OFL)·이미지(`webp` → base64)가 모두 인라인. **외부 요청 0건** |
| `vercel.json` | 정적 배포 설정 + 보안 헤더 6종 |
| `.gitignore` | 소스(`src/`)·환경 파일 제외 |

> 빌드 소스(`cat-sage/src/template.html`, `app.js`, `build.py`)와 검증 스크립트는 저장소에 넣지 않습니다. 로컬에서 `python3 cat-sage/src/build.py` 로 `index.html` 재생성 (기존 `nyangsaju/` 원본은 읽기만 함).

## 수익화 모델 (100% 무료 + 애드센스)

- **결제·잠금 해제 없음** ($1.99 결제창 제거). 수익은 디스플레이 광고로만 냅니다.
- 승인 후 실제 AdSense 코드를 넣을 **`AD · Sample Banner` 슬롯** (같은 화면에 2개 + 홈 1개):
  - 홈: `#adSlotHome` — `320×100`
  - K-Saju 탭: `#adSlotMid` `300×180` (인피드) · `#adSlotBottom` `320×100`
  - Zodiac 탭: `#adSlotZMid` `300×180` (인피드) · `#adSlotZBottom` `320×100`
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
- 입력한 생년월일은 브라우저 `localStorage`(`catsage_birth_v1`)에만 저장됩니다. 네트워크 전송 없음.
- 폰트·이미지·엔진까지 전부 인라인이라 미니앱 단일 HTML로도 동일하게 동작합니다.

## 검증 (2026-12-22)

- 로컬 `file://` Playwright 375×812 DPR2: **88/88 PASS** (`reports/cat-sage-en/verify_zodiac_local.py` · `local-verify-zodiac_result.json`)
  - K-Saju 무회귀: `1995-12-15` → `庚辰 · Steel Dragon` → `2026-12-22` `庚午 · Metal Horse` · `比肩 Mirror Energy` · **61점** · Tomorrow `辛未` · Yesterday `己巳`
  - Zodiac: 탭 전환 → `♐ Sagittarius` 자동 선택 · 12별자리 칩(잘림 0) · `♈ Aries`/`♏ Scorpio` 클릭 시 내용 변경 · Yesterday/Today/Tomorrow 날짜별 점수·문구 변경 · 새로고침 결정론 동일 · 홈 런처(히어로 아래, 폼 위) → Zodiac 바로 열림
  - 콘솔/페이지 에러 0 · 가로 넘침 0(320/360/375/390) · 이미지 깨짐 0 · 외부 요청 0 · 320px에서도 별자리 칩 잘림 0 · 말풍선-점수 스탬프 겹침 0
- 라이브 https://cat-sage-tau.vercel.app/ Playwright 375×812 DPR2: `reports/cat-sage-en/verify_zodiac_live.py` · `live-verify-zodiac_result.json`
  - 스크린샷: `reports/cat-sage-en/live-zodiac-375.png`, `live-zodiac-switch-375.png`
- `curl -sI https://cat-sage-tau.vercel.app/` → HTTP/2 200 · 621,336 B (md5는 `reports/cat-sage-en/NOTES.md`), 보안 헤더 6종 적용.
