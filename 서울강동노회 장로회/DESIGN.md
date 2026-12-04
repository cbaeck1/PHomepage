# Design System: 서울강동노회 장로회

**Skill:** Taste Skill (`stitch-design-taste` + `design-taste-frontend`)  
**Source of Truth:** [`tokens.json`](tokens.json) · [`tokens.css`](tokens.css) · [`README.md`](README.md) · [`components/bundle.css`](components/bundle.css)

---

## Configuration — Taste Style Dials

중장년·노년층 회원 200여 명이 공지·일정·앨범·투표·자료실·애경사를 일상적으로 이용하는 커뮤니티 웹 앱의 특성에 맞추어 Taste Skill 다이얼을 다음과 같이 보정합니다.

| Dial | Level | Applied Behavior |
| --- | --- | --- |
| **Creativity** | `4` | 장식적 실험 대신 스트리밍 앱의 검증된 다크 워크벤치 구조와 장로회 인장 팔레트를 절제하여 결합 |
| **Density** | `5` | 앱형 구조로 정보는 체계적으로 모으되, 최소 `48px` 터치 영역(`--tap-min`)과 `40px` 섹션 간격(`--space-10`)으로 시인성 확보 |
| **Variance** | `3` | 고정 사이드바(데스크톱) + 6칸 하단 바(모바일) 및 일관된 알약·목록 문법으로 어느 화면에서도 길 잃음 방지 |
| **Motion Intent** | `3` | 절제된 기능성 마이크로 인터랙션(`0.15s` 배경·그림자 전환, `0.1s` 누름 피드백)만 허용. 스크롤 애니메이션·장식 루프 배제 |

---

## 1. Visual Theme & Atmosphere

**“내용이 주인공인 고대비 다크 워크벤치 위에 장로회 인장의 품격을 더한 실용적 커뮤니티 인터페이스.”**

- **분위기 (Mood):** 불필요한 배경 장식, 그라데이션, 네온 광채를 모두 거둬내고, 행사 사진·공문·투표·일정 같은 실제 콘텐츠가 화면의 전면에 서도록 화면 바탕은 뒤로 물러납니다.
- **표면 깊이 (Surface Hierarchy):** 순수 검정(`#000000`)을 피하고 `#121212`에서 `#2a2a2a`로 이어지는 3~4단계 무채색 명암과 깊은 그림자로만 계층을 구분합니다. 밝은 화면을 선호하는 회원을 위해 동일한 토큰 이름의 **Light Theme(`[data-theme="light"]`)**를 대안으로 제공합니다.
- **색채 절제 (Color Discipline):** 화면 전체의 90~95%를 무채색 바탕과 글자로 유지하고, 색상은 서울강동노회 장로회 원형 인장(하늘색 원, 초록 한반도, 금빛 성경, 붉은 십자가)에서 추출한 기능적 의미 색으로만 사용합니다.
- **시니어 가독성 (Senior-First Clarity):** 앱처럼 정돈된 정보 밀도를 유지하면서도 글자를 줄여 밀도를 만들지 않습니다. 본문 `17px`, 최소 글자 `14px`, 모든 조작 요소 `48px` 이상을 강제합니다.

---

## 2. Color Palette & Roles

기본 테마는 **Dark Theme**이며, `[data-theme="light"]` 선택 시 동일한 토큰명으로 자동 전환됩니다. 모든 글자색은 배경 대비 **WCAG 4.5:1 이상**(24px 이상 큰 제목은 3:1 이상)을 충족하도록 보정되었습니다.

### 2-1. Surfaces & Neutrals (배경 및 계층)

