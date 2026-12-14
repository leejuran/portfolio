# 주란 | 25년 교육자, 시니어 배움으로

> 25년 넘게 중·고등학생의 영어 입시를 지도해 온 교육자가 **시니어 인지케어 강사**와 **시니어 AI 활용 교육 강사**로 새 길을 준비하며 만든 자기소개 웹사이트입니다.

- **사이트 주소:** https://leejuran.github.io/portfolio/
- **만든 사람:** 주란 (이노베이션아카데미 코디세이 AI 네이티브 과정 수료)
- **사용 기술:** 순수 HTML · CSS · JavaScript (라이브러리·프레임워크 없음)

![컴퓨터 화면](screenshots/desktop.png)

## 화면 미리보기

| 휴대폰 화면 | 휴대폰 메뉴 | 어두운 화면(다크모드) |
| --- | --- | --- |
| ![휴대폰 화면](screenshots/mobile.png) | ![휴대폰 메뉴](screenshots/mobile-menu.png) | ![다크모드](screenshots/dark.png) |

| GitHub 저장소 카드 | 문의 폼 입력값 검사 |
| --- | --- |
| ![저장소 카드](screenshots/projects.png) | ![폼 검사](screenshots/form-validation.png) |

## 페이지 구성

| 섹션 | 메뉴 이름 | 내용 |
| --- | --- | --- |
| Hero | (첫 화면) | 한 줄 소개, 역할이 바뀌는 타이핑 효과, 바로가기 버튼 |
| About | 소개 | 25년 교육 경력, 진학 성과, 자격·수료 |
| Skills | 강의 분야 | 시니어 인지케어 · 시니어 AI 활용 · 생활·여행 영어 · 웹 만들기 |
| Projects | 만든 것 | 대표 작업 + GitHub API로 불러온 저장소 카드 |
| Contact | 문의 | 이름·이메일·문의 내용 입력 폼 (입력값 검사) |
| Footer | - | 저작권, GitHub 링크 |

## 주요 기능

1. **반응형 레이아웃**: 컴퓨터·태블릿·휴대폰 화면 너비에 맞춰 배치가 바뀝니다. (기준 768px)
2. **다크모드**: 🌙/☀️ 버튼으로 전환하고, 선택은 `localStorage`에 저장되어 다시 방문해도 유지됩니다. 처음 방문하면 기기의 밝기 설정(`prefers-color-scheme`)을 따릅니다.
3. **햄버거 메뉴**: 768px 이하에서 메뉴가 ☰ 버튼 안으로 들어갑니다. 메뉴 항목을 누르거나 Esc 키를 누르면 닫힙니다.
4. **스크롤 기능**
   - 60px 이상 내리면 머리글에 그림자가 생깁니다.
   - 300px 이상 내리면 '맨 위로' 버튼이 나타납니다.
   - `IntersectionObserver`(threshold 0.2)로 섹션이 20% 보일 때 서서히 나타납니다.
   - 지금 보고 있는 섹션의 메뉴에 밑줄이 표시됩니다.
5. **타이핑 효과**: 첫 화면에서 "시니어 인지케어 강사 → 시니어 AI 활용 교육 강사 → 25년 영어 입시지도 교육자"가 번갈아 써집니다.
6. **문의 폼 입력값 검사**: 빈칸, 이름 2자 미만, 이메일 형식, 문의 내용 10자 미만을 검사해 칸 아래에 빨간 글씨로 알려 줍니다. (정적 사이트라 실제 메일 발송은 하지 않고 접수 문구만 보여 줍니다.)
7. **GitHub API 저장소 카드**: `https://api.github.com/users/leejuran/repos`에서 저장소를 불러옵니다.
   - **불러오는 중**: 회색 카드가 반짝이는 자리표시(스켈레톤)
   - **에러**: 인터넷 끊김 / 요청 한도 초과(403·429)를 구분해 안내하고 '다시 불러오기' 버튼 제공
   - **빈 상태**: 공개 저장소가 없을 때 안내 문구
   - 영어 저장소 이름에 한글 제목·설명을 덧씌우고, 과정 중 연습용 저장소와 fork는 숨깁니다. (팀 프로젝트 fork인 `codyssey_final`만 예외로 표시)

