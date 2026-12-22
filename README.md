# Cat Sage · Daily K-Saju — English (미국·영어권용 무료 일일 K-Saju)

**「냥사주」의 영문판**입니다. 고양이 도사가 오늘의 일진(日辰)을 만세력으로 계산해 영어 한 줄 팩폭과 점수, 4가지 게이지로 풀어줍니다. **100% 무료 · 회원가입 없음 · 결제 없음**.

- 라이브: **https://cat-sage-tau.vercel.app/**
- 저장소: https://github.com/clubchef365/cat-sage
- Vercel 프로젝트: `clubchef365/cat-sage` (Hobby · Framework Preset **Other** · Build Command 없음 · Output Directory `.`)

## 무엇을 하나요

| 화면 | 내용 |
| --- | --- |
| 홈 (`#viewHome`) | Cat Sage 히어로 말풍선 *“Your stars, with claws.”* · 생년월일 입력(Month/Day/Year · 태어난 시간 12시진 + `Time unknown` · Solar/Lunar · 윤달 · Gender, `localStorage` 자동 저장) · 입력 즉시 실제 계산된 **일주 배지**(예: `庚辰 · Steel Dragon · Geng Chen`)와 **서양 별자리 칩**(`♐ Sagittarius`) · `Get my Free Daily K-Saju →` CTA · `AD · Sample Banner`(320×100) |
| 결과 (`#viewResult`, 독립 뷰) | `‹ Home` · `Cat Sage` · `Edit Birthday` 헤더 · `◀ Yesterday / Today / Tomorrow ▶` 날짜 스위치(실제 일진 재계산) · `🐾 The Sage says` 팩폭 한 줄(십신 10종 × 일지 관계 6종 + 기본 = 90개 문구) · 점수 스탬프 `/ 100` · `Money / Love / Work / Energy` 4 게이지 · `Your 5 Elements` 실제 사주 오행 개수 · `Lucky 3`(색·숫자·방향) · `DO / DON'T` · `K-Energy preview`(K-drama · K-pop 한 줄 + Zodiac Sign 보너스 칩) · `AD · Sample Banner`(300×180 인피드 · 320×100 하단) · **`Download Story Card (1080×1350)`** Canvas PNG(`cat-sage-daily.png`) · 면책 *“For cultural & entertainment purposes only. Free daily K-Saju.”* |

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | **단일 파일 앱** (595,116 B · `cat-sage/src/build.py`가 생성). 만세력 엔진(KARI 기준 음력 테이블 + 24절기)·영문 콘텐츠·UI·폰트(Fraunces/Inter/Space Mono, OFL)·이미지(`webp` → base64)가 모두 인라인. **외부 요청 0건** |
| `vercel.json` | 정적 배포 설정 + 보안 헤더 6종 |
| `.gitignore` | 소스(`src/`)·환경 파일 제외 |

> 빌드 소스(`cat-sage/src/template.html`, `app.js`, `build.py`)와 검증 스크립트는 저장소에 넣지 않습니다. 로컬에서 `python3 cat-sage/src/build.py` 로 `index.html` 재생성 (기존 `nyangsaju/` 원본은 읽기만 함).

## 수익화 모델 (100% 무료 + 애드센스)

- **결제·잠금 해제 없음** ($1.99 결제창 제거). 수익은 디스플레이 광고로만 냅니다.
- 승인 후 실제 AdSense 코드를 넣을 **`AD · Sample Banner` 슬롯 3개**:
  1. `#adSlotHome` — 홈 하단 `320×100`
  2. `#adSlotMid` — 결과 본문 중간 `300×180` (인피드)
  3. `#adSlotBottom` — 결과 하단 `320×100`
- 샘플 슬롯 클릭 시 “Sample ad slot — a real AdSense unit goes here after approval.” 토스트만 뜨고 이동하지 않습니다.

## 만세력 계산 (실제 계산 기반)

- 엔진: `nyangsaju/build/data.js` + `engine.js` (KARI 기준 음력 1000~2050, 24절기 1939~2028 KST, 음력↔양력, 사주 4기둥·오행·십신)을 그대로 인라인.
- 일진: `NG.termPillars(년, 월, 일)`의 **일주 천간·지지** → 내 일간과 십신(10종) + 일지 관계(같음/육합/삼합/충/형/자형)로 점수·게이지·팩폭을 결정론적으로 계산(같은 날 새로고침해도 같은 결과).
- 예: 1995-12-15 (Time unknown, Male, Solar) → `庚辰 · Steel Dragon`, `♐ Sagittarius`; 2026-12-22(KST) → `庚午 · Metal Horse · 比肩 Mirror Energy`; 12-23 → `辛未 · Metal Goat`; 12-21 → `己巳 · Earth Snake`.
- K-drama / K-pop 한 줄은 실제 연예인·그룹명 없이 저작권 안전한 일반 은유만 사용.

## 보안 / 개인정보

- API 키·비밀값·`.env`·서버 없음. `index.html` 전체 grep: `http://` 0 · `https://` 0 · `fetch(`/`XMLHttpRequest`/`WebSocket` 0 · `AIza…`/`ghp_`/`github_pat_` 0.
- 입력한 생년월일은 브라우저 `localStorage`(`catsage_birth_v1`)에만 저장됩니다. 네트워크 전송 없음.
- 폰트·이미지·엔진까지 전부 인라인이라 미니앱 단일 HTML로도 동일하게 동작합니다.

## 검증 (2026-12-22)

- 로컬 `file://` Playwright 375×812 DPR2: **61/61 PASS** (`reports/cat-sage-en/local-verify_result.json`)
- 라이브 https://cat-sage-tau.vercel.app/ Playwright 375×812 DPR2: **25/25 PASS** (`reports/cat-sage-en/live-verify_result.json`)
  - 콘솔/페이지 에러 0 · 가로 넘침 0 · 이미지 깨짐 0 · 외부 도메인 요청 0 · 1080×1350 PNG 다운로드 확인
  - 스크린샷: `reports/cat-sage-en/live-home-375.png`, `live-result-375.png`, `share-card-1080.png`
- `curl -sI https://cat-sage-tau.vercel.app/` → HTTP/2 200 (595,116 B · md5 `c75e93babbbf6884f0e984e3a03a0040`, 로컬과 동일), 보안 헤더 6종 적용.