| Descriptive Name | Token | Dark Hex | Light Hex | Functional Role |
| --- | --- | --- | --- | --- |
| **Deep Charcoal Canvas** | `--surface-100` | `#121212` | `#ffffff` | 레벨 0 페이지 전체 바탕. 순수 검정(`#000000`) 사용 금지 |
| **Elevated Slate Surface** | `--surface-200` | `#181818` | `#f6f6f6` | 레벨 1 카드, 왼쪽 고정 사이드 메뉴, 목록 묶음 패널 |
| **Interactive Control Surface** | `--surface-300` | `#1f1f1f` | `#eeeeee` | 보조 알약 버튼, 검색창, 입력창, 고정 중요 공지 행, 정보 표 상자 |
| **Active Hover Surface** | `--surface-400` | `#2a2a2a` | `#e4e4e4` | 카드·목록 행 hover 상태, 선택된 사이드 메뉴 배경, 중립 배지(`neutral`) |
| **Subtle Hairline** | `--line` | `#3a3a3a` | `#dedede` | 긴 목록과 표의 행 구분선 전용 (카드 외곽 테두리 사용 금지) |
| **Crisp Control Border** | `--line-strong` | `#7c7c7c` | `#767676` | 테두리형 알약 버튼(`outline`) 및 입력창 안쪽 그림자 테두리(`--shadow-inset`) |

### 2-2. Typography Ink (글자 색)

| Descriptive Name | Token | Dark Hex | Light Hex | Functional Role |
| --- | --- | --- | --- | --- |
| **Primary Crisp Ink** | `--ink` | `#ffffff` | `#121212` | 본문, 제목, 활성 메뉴 글자, 모든 `*-tint` 배지 내부 글자 |
| **Muted Pewter Ink** | `--ink-muted` | `#b3b3b3` | `#5e5e5e` | 날짜, 작성자, 조회수, 파일 크기, 비활성 메타 정보 |

### 2-3. Brand & Semantic Accents (장로회 인장 기반 기능 색)

> **단일 액센트 원칙:** 화면을 이끄는 기능성 대표색은 **`--brand`(하늘색)** 하나입니다. 나머지 상태 색(`success`, `warning`, `danger`)은 의미 전달과 텍스트 라벨이 동반된 상태 표시에서만 제한적으로 씁니다.

| Descriptive Name | Token | Dark Hex | Light Hex | Functional Role |
| --- | --- | --- | --- | --- |
| **Presbytery Sky Brand** | `--brand` | `#3aa8ec` | `#0a6fae` | 유일한 주요(Primary) 버튼, 활성 메뉴 아이콘, 링크, 투표 결과 막대, 선택된 투표 행 테두리, 오늘 날짜 원, 포커스 링 |
| **On-Brand Contrast Ink** | `--on-brand` | `#000000` | `#ffffff` | `--brand` 채움 바탕 위의 글자와 아이콘 전용 |
| **Sky Tint Wash** | `--brand-tint` | `#10273a` | `#e3f1fb` | 선택된 투표 선택지, 홈 표어·개회 일시·다음 모임 상자, `예정`·`받은공문` 배지 바탕 |
| **Peninsula Emerald Success** | `--success` | `#3dbb6c` | `#06783a` | 진행 중 상태 강조, 투표 완료(`내 선택`), 복사 완료 안내, 미투표 배지 |
| **Emerald Tint Wash** | `--success-tint` | `#13301f` | `#e2f3e8` | `진행 중`·`발송공문`·`나눔` 배지 바탕 |
| **Scripture Gold Warning** | `--warning` | `#f9b84b` | `#8f5a00` | 중요 공지, 마감 임박 강조 |
| **Gold Tint Wash** | `--warning-tint` | `#33260f` | `#fff2db` | `중요`·`회의록` 배지, `AdminBar` 임원 모드 띠, `ShareButton` 애경사 유의 안내 바탕 |
| **Crimson Cross Danger** | `--danger` | `#f2736a` | `#c4281c` | 오류 문구, 입력 누락 경고, `삭제`/`지우기` 위험 버튼, `새 자료`/`새 글` 텍스트 라벨, 마감 상태 |
| **Crimson Tint Wash** | `--danger-tint` | `#3a1d1b` | `#fdeceb` | `마감` 배지 및 오류 안내 상자 바탕 (제목만 `--danger`, 본문은 `--ink`) |

### 2-4. Raw Seal Colors (`logo-*` — 색면 전용, 글자색 사용 금지)

