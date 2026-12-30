# 레푸스 포항시청점 홈페이지 (v8 · 2026-12-30)

원페이지 정적 홈페이지입니다. 빌드 도구 없이 HTML/CSS/JS 파일만으로 동작하며, `refuss-repo/`가 GitHub `leeingyeong88-boop/refusspohang.com`에 연결되어 Cloudflare로 자동 배포됩니다.

- 라이브: https://refusspohang.com
- 저장소: https://github.com/leeingyeong88-boop/refusspohang.com (`main` push → 자동 배포)

---

## 1. 파일 구성

```
refusspohang.com/
├── index.html          원페이지 (헤더 PC 가로 내비 / 모바일 드로어 · 히어로 슬라이드쇼 · 요약 바 · 관리 프로그램·가격 · 대표원장 · 매장 소개 · 첫 방문 · 어르신·출장 · 후기 · 유튜브·블로그 4열 · FAQ · 오시는 길 · 푸터 · 모바일 하단 예약 버튼 · 사례 갤러리 모달 · 영상 16:9 모달 · 매장 사진 라이트박스)
├── styles.css          공통 CSS (크림/버건디 팔레트 · 반응형)
├── script.js           메뉴 드로어 + FAQ 아코디언 + 사례 갤러리 모달 + 매장 사진 라이트박스 + 히어로 슬라이드쇼 + 유튜브 16:9 모달
├── assets/
│   ├── hero-01..04.jpg 히어로 초광각 슬라이드 4장 (1800×750)
│   ├── hero.jpg        이전 대표 사진 (미사용)
│   ├── intro.mp4       매장 소개 영상 (58초 · 540×960 · 3.7MB)
│   ├── intro-poster.jpg 영상 썸네일 (10초 지점 프레임)
│   ├── cases/          관리 전·후 사례 사진 20장 + 맞춤 인솔 2장 (아래 7번 참고)
│   │                   ingrown-01..08 / scaling-01..06 / callus-01..06 — 1000×477~492 (사진 영역만 크롭)
│   │                   insole-01..02 — 1000×1000 (원본 그대로)
│   ├── shop/           매장·시스템 카드 사진 7장 (1000×1000)
│   ├── media/          유튜브·블로그 카드용 정사각형 썸네일 4장 (1080×1080)
│   └── README.txt      이미지 교체 안내
├── robots.txt · sitemap.xml · naver20a5419d9679a5cca4caf7b7a32b4df9.html
├── wrangler.jsonc · .assetsignore
└── README.md
```

- 외부 폰트·CDN을 불러오지 않습니다(시스템 폰트 스택).
- 파비콘은 `R` 모노그램(SVG data URI)만 사용합니다. 발바닥/발 모양 로고·아이콘은 넣지 않았습니다.

---

## 2. 확정 정보 (2026-12-30)

| 항목 | 값 |
| --- | --- |
| 상호 | 레푸스 포항시청점 (비의료 발 관리 · 100% 예약제) |
| 대표자 | 이서하 (대표원장) |
| 사업자등록번호 | 147-52-00220 |
| 주소 | 경북 포항시 남구 대이로111번길 4-1, 1층 (대이동·대잠동, iM뱅크 구 대구은행 뒷골목) |
| 전화 | 010-2145-8119 (`tel:01021458119`) |
| 영업시간 | 매일 10:00 ~ 20:00 · 100% 예약제 · 1월 1일 신정 등 명절 별도 안내 · 방문 전 전화 확인 |
| 주차 | 이동4공원 공영주차장(풋살장 지하, 도보 약 3분) · 주차권 **관리 시간만큼 지원** |
| 네이버 예약 | https://m.booking.naver.com/booking/13/bizes/659264 |
| 네이버 플레이스 | https://m.place.naver.com/nailshop/1181772952 |
| 네이버 방문자 리뷰 | https://m.place.naver.com/nailshop/1181772952/review/visitor (536건) |
| 네이버 블로그 | https://blog.naver.com/refusspohang |
| 유튜브 「발그레한 리쌤」 | https://www.youtube.com/channel/UCMoN0Ltpffxny6Sg2Jbj-cw |
| 인스타그램 | https://www.instagram.com/refuss_pohang |
| 카카오톡 채널 | https://pf.kakao.com/_gGjxks (사진 상담) |