## 기준값

| 항목 | 값 | 위치 |
| --- | --- | --- |
| 머리글 그림자 표시 | 스크롤 60px | `js/main.js` `HEADER_SCROLL_Y` |
| '맨 위로' 버튼 표시 | 스크롤 300px | `js/main.js` `SCROLL_TOP_Y` |
| 섹션 나타나기 | threshold 0.2 | `js/main.js` `REVEAL_THRESHOLD` |
| 모바일 전환 | 768px | `css/style.css` 미디어쿼리, `js/main.js` `MOBILE_BREAKPOINT` |
| 다크모드 저장 키 | `portfolio-theme` | `js/main.js` `THEME_KEY` |

## 시니어 친화 · 접근성 설계

이 사이트를 볼 분들 중에는 어르신과 시니어 교육 기관 담당자도 있다고 생각하고 만들었습니다.

- 본문 글씨 **18px 이상**, 가장 작은 글씨도 16px
- 버튼·메뉴 등 누르는 곳은 **높이 48px 이상** (모바일 메뉴 항목은 56px)
- 메뉴 이름을 영어 대신 **한글**(소개 · 강의 분야 · 만든 것 · 문의)로
- 한글 단어가 줄 끝에서 잘리지 않도록 `word-break: keep-all`
- '본문 바로가기' 링크, 키보드 초점 테두리, `aria-label`·`aria-expanded`·`aria-live` 사용
- 기기에서 '움직임 줄이기'를 켠 경우(`prefers-reduced-motion`) 애니메이션과 타이핑 효과를 끔

## 코드 작성 규칙

과제 조건에 맞춰 아래 규칙을 지켰습니다.

- `var` 대신 `const` / `let`만 사용
- HTML의 `onclick` 같은 인라인 이벤트 대신 `addEventListener` 사용
- 인라인 `style` 속성과 JS의 `element.style` 대신, CSS 클래스(`is-open`, `is-visible`, `is-scrolled` 등)를 붙였다 떼는 방식 사용
- 색은 CSS 변수(`--color-...`)로 관리하고, 다크모드는 `[data-theme="dark"]`에서 변수 값만 바꿈
- 저장소 카드는 `innerHTML` 대신 `createElement`·`textContent`로 만들어 외부 데이터가 HTML로 해석되지 않게 함

## 폴더 구조

```
portfolio/
├── index.html        # 페이지 내용과 구조
├── css/
│   └── style.css     # 디자인, 반응형, 다크모드
├── js/
│   └── main.js       # 다크모드, 메뉴, 스크롤, 타이핑, 폼 검사, GitHub API
├── screenshots/      # README용 화면 캡처
└── README.md
```

## 직접 실행해 보기

1. 이 저장소를 내려받습니다. (초록색 **Code → Download ZIP**)
2. 압축을 풀고 `index.html`을 브라우저로 엽니다.
3. 별도 설치나 빌드는 필요 없습니다.

## 배포

GitHub Pages로 배포했습니다. (Settings → Pages → Branch: `main`, 폴더: `/ (root)`)

## 만든 과정

이노베이션아카데미 코디세이 AI 네이티브 과정에서 배운 대로 AI(Claude)와 대화하며 설계하고, 코드를 한 단계씩 함께 만들고, 브라우저에서 직접 확인하며 고쳐 나갔습니다.

1. 설계: 콘셉트("25년 교육자가 시니어 배움으로"), 섹션 구성, 시니어 친화 디자인 기준 정하기
2. HTML 뼈대와 기본 CSS
3. 다크모드 · 햄버거 메뉴 · 스크롤 기능 · 타이핑 효과
4. 문의 폼 입력값 검사
5. GitHub API 저장소 카드 (로딩 · 에러 · 빈 상태)
6. GitHub Pages 배포와 README 작성