인장의 원색은 대비율이 4.5:1 미만이므로 **글자색이나 상태 텍스트로 절대 쓰지 않습니다.** 표지, 인쇄물, `AdminBar` 표시 점(10px), 산하 단체 식별 점(10px) 및 소개 카드 상단 6px 띠에만 사용합니다.

- **Seal Blue** (`--logo-blue`): `#00a3ff` (중창단 식별 색)
- **Seal Green** (`--logo-green`): `#079040` (산악회 식별 색)
- **Seal Red** (`--logo-red`): `#d52b1e` (표지 작은 색면, 추후 산하 단체 3순위)
- **Seal Gold** (`--logo-gold`): `#f9b84b` (`AdminBar` 표시 점, 추후 산하 단체 4순위)

### 2-5. Banned Colors
- 순수 검정(`#000000`) 페이지 배경 금지 (다크 모드 `--on-brand` 제외)
- 보라/네온 퍼플·핑크 AI 그라데이션 및 네온 발광(Glow) 금지
- 채도 80% 이상의 임의의 원색 추가 금지 (로고 4색 외 새 색 추가 금지)
- 한 화면에서 `--brand` 배경으로 칠한 버튼을 2개 이상 배치 금지

---

## 3. Typography Rules

한국어 가독성과 고령층 시인성을 최우선으로 하여 **`Noto Sans KR`** 단일 서체 체계를 사용하며, **굵기 `700`(Bold)과 `400`(Regular) 단 두 가지**로만 위계를 구성합니다.

- **Font Stack (`--font-sans`):** `"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "Helvetica Neue", Helvetica, Arial, sans-serif`

### Type Scale (`tokens.json` 기준)

| Style | CSS Class / Var | Size / Line Height | Weight | Letter Spacing | Usage |
| --- | --- | --- | --- | --- | --- |
| **Display** | `.display` / `--text-display` | `32px / 40px` | `700` | `-0.5px` | 화면당 하나. 홈 대표 인사, 각 화면 최상단 제목 |
| **Title** | `.title` / `--text-title` | `24px / 32px` | `700` | `0` | 글 상세 제목, 게시판·앨범 상세 머리말 |
| **Heading** | `.heading` / `--text-heading` | `20px / 28px` | `700` | `0` | 카드·섹션 제목, 사이드바 기관명 |
| **Body Strong** | `.body-strong` / `--text-body-strong` | `17px / 26px` | `700` | `0` | 목록 행 제목, 강조 문장, 카드 제목 |
| **Body** | `.body` / `--text-body` | `17px / 26px` | `400` | `0` | 본문 기본(최대 읽기 폭 `680px~720px`, `word-break: keep-all`). **17px 미만 축소 금지** |
| **Label** | `.label` / `--text-label` | `16px / 20px` | `700` | `0.5px` | 알약 버튼, 탭, 메뉴 항목 |
| **Body Small** | `.body-sm` / `--text-body-sm` | `15px / 22px` | `400` | `0` | 목록 보조 줄(날짜·작성자·조회수), 첨부파일명·크기 |
| **Caption** | `.caption` / `--text-caption` | `14px / 20px` | `700` | `0` | 배지, 날짜 숫자, 건수. **시스템 최소 글자 크기(14px 미만 금지)** |

### Editorial & Micro-Copy Rules (글쓰기 규칙)
- **문체:** 정중한 존댓말 평서문(`"~합니다"`, `"~해 주십시오"`). **느낌표(`!`)와 AI 상투어("혁신", "원활한", "최적화된") 금지.**
- **날짜·시간:** `2026.12.04(금)`, `오후 2시`, 기간은 `12.04(금) ~ 12.06(주일)`. 일요일은 `주일`로 표기.
- **호칭·직분:** `홍길동 목사`, `김철수 장로` 순서 고정.
- **공문 제목:** 문서번호를 맨 앞에 배치 (`제2026-041호 제118회 정기노회 소집 통지`).
- **버튼 라벨:** 짧은 동사만 사용(`사진 올리기`, `내려받기`, `공유하기`, `고치기`). 지우기 확인은 `지웁니다` / `그만두기`. `"확인"` 같은 모호한 라벨 금지.
- **Banned Fonts:** `Inter`, `Times New Roman`, `Georgia`, `Garamond` 및 시스템 기본 명조/장식 서체 사용 금지.