### 출장 방문 기준 (확정)

- **방문 가능 지역**: 포항 · 울진 · 경주 등 (그 외 지역 문의)
- **출장비**: 출장비 별도 없음
- **관리 범위**: 관리하기 어려운 발톱 스케일링을 도와드립니다.
- 대상: 외출·이동이 어려우신 분, 휠체어 이용 고객님 등 / 관리 내용: 휠체어에 앉아 계신 상태 그대로 발톱 손질·기본 위생 관리 진행
- 요양원·가정 방문 여부, 보호자 동반 여부는 **상담 시 안내**로 표기 (임의 확정하지 않음)

### 관리 프로그램 및 가격 (`#services`)

| # | 프로그램 | 가격 | 비고 |
| --- | --- | --- | --- |
| 01 | 내성발톱 관리 | 포도픽스 80,000원 / 스트립 90,000원 / 콤비패드 100,000원 / 3TO 최초 관리 160,000원 / **3TO 재관리 90,000원** | 전·후 사례 갤러리(ingrown 8장) |
| 02 | 발톱 스케일링 (발톱 1개 기준) | 엄지발톱 50,000~120,000원 / 작은 발톱 10,000~30,000원 | 홈케어 제품 별도 · 사례 갤러리(scaling 6장) |
| 03 | 발바닥 각질 관리 | 문제성 발 각질 관리 100,000원~ | 사례 갤러리(callus 6장) |
| 04 | 맞춤 인솔 | 기본형 250,000원 / 고급형 가죽 270,000원 | 제작 최대 2주 · 사례 갤러리(insole 2장) |
| 05 | 출장 방문 | 개별 상담 (출장비 별도 없음 · 포항·울진·경주 등) | 전화 상담 / 카카오톡 사진 상담 |

### 대표원장 이서하 (`#director`)

- 확인된 이력만 표기(자격증 번호·생년월일·개인 증명사진은 넣지 않음):
  미용사(네일·피부) 국가기술자격증(한국산업인력공단) · 생활스포츠지도사 2급(보디빌딩) 국가자격증(2024.12.06 취득) · 한국 푸스플레게 협회 회원(Korea Fusspflege Institution) · 2023 독일 본사 연수 교육 수료 · SUDA Trainingszertifikat · 발구조학(Foot Screen) 교육 이수 · 3TO Spange Course 이수 · REFUSS Master Class Certificate
- 프로필 사진 자리는 **타이포 모노그램(이서하 / 대표원장)** 에디토리얼 카드로 구성

---

## 3. 섹션 순서 (12단계 UX 동선)

