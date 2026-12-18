/* =========================================================
   설정값 — 본인에 맞게 바꾸세요 (README 7장에도 같은 값을 적기)
   ========================================================= */
const GITHUB_USER = 'sjleemic-tech'; // ✏️ 본인 GitHub 아이디로 변경
const SCROLL_TOP_SHOW = 300;          // 스크롤 탑 버튼이 나타나는 위치(px)
const NAV_CHANGE = 60;                // 네비게이션 배경이 바뀌는 위치(px)
const OBSERVER_THRESHOLD = 0.2;       // 요소가 20% 보이면 등장
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* =========================================================
   DOM 요소 선택
   ========================================================= */
const root = document.documentElement;
const header = document.querySelector('.header');
const hamburger = document.querySelector('.nav__hamburger');
const navMenu = document.querySelector('.nav__menu');
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const themeToggle = document.querySelector('.theme-toggle');
const scrollTopBtn = document.querySelector('.scroll-top');
const fadeEls = document.querySelectorAll('.fade-in');
const grid = document.querySelector('.projects__grid');
const filterBox = document.querySelector('.filter');
const form = document.querySelector('.contact-form');
const successMsg = document.querySelector('.form-success');

/* =========================================================
   상태(state) — 화면은 이 값들을 보고 그려진다
   ========================================================= */
const state = {
  theme: 'light',          // 'light' | 'dark'
  menuOpen: false,         // 햄버거 메뉴 열림 여부
  projectStatus: 'idle',   // 'loading' | 'success' | 'empty' | 'error'
  repos: [],               // GitHub에서 받은 저장소 목록
  filter: 'All',           // 선택된 언어 필터
};

/* =========================================================
   1. 다크 모드 — 클릭 → theme 상태 변경 → data-theme 반영 + 저장
   ========================================================= */
const renderTheme = () => {
  root.setAttribute('data-theme', state.theme);
  themeToggle.textContent = state.theme === 'dark' ? '☀️' : '🌙';
};

const initTheme = () => {
  let saved = null;
  try {
    saved = localStorage.getItem('theme');
  } catch (error) {
    console.warn('localStorage를 사용할 수 없습니다.', error);
  }
  // 저장된 값이 없으면 시스템 설정(prefers-color-scheme)을 따른다 (보너스)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  state.theme = saved || (prefersDark ? 'dark' : 'light');
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark'; // 상태 변경
  renderTheme();                                           // 화면 반영
  try {
    localStorage.setItem('theme', state.theme);            // 저장
  } catch (error) {
    console.warn('테마를 저장하지 못했습니다.', error);
  }
});

/* =========================================================
   2. 햄버거 메뉴 — 클릭 → menuOpen 상태 변경 → .active 토글
   ========================================================= */
const renderMenu = () => {
  navMenu.classList.toggle('active', state.menuOpen);
  hamburger.setAttribute('aria-expanded', String(state.menuOpen));
  hamburger.textContent = state.menuOpen ? '✕' : '☰';
};

hamburger.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});

/* =========================================================
   3. 부드러운 스크롤 — 앵커 링크 기본 동작 막고 smooth 이동
   ========================================================= */
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return; // 빈 링크는 무시
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });

    state.menuOpen = false; // 모바일에서 메뉴 닫기
    renderMenu();
  });
});

/* =========================================================
   4. 스크롤 — 스크롤 탑 버튼 표시 & 네비게이션 배경 변경
   ========================================================= */
const handleScroll = () => {
  const y = window.scrollY;
  scrollTopBtn.classList.toggle('show', y >= SCROLL_TOP_SHOW);
  header.classList.toggle('scrolled', y >= NAV_CHANGE);
};

window.addEventListener('scroll', handleScroll);

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========================================================
   5. 스크롤 애니메이션 — Intersection Observer
   ========================================================= */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.classList.add('visible');
        observer.unobserve(target); // 한 번 나타나면 관찰 종료
      }
    });
  },
  { threshold: OBSERVER_THRESHOLD }
);

fadeEls.forEach((el) => observer.observe(el));

/* =========================================================
   6. Contact 폼 유효성 검사
   ========================================================= */
const FIELD_LABELS = { name: '이름', email: '이메일', message: '메시지' };

const showError = (input, message) => {
  const errorEl = input.nextElementSibling; // 입력칸 바로 아래 <p class="error">
  errorEl.textContent = message;
  input.classList.toggle('invalid', message !== '');
};