---

## 4. Component Stylings

모든 인터랙티브 컴포넌트는 `components/bundle.css`의 `.pb-*` 규격을 따릅니다.

### 4-1. Buttons (`.pb-btn`)
- **공통 규격:** `border-radius: 9999px` (`--radius-pill`), 최소 높이 `48px` (`--tap-min`, `size="lg"`는 `56px`), 안쪽 여백 `8px 24px` (`lg`는 `8px 40px`), 글자 `16px/20px 700` (`letter-spacing: 0.5px`).
- **Variants:**
  - `primary`: `--brand` 바탕 + `--on-brand` 글자. **한 화면에 단 하나만 배치** (예: `사진 올리기`, `투표하기`, `올리기`, `지도 앱에서 길 찾기`).
  - `secondary`: `--surface-300` 바탕 + `--ink` 글자 (`내려받기`, `목록으로`, `공유하기`, `다시 고르기`).
  - `outline`: 투명 바탕 + `inset 0 0 0 1px var(--line-strong)` 테두리 + `--ink` 글자 (`일정 추가`, `새 공지 쓰기`, `고치기`, `임원 모드 끝내기`).
  - `danger`: 투명 바탕 + `inset 0 0 0 1px var(--danger)` + `--danger` 글자 (`삭제`, `지우기`).
  - `circle`: `--surface-300` 바탕, `48px` 이상 원형(`50%`, 크게 보기 넘기기는 `64px`). **반드시 옆이나 아래에 글자 라벨(`이전`, `다음`, `닫기`) 동반.**
- **아이콘:** `24px` 선 굵기 `2px` 단순 선형 아이콘. **아이콘만 있는 버튼 금지.**
- **비활성(`disabled`):** `opacity: 0.45`, 왜 누를 수 없는지 버튼 옆/위에 한 줄 안내 제공.

### 4-2. Badges (`.pb-badge`)
- **규격:** `border-radius: 4px` (`--radius-sm`), 최소 높이 `24px`, 패딩 `2px 8px`, `14px/20px 700` (`caption`), 글자색은 항상 **`--ink`** 고정.
- **Semantic Tones:** `brand` (`--brand-tint`: 예정·받은공문), `success` (`--success-tint`: 진행 중·발송공문·나눔), `warning` (`--warning-tint`: 중요·회의록·마감 임박), `danger` (`--danger-tint`: 마감·오류), `neutral` (`--surface-400`: 양식·회의·애사·기도 요청).
- **제약:** 한 줄에 배지 최대 2개. 색만으로 뜻을 전달하지 않고 반드시 글자 라벨 포함.

### 4-3. Cards & Containers (`.pb-card`)
- **모양:** `border-radius: 8px` (`--radius-md`, 큰 패널·하단 시트는 `16px` `--radius-lg`), `padding: 12px` (`--space-3`) 또는 `24px` (`--space-6`).
- **테두리 금지:** 회색 외곽선(`border`)을 절대 두르지 않습니다. 배경 명암(`--surface-200`)과 호버 시 `--surface-400` + `--shadow-card` (`0px 8px 8px rgba(0,0,0,0.3)` / light: `0px 4px 12px rgba(0,0,0,0.12)`)로 분리합니다.
- **상호작용:** `href`나 `onClick`이 있으면 카드 전체가 하나의 클릭 대상이 되며, 눌리는 카드 내부에 별도의 버튼이나 링크를 중첩하지 않습니다.