1. **상단 헤더** — PC(>820px) 가로 내비: `관리·가격` / `원장 소개` / `어르신·출장` / `후기` / `유튜브·블로그` / `오시는 길` + `예약` 강조 버튼. 모바일(≤820px)은 `메뉴` 버튼 + 드로어(스크롤 가능).
2. **히어로 `#top`** — Eyebrow `포항시청점 · 독일식 발 관리` / Headline `발톱 하나로` · `달라지는 걸음.` / Subtitle `파고드는 발톱부터 두꺼워진 발톱까지, 발 상태를 세심하게 살피고 필요한 관리와 비용을 먼저 안내합니다.` / 신뢰 링크 `네이버 방문자 리뷰 536건 ↗` / CTA `네이버 예약하기` · `관리·가격 보기` / 우측 초광각 슬라이드쇼 4장(`hero-01..04.jpg`, `data-interval="3000"`, 3초 크로스페이드).
3. **요약 바** — 네이버 리뷰 536건 / 100% 예약제 / 이동4공원 공영주차장(도보 약 3분 · 주차권 관리 시간만큼 지원).
4. **관리 프로그램 및 가격 `#services`** — 01~04는 2열 카드, 05 출장 방문은 전체 폭 카드. 가격은 아코디언 없이 바로 표시. 하단에 비의료 안내 1줄.
5. **고객님의 발을 관리하는 사람들 `#director`** — 대표원장 이서하 프로필 카드(크림·화이트·버건디).
6. **매장 소개 `#about`** — 실제 매장 사진 7장(라이트박스) + `intro.mp4`(`poster="assets/intro-poster.jpg"`).
7. **첫 방문 `#first`** — 3단계 + 카카오톡 사진 상담 / 전화 상담 버튼.
8. **어르신·출장 방문 관리 `#senior`** — 버건디 배경 강조 섹션. 라벨 `포항시청점의 세심한 동행` / 제목 `부모님의 발톱 관리, 직접 해드리기 어려우셨나요?` / 출장 기준 3종(출장비 별도 없음 · 방문 가능 지역 · 관리 범위) + 4개 항목 카드 + CTA `부모님 발 관리 상담하기 ↗`(카카오톡) · `전화 상담 010-2145-8119`.
9. **고객 후기 `#reviews`** — 별점(★·5.0) 삭제. 각 카드 상단 `네이버 방문자 리뷰` 라벨 + 원문·닉네임·방문일·방문횟수만 표시.
10. **유튜브 · 블로그 `#media`** — PC 4열 1줄(유튜브 2 + 블로그 2) / 모바일 2열. 채널 라벨 + 1:1 썸네일 + 제목 2줄 제한. 재생 버튼은 오른쪽 아래(10px/10px, 40×40). 클릭 시 `#videoModal` 16:9 팝업에서 `youtube-nocookie.com/embed/{ID}?autoplay=1&rel=0` 재생, 닫기(×·배경·ESC) 시 iframe 을 비워 소리 정지. 하단 `유튜브 채널 보기 ↗` / `블로그 전체 보기 ↗`.
11. **자주 묻는 질문 `#faq`** — 첫 질문 `발톱 전체를 관리하면 비용은 얼마나 발생하나요?`(약 50만 원에 이를 수 있음) + 기존 6문항.
12. **오시는 길 `#visit`** — `네이버 예약하기 ↗` / `카카오톡 사진 상담 ↗` / `전화 상담 010-2145-8119` 버튼 분리, 주차·영업시간·상담 안내.
- **푸터** — 비의료 안내 1줄. (비의료 안내는 `#services` 하단 1줄 + 푸터 1줄 = 총 2곳만)

---

## 4. 꼭 지킨 안내 문구

- **비의료 안내**: "본 매장의 관리는 진단·처방이 아닌 비의료적 위생·미용 발 관리이며, 염증이나 감염 등 질환이 의심되는 경우 병·의원 진료를 우선 안내합니다." (`#services` 하단 1줄 + 푸터 1줄)
- **상담 버튼 분리**: 전화는 `전화 상담`(`tel:01021458119`), 사진 상담은 `카카오톡 사진 상담 ↗`(`https://pf.kakao.com/_gGjxks`).
- **주차**: "이동4공원 공영주차장(풋살장 지하, 도보 약 3분) 이용 · 주차권은 관리 시간만큼 지원해 드립니다."
- **관리사진 보러가기**: 01~04 카드 하단 빨간 버튼 → `#photo-modal` 사례 갤러리(좌우 화살표 · 카운터 · 썸네일 · 키보드 ←/→ · ×/배경/Esc 닫기). 모달 버튼: `네이버 예약` · `카카오톡 사진 상담 ↗` · `전화 상담 (010-2145-8119)` · `네이버 플레이스 사진 보기 ↗`.

---

## 5. 의료법 안전 표현 자체 점검

```bash
cd refuss-repo
grep -nE "치료|완치|시술|교정|박멸|살균|통증|제거" index.html styles.css script.js
# → 결과 0건
grep -nE "1055623|생년월일" index.html styles.css script.js   # → 0건
grep -nE "유리병|타월|스파" index.html styles.css script.js   # → 0건
grep -nE "★|5\.0" index.html styles.css script.js             # → 0건
```

---

## 6. 히어로 슬라이드쇼 (`#hero-slides`)

- 초광각(1800×750) 실제 매장 사진 4장이 3초마다 자동 크로스페이드(0.85s)로 바뀝니다. PC는 히어로 전체 배경 풀블리드 + 왼쪽 얇은 크림 베일, 모바일은 글자 아래 사진 영역(`min(104vw, 440px)`).
  1. `hero-01.jpg` 관리 진행 중 · 2. `hero-02.jpg` 관리실 복도 · 3. `hero-03.jpg` 케어 의자·집진기 · 4. `hero-04.jpg` MELAG 고온 멸균기
- 오른쪽 아래 점 4개로 직접 전환, 호버/포커스 시 일시정지, `prefers-reduced-motion`에서는 자동 전환 끔.