// 필드 하나를 검사하고 에러 메시지를 반환 (없으면 '')
const validateField = (input) => {
  const value = input.value.trim();
  if (value === '') return `${FIELD_LABELS[input.name]}을(를) 입력해 주세요.`;
  if (input.name === 'email' && !EMAIL_REGEX.test(value)) {
    return '올바른 이메일 형식이 아닙니다.';
  }
  return '';
};

form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침(기본 제출) 막기
  successMsg.textContent = '';

  const { name, email, message } = form.elements; // 구조분해 할당
  const fields = [name, email, message];

  const errors = fields.map((input) => {
    const errorMessage = validateField(input);
    showError(input, errorMessage);
    return errorMessage;
  });

  const isValid = errors.every((msg) => msg === '');
  if (!isValid) return;

  successMsg.textContent = `${name.value.trim()}님, 메시지가 전송되었습니다! 감사합니다.`;
  form.reset();
});

// 입력하는 즉시 다시 검사해서 에러 메시지 갱신
form.addEventListener('input', ({ target }) => {
  if (!target.name || !FIELD_LABELS[target.name]) return;
  if (target.classList.contains('invalid')) {
    showError(target, validateField(target));
  }
  successMsg.textContent = '';
});

/* =========================================================
   7. GitHub API — 로딩 / 성공 / 빈 상태 / 에러
   ========================================================= */

// API 텍스트를 HTML에 넣기 전에 특수문자를 바꿔 안전하게 만든다
const escapeHTML = (text) =>
  String(text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);

// map: 저장소 데이터 하나 → 카드 HTML (템플릿 리터럴 + 구조분해 할당)
const createCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="card">
    <h3 class="card__title">${escapeHTML(name)}</h3>
    <p class="card__desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <p class="card__meta">${escapeHTML(language ?? '기타')} · ⭐ ${stargazers_count}</p>
    <a class="card__link" href="${escapeHTML(html_url)}" target="_blank" rel="noopener">저장소 보기 →</a>
  </article>
`;

// 필터 버튼 그리기 (보너스: 언어별 필터)
const renderFilters = () => {
  if (state.projectStatus !== 'success') {
    filterBox.innerHTML = '';
    return;
  }
  const languages = ['All', ...new Set(state.repos.map(({ language }) => language ?? '기타'))];
  filterBox.innerHTML = languages
    .map(
      (lang) => `
      <button type="button" class="filter__btn ${lang === state.filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}">
        ${escapeHTML(lang)}
      </button>`
    )
    .join('');
};

// 상태를 보고 Projects 영역을 그린다
const renderProjects = () => {
  const { projectStatus, repos, filter } = state;

  if (projectStatus === 'loading') {
    grid.innerHTML = `
      <div class="status">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
  }

  if (projectStatus === 'empty') {
    grid.innerHTML = '<p class="status">표시할 프로젝트가 없습니다.</p>';
  }

  if (projectStatus === 'error') {
    grid.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button type="button" class="btn btn--primary retry-btn">다시 시도</button>
      </div>`;
  }

  if (projectStatus === 'success') {
    // filter: 선택된 언어의 저장소만 남김
    const visible =
      filter === 'All'
        ? repos
        : repos.filter(({ language }) => (language ?? '기타') === filter);
    grid.innerHTML = visible.map(createCard).join('');
  }

  renderFilters();
};

const loadProjects = async () => {
  state.projectStatus = 'loading';
  renderProjects();

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`
    );
    // fetch는 403(레이트 리밋)·404에서도 에러를 던지지 않으므로 직접 확인
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    state.repos = data.filter(({ fork }) => !fork); // 포크한 저장소는 제외
    state.filter = 'All';
    state.projectStatus = state.repos.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error('GitHub API 오류:', error);
    state.projectStatus = 'error';
  }

  renderProjects();
};

// 다시 시도 버튼은 다시 그려질 때마다 새로 생기므로, 부모(grid)에 한 번만 연결
grid.addEventListener('click', ({ target }) => {
  if (target.classList.contains('retry-btn')) loadProjects();
});

// 필터 버튼 클릭 → filter 상태 변경 → 목록 다시 그리기
filterBox.addEventListener('click', ({ target }) => {
  const btn = target.closest('.filter__btn');
  if (!btn) return;
  state.filter = btn.dataset.lang;
  renderProjects();
});

/* =========================================================
   시작
   ========================================================= */
initTheme();
handleScroll();
loadProjects();