### 4-4. Inputs & Forms (`.pb-vote__input` 및 검색·쓰기 폼)
- **모양:** `min-height: 48px`, `border-radius: 9999px` (`--radius-pill`, 여러 줄 본문 상자는 `radius-md`), `--surface-300` 바탕, 외곽 border 대신 **`--shadow-inset`** (`0px 1px 0px #121212, inset 0px 0px 0px 1px #7c7c7c`) 사용.
- **구조:** 라벨을 입력칸 위에 배치(플로팅 라벨 금지), 안내문·오류 문구는 입력칸 아래에 배치.
- **오류 상태:** 제출 시 검증하며 누락 시 `inset 0 0 0 2px var(--danger)` + `aria-invalid="true"` + 아래 `--danger` 굵은 글자 오류 안내.

### 4-5. Domain Patterns (전용 패턴 컴포넌트)
- **`VoteCard` (`.pb-vote`):** `고르기(48px 알약 행, 선택 시 --brand-tint + 2px --brand 테두리) → 이름 적기(실명 입력칸) → 한 번 더 확인 → 제출 → 결과 막대(--brand, 내 선택은 --success) → 선택지 클릭 시 가나다순 투표자 알약 목록 펼침(12명 초과 시 이름 찾기 제공)`.
- **`ShareButton` (`.pb-share`):** 데스크톱 최대 `440px` 중앙 대화상자 / 모바일 `600px` 이하 하단 시트(`--surface-200` + `--shadow-dialog`, `rgba(0,0,0,0.6)` 스크림). `카카오톡으로 보내기` · `문자로 보내기` · `링크 복사` 제공(56px 알약 행 + 40px 원 아이콘). 공유 URL에서 `admin`·`code` 파라미터 자동 제거.
- **`AdminBar` (`.pb-admin`):** 임원 화면 본문 최상단에 배치되는 `--warning-tint` 띠. 좌측 `10px` `--logo-gold` 점, `임원 모드 · 이름 (직책)` 안내, 우측 `임원 모드 끝내기`(`outline`) 버튼 배치.
- **Loaders / Empty / Error States:**
  - *로딩:* 레이아웃 크기에 맞춘 스켈레톤 플레이스홀더 사용(원형 회전 스피너 지양).
  - *빈 상태:* 단순 `"데이터 없음"` 대신 맥락 안내 문장과 복구 동작 제시 (예: `"‘○○’이(가) 들어간 공지가 없습니다."` + `전체` 보기 권유).

---

## 5. Layout & Navigation Principles

### 5-1. App Shell & Grid
- **데스크톱 (`> 768px`):** 좌측 고정 사이드 메뉴(`--sidebar-width: 280px`, `--surface-200`) + 우측 본문 영역(`--content-max: 1080px`, 여백 여유롭게).
  - 사이드바 상단: `40px` 원형 인장 로고(원형 크롭, 변형·그림자 금지) + `서울강동노회 / 장로회` (`.heading`).
  - 주 메뉴 8개 (`홈`, `공지사항`, `일정`, `앨범`, `투표`, `자료실`, `애경사`, `회원`) + `더 보기` 3개 (`장로회 소개`, `자유게시판`, `산하 단체`). 투표 옆에 진행 중인 투표 수 `success` 배지(`n 남음`) 표시.
  - 사이드바 하단: 로그인 없는 공개 구조 안내 (`"누구나 볼 수 있습니다 / 글은 임원이 올리고, 사진은 누구나 올립니다."`).
- **모바일 (`<= 768px`, `390px` 기준):**
  - 상단 고정 머리말(`32px` 로고 + `서울강동노회 장로회` + `메뉴` 버튼 — 전체 11개 메뉴를 여는 시트).
  - 하단 고정 6칸 내비게이션 바(`홈·공지·일정·앨범·투표·자료`, 각 칸 높이 `60px`, 아이콘 `24px` + `14px` 굵은 라벨).
  - 좌우 여백 `16px` (`--space-4`), 섹션 간격 `40px` (`--space-10`).
- **상세 분할 뷰 (Master-Detail):** 공지·일정(`380px` sticky), 투표(`520px` sticky), 자료실(`440px` sticky), 애경사(`500px` sticky), 회원(`420px` sticky)은 데스크톱에서 좌측 목록 + 우측 고정 상세 패널로 구성하고, 모바일에서는 목록 → 상세 화면 전환 + 상단 뒤로 버튼을 둡니다.

