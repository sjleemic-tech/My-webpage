<!--
  ✏️ 작성 전 안내 (이 주석은 GitHub 화면에 보이지 않습니다. 다 채운 뒤 지워도 됩니다)
  - { } 로 감싼 부분을 본인 내용으로 바꾸세요. 예) {GitHub아이디} → sjlee
  - 코디세이는 README 본문만 읽습니다. 설명·명령·결과는 모두 이 파일 한 곳에 적으세요.
  - 스크린샷은 images/screenshots/ 폴더에 넣고 아래 경로 그대로 쓰면 됩니다.
-->

# 🙋 나를 소개하는 웹페이지 — 반응형 포트폴리오

> 외부 라이브러리 없이 **순수 HTML · CSS · JavaScript**만으로 만든 반응형 포트폴리오입니다.
> 핵심 목표는 화려한 디자인이 아니라 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 직접 구현하고 설명하는 것입니다.

| 항목 | 링크 |
|---|---|
| 🌐 배포 URL (GitHub Pages) | https://sjleemic-tech.github.io/My-webpage/ |
| 📦 저장소 URL | https://github.com/sjleemic-tech/My-webpage |

---

## 목차

1. [한눈에 보기](#1-한눈에-보기)
2. [사용 기술과 개발 환경](#2-사용-기술과-개발-환경)
3. [폴더 구조](#3-폴더-구조)
4. [실행하는 법](#4-실행하는-법)
5. [단계별 구현 과정](#5-단계별-구현-과정)
6. [상태 → 렌더링 흐름 정리](#6-상태--렌더링-흐름-정리)
7. [기준값(임계값) 설정](#7-기준값임계값-설정)
8. [스크린샷](#8-스크린샷)
9. [과제 목표 — 내가 설명할 수 있는 것](#9-과제-목표--내가-설명할-수-있는-것)
10. [요구사항 체크리스트](#10-요구사항-체크리스트)
11. [트러블슈팅 & 배운 점](#11-트러블슈팅--배운-점)

---

## 1. 한눈에 보기

| 섹션 | 내용 | 주요 기능 |
|---|---|---|
| Header / Nav | 로고 + 메뉴 + 다크 모드 버튼 | Flexbox, 햄버거 메뉴, 스크롤 시 배경 변경 |
| Hero | 인사말, CTA 버튼 2개 | 부드러운 스크롤 |
| About | 자기소개, 프로필 이미지 | 스크롤 애니메이션 |
| Skills | 기술 스택 목록 | 스크롤 애니메이션 |
| Projects | GitHub 저장소 카드 | GitHub API, Grid, 로딩/성공/에러/빈 상태 |
| Contact | 이름·이메일·메시지 폼 | 유효성 검사, 에러/성공 메시지 |
| Footer | 저작권, 소셜 링크 | — |

---

## 2. 사용 기술과 개발 환경

| 구분 | 사용한 것 |
|---|---|
| 언어 | HTML5, CSS3, JavaScript (ES6+) |
| 외부 API | GitHub REST API — `https://api.github.com/users/sjleemic-tech/repos` |
| 허용된 외부 리소스 | {사용했다면: Google Fonts / Font Awesome, 안 썼다면 이 줄 삭제} |
| 개발 도구 | VS Code + Live Server |
| 배포 | GitHub Pages |
| 테스트 브라우저 | 최신 Chrome |

**사용하지 않은 것 (과제 제약):** React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리 · `var` · HTML `onclick` 속성 · 인라인 스타일 `style="..."`

---

## 3. 폴더 구조

역할별로 폴더를 나눴습니다.

```
{저장소이름}/
├── index.html          # 메인 페이지 (구조)
├── css/
│   └── style.css       # 모든 스타일 (외부 스타일시트)
├── js/
│   └── main.js         # 모든 동작 (이벤트, 상태, API)
├── images/
│   ├── profile.jpg     # 프로필 이미지
│   └── screenshots/    # README용 스크린샷
└── README.md
```

`index.html`에서 CSS와 JS를 이렇게 연결했습니다.

```html
<head>
  <link rel="stylesheet" href="css/style.css" />
  <script src="js/main.js" defer></script>
</head>
```

> `defer`를 붙이면 HTML을 끝까지 읽은 뒤에 JS가 실행되므로, JS에서 찾는 요소가 아직 없어서 생기는 오류를 막을 수 있습니다.

---

## 4. 실행하는 법

**① 배포된 사이트에서 보기** — 위 배포 URL을 Chrome에서 엽니다.

**② 내 컴퓨터에서 실행하기**

```bash
git clone https://github.com/sjleemic-tech/My-webpage.git
cd My-webpage
code .
```

VS Code에서 `index.html`을 열고 → 오른쪽 아래 **Go Live**(Live Server)를 누르면 브라우저가 열립니다. 저장할 때마다 화면이 자동으로 새로고침됩니다.

> ⚠️ GitHub API는 로그인 없이 **시간당 60회**까지만 호출할 수 있습니다. 짧은 시간에 새로고침을 반복하지 마세요.

---

## 5. 단계별 구현 과정

### STEP 1. 시맨틱 HTML로 뼈대 만들기

`div`로만 감싸지 않고, 의미를 가진 태그로 구조를 잡았습니다.

```html
<header class="header">
  <nav class="nav">
    <a href="#hero" class="nav__logo">{이름}</a>
    <button class="nav__hamburger" aria-label="메뉴 열기">☰</button>
    <ul class="nav__menu">
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <button class="theme-toggle" aria-label="다크 모드 전환">🌙</button>
  </nav>
</header>

<main>
  <section id="hero">…</section>
  <section id="about">
    <img src="images/profile.jpg" alt="이석정의 프로필 사진" />
  </section>
  <section id="skills">…</section>
  <section id="projects">
    <div class="projects__grid"></div>   <!-- 카드는 JS가 채움 -->
  </section>
  <section id="contact">…</section>
</main>

<footer>© 2026 {이름} · <a href="https://github.com/sjleemic-tech">GitHub</a></footer>
```

**구조 설계 기준:** {예: 페이지 전체 공통 영역(header·footer)과 본문(main)을 먼저 나누고, 본문은 내용 단위로 section을 나눴습니다. 프로젝트 카드 하나는 독립적인 콘텐츠라 article로 만들었습니다.}

체크한 것
- 네비게이션 메뉴는 `href="#about"`처럼 **각 섹션 id로 이동하는 앵커 링크**입니다.
- 모든 `<img>`에 의미 있는 `alt`를 넣었습니다.
- 폼의 `<label for="...">`와 `<input id="...">`를 같은 이름으로 맞췄습니다.

---

### STEP 2. CSS 변수와 다크 모드 색상 정의

색상·폰트·간격을 `:root`에 변수로 모아 두고, 다크 모드는 `[data-theme="dark"]`에서 변수 값만 바꿨습니다.

```css
:root {
  --color-bg: #ffffff;
  --color-text: #222222;
  --color-primary: #4f46e5;
  --font-base: 'Noto Sans KR', sans-serif;
  --space-md: 1rem;
}

[data-theme="dark"] {
  --color-bg: #121212;
  --color-text: #eeeeee;
}

body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-base);
}
```

> 변수를 쓰면 다크 모드 전환 때 JS는 `data-theme` 속성 하나만 바꾸면 되고, 나머지 색은 CSS가 알아서 바꿉니다.

---

### STEP 3. 레이아웃 — Flexbox와 Grid

**네비게이션 = Flexbox** (한 줄로 늘어놓기: 로고 왼쪽, 메뉴 오른쪽)

```css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

**Projects 카드 = Grid** (여러 줄·여러 칸 바둑판, 화면 폭에 따라 칸 수 자동 조절)

```css
.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
```

**시각 효과** — 버튼·카드에 `hover` + `transition`, 카드에 `box-shadow`

```css
.card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
```

---

### STEP 4. 반응형 — 모바일 퍼스트

기본 스타일을 **모바일 기준**으로 쓰고, 화면이 커질 때 `min-width`로 덮어씁니다.

| 화면 | 기준 | 바뀌는 점 |
|---|---|---|
| 모바일 | 기본 (~767px) | 메뉴 숨김, 햄버거 버튼 보임 |
| 태블릿 | `min-width: 768px` | 메뉴 가로 표시, 햄버거 숨김 |
| 데스크톱 | `min-width: 1024px` | 본문 최대 폭, 여백 확대 |

```css
/* 모바일(기본): 메뉴는 숨기고 햄버거를 보여 줌 */
.nav__menu { display: none; }
.nav__menu.active { display: flex; flex-direction: column; }

@media (min-width: 768px) {
  .nav__hamburger { display: none; }
  .nav__menu { display: flex; flex-direction: row; }
}

@media (min-width: 1024px) {
  .container { max-width: 1100px; margin: 0 auto; }
}
```

---

### STEP 5. JavaScript 기본 규칙과 요소 선택

- `var` 없이 `const` / `let`만 사용
- HTML에 `onclick`을 쓰지 않고 `addEventListener`로 연결
- `querySelector` / `querySelectorAll`로 요소 선택

```js
const hamburger = document.querySelector('.nav__hamburger');
const navMenu = document.querySelector('.nav__menu');
const navLinks = document.querySelectorAll('.nav__menu a');
```

---

### STEP 6. 인터랙션 구현

**① 햄버거 메뉴 토글** — 누를 때마다 `active` 클래스를 붙였다 뗐다 합니다.

```js
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
```

**② 부드러운 스크롤** — 메뉴 링크의 기본 점프를 막고 부드럽게 이동합니다.

```js
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    navMenu.classList.remove('active'); // 모바일에서 메뉴 닫기
  });
});
```

**③ 스크롤 탑 버튼 & ④ 네비게이션 배경 변경** — 한 번의 `scroll` 이벤트에서 함께 처리합니다.

```js
const SCROLL_TOP_SHOW = 300; // 스크롤 탑 버튼 기준값(px)
const NAV_CHANGE = 60;       // 네비게이션 배경 변경 기준값(px)

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  scrollTopBtn.classList.toggle('show', y >= SCROLL_TOP_SHOW);
  header.classList.toggle('scrolled', y >= NAV_CHANGE);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
```

**⑤ 다크 모드 + 로컬스토리지** — 테마 상태를 저장해 새로고침해도 유지됩니다.

```js
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';      // 1) 상태 변경
  document.documentElement.setAttribute('data-theme', next); // 2) 화면 반영
  localStorage.setItem('theme', next);                     // 3) 저장
});
```

**⑥ 스크롤 애니메이션 (Intersection Observer)** — 요소가 화면에 20% 이상 보이면 나타나게 합니다.

```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {   // 구조분해 할당
    if (isIntersecting) target.classList.add('visible');
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
```

---

### STEP 7. Contact 폼 유효성 검사

| 검사 | 조건 | 에러 메시지 |
|---|---|---|
| 필수값 | 이름·이메일·메시지 중 빈 칸 | "{필드명}을(를) 입력해 주세요." |
| 이메일 형식 | `aaa@bbb.ccc` 형태가 아님 | "올바른 이메일 형식이 아닙니다." |
| 제출 성공 | 모두 통과 | "메시지가 전송되었습니다!" |

```js
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const showError = (input, message) => {
  const errorEl = input.nextElementSibling;   // 입력칸 바로 아래 <p class="error">
  errorEl.textContent = message;
  input.classList.toggle('invalid', message !== '');
};

form.addEventListener('submit', (event) => {
  event.preventDefault();                      // 새로고침(기본 제출) 막기
  const { name, email, message } = form.elements; // 구조분해 할당
  let isValid = true;

  [name, email, message].forEach((input) => {
    if (input.value.trim() === '') {
      showError(input, '필수 입력 항목입니다.');
      isValid = false;
    } else {
      showError(input, '');
    }
  });

  if (email.value.trim() && !EMAIL_REGEX.test(email.value)) {
    showError(email, '올바른 이메일 형식이 아닙니다.');
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = '메시지가 전송되었습니다!';
    form.reset();
  }
});

// input 이벤트: 고치는 즉시 에러 메시지 지우기
form.addEventListener('input', ({ target }) => {
  if (target.value.trim() !== '') showError(target, '');
});
```

---

### STEP 8. GitHub API 연동 (fetch + async/await)

Projects 섹션은 **로딩 → 성공 / 에러 / 빈 상태** 네 가지 중 하나로 그려집니다.

| 상태 | 언제 | 화면 |
|---|---|---|
| 로딩 | 요청을 보낸 직후 | 스피너 또는 "로딩 중..." |
| 성공 | 저장소가 1개 이상 | 카드 리스트 |
| 빈 상태 | 저장소가 0개 | "표시할 프로젝트가 없습니다" |
| 에러 | 네트워크 오류, 403(레이트 리밋) 등 | "프로젝트를 불러올 수 없습니다" + [다시 시도] 버튼 |

```js
const GITHUB_USER = '{GitHub아이디}';
const grid = document.querySelector('.projects__grid');

// map: GitHub 데이터 → HTML 카드 (템플릿 리터럴 + 구조분해 할당)
const createCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="card">
    <h3>${name}</h3>
    <p>${description ?? '설명이 없습니다.'}</p>
    <p>${language ?? '-'} · ⭐ ${stargazers_count}</p>
    <a href="${html_url}" target="_blank" rel="noopener">저장소 보기</a>
  </article>
`;

const render = (state, repos = []) => {
  if (state === 'loading') grid.innerHTML = '<p class="status">로딩 중...</p>';
  if (state === 'empty')   grid.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
  if (state === 'error') {
    grid.innerHTML = `
      <p class="status">프로젝트를 불러올 수 없습니다.</p>
      <button class="retry-btn">다시 시도</button>`;
    grid.querySelector('.retry-btn').addEventListener('click', loadProjects);
  }
  if (state === 'success') grid.innerHTML = repos.map(createCard).join('');
};

const loadProjects = async () => {
  render('loading');
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`); // 403 레이트 리밋 포함
    const repos = await response.json();
    repos.length === 0 ? render('empty') : render('success', repos);
  } catch (error) {
    console.error(error);
    render('error');
  }
};

loadProjects();
```

> `fetch`는 404·403 같은 응답에서는 에러를 던지지 않습니다. 그래서 `response.ok`를 직접 확인해 `throw`해야 `catch`에서 에러 상태로 넘어갑니다.

**(선택) 언어별 필터 — `filter` 활용:** {구현했다면 설명, 안 했다면 이 줄 삭제}

```js
const filtered = repos.filter(({ language }) => language === selectedLanguage);
```

---

### STEP 9. GitHub Pages 배포

```bash
git add .
git commit -m "포트폴리오 완성"
git push origin main
```

1. GitHub 저장소 → **Settings** → **Pages**
2. Source: **Deploy from a branch** → Branch: **main** / **/(root)** → **Save**
3. 1~2분 뒤 상단에 표시되는 주소로 접속 → 아래를 모두 확인

**배포 URL에서 동작 확인**

- [ ] 모바일·태블릿·데스크톱 레이아웃
- [ ] 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 네비게이션 배경 변경
- [ ] 다크 모드 전환 + 새로고침 후 유지
- [ ] GitHub 저장소 카드 표시
- [ ] 폼 에러 메시지 / 성공 메시지

---

## 6. 상태 → 렌더링 흐름 정리

이 미션의 핵심입니다. 모든 기능은 **이벤트 → 상태 변경 → DOM 업데이트** 순서로 동작합니다.

| # | 사용자 이벤트 | 바뀌는 상태 | 화면 업데이트 |
|---|---|---|---|
| 1 | 다크 모드 버튼 `click` | `theme`: light ↔ dark (+ localStorage 저장) | `data-theme` 변경 → CSS 변수로 전체 색상 변경 |
| 2 | 페이지 로드 / 다시 시도 `click` | `loading` → `success` / `empty` / `error` | Projects 영역 `innerHTML` 교체 |
| 3 | 폼 `submit`, `input` | 필드별 유효 / 무효 | 에러 메시지 표시·숨김, 성공 메시지 표시 |
| 4 | 햄버거 버튼 `click` | 메뉴 열림 / 닫힘 | `.active` 클래스 토글 |
| 5 | 페이지 `scroll` | 스크롤 위치 | 스크롤 탑 버튼·네비 배경 클래스 토글 |
| 6 | (선택) 필터 버튼 `click` | 선택된 언어 | 걸러진 카드만 다시 렌더링 |

```
[사용자 행동] ──이벤트──▶ [상태 변수 변경] ──render()──▶ [DOM이 바뀜]
```

> React에서 `useState`로 상태를 바꾸면 화면이 다시 그려지는 것도 같은 원리입니다. 이번 미션에서는 그 과정을 손으로 직접 연결했습니다.

---

## 7. 기준값(임계값) 설정

과제에서 "자유롭게 바꿔도 되지만 README에 적으라"고 한 값입니다.

| 항목 | 사용한 값 | 이유 |
|---|---|---|
| 스크롤 탑 버튼 표시 | **{300}px** 이상 | {예: 첫 화면(Hero)을 조금 지나면 나타나도록} |
| 네비게이션 배경 변경 | **{60}px** 이상 | {예: 헤더 높이만큼 내려가면 본문과 구분되도록} |
| Intersection Observer threshold | **{0.2}** | {예: 요소가 20% 보일 때 등장해야 자연스러움} |

---

## 8. 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark.png) |

**상태별 화면 (선택)**

| 로딩 | 에러 + 다시 시도 | 폼 에러 메시지 |
|---|---|---|
| ![로딩 상태](images/screenshots/loading.png) | ![에러 상태](images/screenshots/error.png) | ![폼 에러](images/screenshots/form-error.png) |

> 💡 모바일 화면은 Chrome 개발자 도구(F12) → 왼쪽 위 휴대폰 아이콘(디바이스 툴바)으로 찍을 수 있습니다. 에러 화면은 Network 탭에서 **Offline**으로 바꾸고 새로고침하면 볼 수 있습니다.

---

## 9. 과제 목표 — 내가 설명할 수 있는 것

> ✏️ 아래 예시 문장을 **내 말로** 고쳐 쓰세요. 동료 평가에서 직접 설명하게 됩니다.

**Q1. 시맨틱 태그를 왜 쓰나요?**
태그 이름만 봐도 역할(머리글, 메뉴, 본문, 꼬리말)을 알 수 있어서 코드를 읽기 쉽고, 스크린 리더와 검색 엔진도 페이지 구조를 정확히 이해합니다. {내 구조 설계 기준 한 줄}

**Q2. Flexbox와 Grid는 언제 무엇을 쓰나요?**
Flexbox는 **한 방향(가로 또는 세로)** 으로 늘어놓을 때(네비게이션), Grid는 **가로·세로 두 방향** 바둑판 배치가 필요할 때(프로젝트 카드) 씁니다.

**Q3. querySelector → addEventListener 흐름은?**
① `querySelector`로 요소를 찾아 변수에 담고 → ② `addEventListener('click', 함수)`로 "이 일이 생기면 이 함수를 실행해"라고 연결합니다.

**Q4. 화살표 함수, 구조분해 할당, map/filter는 왜 쓰나요?**
- 화살표 함수: 콜백을 짧게 쓸 수 있습니다. `(a) => a * 2`
- 구조분해 할당: 객체에서 필요한 값만 바로 꺼냅니다. `const { name, language } = repo;`
- `map`: 배열 → 같은 개수의 새 배열(데이터 → 카드 HTML), `filter`: 조건에 맞는 것만 남김

**Q5. fetch + async/await로 어떻게 상태를 표현했나요?**
요청 전에 `loading`을 그리고, `await`로 응답을 기다린 뒤 결과에 따라 `success` / `empty`를 그리고, 실패하면 `catch`에서 `error`를 그립니다. (STEP 8 참고)

**Q6. 이벤트 → 상태 → DOM은 어떻게 연결되나요?**
다크 모드를 예로 들면: 버튼 클릭(이벤트) → `theme` 값이 dark로 바뀜(상태) → `data-theme` 속성이 바뀌어 화면 색이 변함(DOM 업데이트). (6장 표 참고)

---

## 10. 요구사항 체크리스트

**프로젝트 구성**
- [ ] `index.html`, `css/`, `js/`, `images/` 분리
- [ ] 외부 CSS·JS 연결, JS는 `defer`
- [ ] VS Code + Live Server로 개발

**HTML**
- [ ] `header`, `nav`, `main`, `section`, `article`, `footer` 사용
- [ ] Hero / About / Skills / Projects / Contact / Footer 섹션
- [ ] 네비게이션 앵커 링크
- [ ] 모든 이미지 `alt`
- [ ] `label for` ↔ `input id` 연결

**CSS**
- [ ] `css/style.css` 외부 스타일시트
- [ ] `:root` 변수(색상·폰트·간격) + `[data-theme="dark"]` 변수
- [ ] 네비게이션 Flexbox, 카드 Grid(`auto-fit`, `minmax`)
- [ ] 모바일 퍼스트, 768px / 1024px 브레이크포인트
- [ ] 모바일에서 메뉴 숨김 + 햄버거 버튼
- [ ] hover + transition, 카드 box-shadow

**JavaScript**
- [ ] `const` / `let`만 사용, `onclick` 속성 없음, 인라인 스타일 없음
- [ ] `querySelector(All)`, `textContent` / `innerHTML`, `classList.add/remove/toggle`
- [ ] `click`, `submit`, `scroll`, `input` 이벤트 + `preventDefault()`
- [ ] 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `forEach` (`filter` 선택)

**인터랙션**
- [ ] 햄버거 메뉴 토글 (`classList.toggle('active')`)
- [ ] 부드러운 스크롤
- [ ] 스크롤 탑 버튼 (기준값 README 명시)
- [ ] 네비게이션 배경 변경 (기준값 README 명시)
- [ ] 다크 모드 + localStorage 유지
- [ ] 스크롤 애니메이션 (threshold README 명시)
- [ ] 폼: 필수값·이메일 형식 검증, 필드 근처 에러 메시지, 성공 메시지

**API**
- [ ] `fetch` + `async/await` + `try/catch`
- [ ] 로딩 / 성공 / 에러(+재시도) / 빈 상태 UI
- [ ] 403 레이트 리밋 시 에러 상태 표시

**배포 & 제출**
- [ ] GitHub Pages 배포, 배포 URL에서 모든 기능 동작
- [ ] README: 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷(데스크톱·모바일·다크모드)

**보너스 (선택)** — 구현한 것만 체크
- [ ] 언어별 프로젝트 필터 (`filter`)
- [ ] Hero 타이핑 효과
- [ ] Formspree / EmailJS 실제 전송
- [ ] `prefers-color-scheme` 시스템 다크 모드 감지

---

## 11. 트러블슈팅 & 배운 점

> ✏️ 실제로 막혔던 것을 적으면 평가에서 가장 좋은 근거가 됩니다. 아래는 적는 형식 예시입니다.

| 문제 상황 | 원인 | 해결 방법 |
|---|---|---|
| {예: JS에서 요소를 못 찾아 `null` 에러} | {script가 HTML보다 먼저 실행됨} | {`defer` 속성 추가} |
| {예: 새로고침하면 다크 모드가 풀림} | {상태를 저장하지 않음} | {`localStorage`에 저장 후 로드 시 적용} |
| {예: 저장소 카드 대신 에러 화면만 보임} | {새로고침 반복으로 레이트 리밋(403)} | {잠시 후 재시도, 에러 UI로 안내} |

**배운 점**
- {이번 미션에서 새로 알게 된 것 1}
- {React를 배우기 전에 이해하게 된 것 1}