## 7. 관리 전·후 사례 갤러리 (v8 크롭 + 프레임 카드)

- 원본(블랙/골드·버건디 헤더 + BEFORE/AFTER 라벨 + 하단 배너 문구가 들어간 1000×1000 템플릿)에서 **실제 발톱 사진 영역만 남기도록 Python(PIL)으로 크롭**해 `ingrown-01..08`, `scaling-01..06`, `callus-01..06` 파일을 덮어썼습니다(내용 편집·AI 재생성 없음, 리사이즈/크롭만).
  - ingrown: y 255~745 (1000×491) · scaling: y 254~745 (1000×492) · callus: y 265~741 (1000×477)
  - 크롭 전 원본 백업: `/workspace/backups/cases-v7-original/`
- 모달에서는 크림·화이트·버건디 프레임 카드(`.case-frame` 흰 카드 + `.case-caption` 왼쪽 `BEFORE 관리 전` 크림 / 오른쪽 `AFTER 관리 후` 버건디)로 감싸 보여 줍니다. `FREMIUM/PREMIUM FOOT CARE` 헤더 텍스트는 크롭으로 0건입니다.
- `insole-01.jpg`, `insole-02.jpg`는 원본 그대로입니다.

## 8. 유튜브 · 블로그 섹션 (`#media`)

- PC(>820px) `grid-template-columns: repeat(4, minmax(0, 1fr))` 1줄 4열 / 모바일(≤820px) `repeat(2, minmax(0, 1fr))` 2열 2줄.
- 카드: 채널 라벨(`YouTube` / `Naver Blog` — 작은 점 포함) → 1:1 썸네일 → 제목(최대 2줄 `-webkit-line-clamp: 2`) → 링크.
- 재생 버튼: `.media-play { right: 10px; bottom: 10px; width: 40px; height: 40px; }`.
- 영상 클릭 → `#videoModal`(16:9, `youtube-nocookie.com/embed/{ID}?autoplay=1&rel=0`) / 닫기 시 iframe 비움.
- 썸네일 `alt`(교체 완료):
  - yt-01 `맨발 걷기 후 발톱 밑 모래 관리 안내 유튜브 썸네일`
  - yt-02 `15년간 파고든 내성발톱 관리 이야기 유튜브 썸네일`
  - blog-01 `젖은 신발과 발톱 관리 안내 네이버 블로그 썸네일`
  - blog-02 `요양원 어르신 두꺼운 발톱 관리 안내 네이버 블로그 썸네일`
- 유튜브 영상 ID: `nEIWhgkfZQw`, `pR4a5sIGcVU` / 블로그 글: `224526709386`, `224507559056`

## 9. 디자인 토큰

- 크림 `#FBF5EE` / `#F9F2EA` · 카드 `#F7F1EB` · 구분선 `#E8DFD6` · 포인트 레드 `#C62038`(hover `#9E172C`, deep `#B81D34`) · 본문 차콜 `#1A1918` · 서브 `#5C5650`
- 섹션 배경 리듬: services(흰색) → director(크림) → about(흰색) → first(크림 딥) → senior(버건디 그라데이션) → reviews(흰색) → media(흰색) → faq(크림) → visit(흰색) → footer(크림)

## 10. 검증 스크립트 · 스크린샷

- `verify_v8.py` → `browser/concept-v8/verify_v8.json`
- 스크린샷 `browser/concept-v8/`:
  `pc_1440_top.png`, `pc_1440_services.png`, `pc_1440_director.png`, `pc_1440_senior.png`, `pc_1440_director_senior.png`,
  `pc_1440_about.png`, `pc_1440_first.png`, `pc_1440_reviews.png`, `pc_1440_media.png`, `pc_1440_video_modal.png`,
  `pc_1440_case_modal_scaling.png`, `pc_1440_case_modal_ingrown.png`, `pc_1440_faq.png`, `pc_1440_visit.png`, `pc_1440_footer.png`,
  `mobile_390_top.png`, `mobile_390_services.png`, `mobile_390_director.png`, `mobile_390_senior.png`, `mobile_390_media.png`, `mobile_390_reviews.png`, `mobile_390_menu.png`, `mobile_390_video_modal.png`, `mobile_390_case_modal_scaling.png`
- PC·모바일 모두 가로 오버플로 0건.