### 5-2. Spacing & Radius Scale
- **8px 기본 그리드:** `space-1(4px)` · `space-2(8px)` · `space-3(12px)` · `space-4(16px)` · `space-6(24px)` · `space-10(40px)`.
- **모서리 위계:** `radius-xs(2px)` 파일 형식(HWP·PDF) → `radius-sm(4px)` 배지·체크박스 → `radius-md(8px)` 카드·사진·대화상자 → `radius-lg(16px)` 큰 패널·하단 시트 → `radius-pill(9999px)` 모든 버튼·입력창·탭·칩 → `radius-circle(50%)` 원형 버튼·프로필·오늘 날짜.

### 5-3. Elevation Depth Model
| Level | Surface & Shadow | Usage |
| --- | --- | --- |
| **0 (Base)** | `--surface-100` | 페이지 바탕 |
| **1 (Card)** | `--surface-200` | 기본 카드, 사이드 메뉴, 목록 묶음 |
| **2 (Hover / Pop)** | `--surface-400` + `--shadow-card` | 호버된 카드·행, 드롭다운 |
| **3 (Modal / Sheet)** | `--surface-200` + `--shadow-dialog` | 대화상자, 모바일 하단 시트, 사진 크게 보기 |
| **Inset (Input)** | `--surface-300` + `--shadow-inset` | 입력창, 검색창 |

### 5-4. Role-Based Visibility (회원 화면 vs 임원 화면)
- **회원 화면(기본):** 로그인 없이 누구나 열람·공유·내려받기·투표(실명 기입)·앨범 사진 올리기 가능. 글쓰기/수정/삭제/댓글/공감 UI 노출 금지. 회원 연락처(전화·주소·이메일)는 공개하지 않고 `"총무를 통해 연락해 주십시오."`로 안내.
- **임원 화면(Admin):** `AdminBar` + 머리말 우측 `새 … 쓰기`/`… 올리기` (`outline` 버튼) + 상세 하단 `임원 메뉴`(`고치기` `outline`, `지우기` `danger`). 목록 행 안에는 임원 버튼을 넣지 않으며, 임원 버튼은 `--brand`로 칠하지 않습니다. 삭제 시 반드시 재확인(`지웁니다` / `그만두기`) 절차를 거칩니다.

---

## 6. Responsive & Accessibility Rules

- **최소 터치 영역:** 모든 버튼, 목록 행(`72px~80px`), 투표 선택지, 칩, 탭은 최소 높이 **`48px` (`--tap-min`)** 이상 유지.
- **모바일 붕괴 규칙 (`< 768px`):** 다열 격자(예: 앨범 4열 → 2열, 사진 6열 → 3열, 자주 찾는 메뉴 2×2, 임원·부서 3열 → 1열)는 모바일에서 1~2열로 안전하게 접히며, 하단 CTA 버튼과 상세 내 버튼은 `width: 100%`(`--full`)로 확장합니다.
- **가로 스크롤 절대 금지:** `390px` 모바일 및 브라우저 **200% 확대** 환경에서도 가로 스크롤이 발생하지 않아야 합니다(분류 칩 줄은 가로 스크롤 컨테이너 내부에서만 슬라이드).
- **이중 부호화 (Dual Encoding):** 상태(`중요`, `진행 중`, `마감`, `예정`, `오늘`)는 절대 색만으로 구분하지 않고 항상 글자 라벨과 함께 표기합니다.
- **키보드 및 포커스:** 모든 인터랙티브 요소는 `:focus-visible`에서 **`outline: 2px solid var(--brand); outline-offset: 2px;`** 를 지연 없이 즉시 표시합니다. 대화상자는 `Esc`·바깥 클릭 닫기 및 포커스 트랩·복귀를 지원합니다.

---

## 7. Motion & Interaction

시니어 사용자의 인지 부하를 줄이고 즉각적인 촉각 피드백을 주기 위해 GPU 친화적 속성(`transform`, `background-color`, `box-shadow`)만 짧고 간결하게 움직입니다.

- **버튼 인터랙션:**
  - `transition: background-color 0.15s, box-shadow 0.15s, transform 0.1s`
  - Primary 호버: `transform: scale(1.04)` / Secondary 호버: `--surface-400` / Outline 호버: 테두리 `--ink` 강화 / Danger 호버: `--danger-tint` 바탕.
  - Active(누름): `:active:not(:disabled) { transform: scale(0.98); }` 로 물리적 눌림감 전달.
- **카드·행 인터랙션:**
  - `transition: background-color 0.15s, box-shadow 0.15s`
  - 호버 시 `--surface-400` + `--shadow-card` (과도한 확대·기울기·빛 반사 금지).
- **아코디언/펼침 화살표:** `.pb-vote__chev` 회전(`transform 0.15s`, 열릴 때 `rotate(180deg)`).
- **금지된 모션:** 스크롤 연동 카드 등장 애니메이션(Fade-up/Stagger), 패럴랙스, 스무스 스크롤 라이브러리, 자동 회전 캐러셀, 무한 깜빡임(Pulse) 점, 포커스 링 애니메이션 금지.

---

## 8. Anti-Patterns (Banned — 절대 하지 말 것)

Taste Skill의 AI 템플릿 배제 규칙과 서울강동노회 장로회 디자인 시스템의 금지 사항을 통합한 절대 규칙입니다.

1. **순수 검정(`#000000`) 페이지 바탕 금지** — 다크 테마 기본 바탕은 `#121212`(`--surface-100`).
2. **AI 보라색/네온 그라데이션·발광 그림자 금지** — 대표색은 인장 하늘색 `--brand` 하나뿐이며, `box-shadow`는 무채색 깊이 그림자만 사용.
3. **`Inter` 및 기본 명조(`Times New Roman`, `Georgia`) 폰트 금지** — `Noto Sans KR` 단일 패밀리(`700` / `400`)만 사용.
4. **이모지(Emoji) 및 장식용 아이콘 남용 금지** — UI 내 이모지 사용 금지, 아이콘은 `24px` 2px 선형 아이콘과 글자 라벨을 함께 사용.
5. **카드에 회색 테두리(`border`) 두르기 금지** — 카드와 패널은 명암(`surface-200`)과 그림자로만 구분(`line`은 목록·표 구분선 전용).
6. **네모난 버튼·아이콘만 있는 버튼 금지** — 모든 버튼은 `radius-pill`(`9999px`) 또는 `radius-circle`(`50%` + 라벨)이며 높이 `48px` 이상.
7. **한 화면에 채운 `--brand` 버튼 2개 이상 배치 금지** — 주요(Primary) 버튼은 화면당 단 하나만 허용. 임원 버튼은 `--brand` 금지.
8. **`logo-*` 원색(`#00a3ff`, `#079040`, `#d52b1e`, `#f9b84b`)을 글자색으로 쓰기 금지** — 4.5:1 대비 미달. 글자에는 반드시 `--brand`, `--success`, `--danger`, `--warning` 토큰 사용.
9. **본문 `17px` 미만, 어떤 글자든 `14px` 미만 축소 금지** — 중장년·노년층 가독성 훼손 방지.
10. **일반 AI 3열 균등 피처 카드·중앙 정렬 히어로 클리셰 금지** — 앱의 기능별 실사용 화면 패턴(마스터-디테일, 2열/4열 앨범, 목록 우선 일정) 준수.
11. **확인 없는 삭제 및 비공개 연락처 노출 금지** — 삭제 전 재확인 모달 필수, 회원 화면 명부에 전화번호·주소·이메일·계좌번호 노출 절대 금지.
12. **가짜 숫자·영문 더미 이름(`John Doe`, `Acme`, `99.99%`) 및 UI 군더더기 문구(`"아래로 스크롤하세요"`) 금지** — 실제 노회 문맥과 한국어 사실 데이터만 사용.
