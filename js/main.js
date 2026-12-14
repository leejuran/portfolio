/* =========================================================
   포트폴리오 스크립트
   규칙: var 대신 const/let, onclick 대신 addEventListener, 인라인 style 금지
   (모양은 모두 CSS 클래스를 붙였다 뗐다 해서 바꿉니다)
   ========================================================= */

/* ----- 기준값 (README에도 같은 값을 적어 둡니다) ----- */
const HEADER_SCROLL_Y = 60;     // 이만큼 내리면 머리글에 그림자 배경
const SCROLL_TOP_Y = 300;       // 이만큼 내리면 '맨 위로' 버튼 보이기
const REVEAL_THRESHOLD = 0.2;   // 섹션이 20% 보이면 나타나기 효과
const MOBILE_BREAKPOINT = 768;  // 이보다 좁으면 햄버거 메뉴
const GITHUB_USER = 'leejuran';
const THEME_KEY = 'portfolio-theme';

/* ---------------------------------------------------------
   0. 바닥글 연도 자동 표시
   --------------------------------------------------------- */
const yearEl = document.querySelector('#current-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   1. 다크모드: 선택을 localStorage에 기억
   --------------------------------------------------------- */
const root = document.documentElement;
root.classList.add('js'); // JS가 켜졌다는 표시 (나타나기 효과용)
const themeToggle = document.querySelector('.theme-toggle');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  if (themeToggle) {
    const isDark = theme === 'dark';
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-label', isDark ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기');
  }
}

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null; // 사생활 보호 모드 등에서 저장소를 못 쓸 때
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // 저장에 실패해도 화면 전환은 그대로 동작
  }
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(getSavedTheme() || (prefersDark ? 'dark' : 'light'));

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  });
}

/* ---------------------------------------------------------
   2. 햄버거 메뉴 (모바일)
   --------------------------------------------------------- */
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

function setMenuOpen(isOpen) {
  if (!menuToggle || !siteNav) {
    return;
  }
  siteNav.classList.toggle('is-open', isOpen);
  menuToggle.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    setMenuOpen(!siteNav.classList.contains('is-open'));
  });

  // 메뉴 항목을 누르면 메뉴 닫기
  siteNav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Esc 키로 닫기
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // 화면이 넓어지면 열린 상태 정리
  window.addEventListener('resize', () => {
    if (window.innerWidth > MOBILE_BREAKPOINT) {
      setMenuOpen(false);
    }
  });
}

/* ---------------------------------------------------------
   3. 스크롤 기능
   --------------------------------------------------------- */
const header = document.querySelector('.site-header');
const scrollTopBtn = document.querySelector('.scroll-top');

function handleScroll() {
  const y = window.scrollY;
  if (header) {
    header.classList.toggle('is-scrolled', y > HEADER_SCROLL_Y);
  }
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('is-visible', y > SCROLL_TOP_Y);
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// 3-1. 섹션이 화면에 들어오면 서서히 나타나기
const revealTargets = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // 한 번 나타나면 끝
      }
    });
  }, { threshold: REVEAL_THRESHOLD });

  revealTargets.forEach((target) => revealObserver.observe(target));

  // 3-2. 지금 보고 있는 섹션의 메뉴에 표시
  const navLinks = document.querySelectorAll('.nav-link');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}

/* ---------------------------------------------------------
   4. 첫 화면 타이핑 효과
   --------------------------------------------------------- */
const roleText = document.querySelector('.hero-role-text');
const roles = [
  '시니어 인지케어 강사',
  '시니어 AI 활용 교육 강사',
  '25년 영어 입시지도 교육자',
];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function startTyping() {
  let roleIndex = 0;
  let charIndex = roles[0].length; // 첫 문장은 다 쓴 상태에서 시작
  let isDeleting = true;

  function tick() {
    const current = roles[roleIndex];
    roleText.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === current.length) {
      delay = 2200; // 다 쓰면 잠시 멈춤
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    } else {
      charIndex += isDeleting ? -1 : 1;
    }

    window.setTimeout(tick, delay);
  }

  window.setTimeout(tick, 2200);
}

if (roleText && !reduceMotion) {
  startTyping();
}

/* ---------------------------------------------------------
   5. 문의 폼 입력값 검사
   --------------------------------------------------------- */
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  name: (value) => {
    if (value === '') {
      return '이름을 적어 주세요.';
    }
    if (value.length < 2) {
      return '이름은 두 글자 이상 적어 주세요.';
    }
    return '';
  },
  email: (value) => {
    if (value === '') {
      return '답장 받으실 이메일을 적어 주세요.';
    }
    if (!EMAIL_PATTERN.test(value)) {
      return '이메일 모양이 맞지 않아요. 예: name@example.com';
    }
    return '';
  },
  message: (value) => {
    if (value === '') {
      return '문의 내용을 적어 주세요.';
    }
    if (value.length < 10) {
      return `문의 내용을 10자 이상 적어 주세요. (지금 ${value.length}자)`;
    }
    return '';
  },
};

function validateField(field) {
  const check = rules[field.name];
  if (!check) {
    return true;
  }
  const message = check(field.value.trim());
  const errorEl = document.querySelector(`#${field.id}-error`);
  if (errorEl) {
    errorEl.textContent = message;
  }
  field.classList.toggle('is-invalid', message !== '');
  field.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

if (form) {
  const fields = form.querySelectorAll('input, textarea');

  fields.forEach((field) => {
    // 칸을 떠날 때 검사, 틀린 칸은 고치는 동안 바로 다시 검사
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;
    fields.forEach((field) => {
      if (!validateField(field) && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      formStatus.textContent = '빨간 글씨로 표시된 칸을 확인해 주세요.';
      formStatus.className = 'form-status is-error';
      firstInvalid.focus();
      return;
    }

    // 실제 메일 발송은 하지 않습니다(서버가 없는 정적 사이트). 확인 메시지만 보여 줍니다.
    const name = form.elements.name.value.trim();
    formStatus.textContent = `${name} 님, 문의가 접수되었습니다. 감사합니다!`;
    formStatus.className = 'form-status is-success';
    form.reset();
    fields.forEach((field) => {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
    });
  });
}

/* ---------------------------------------------------------
   6. GitHub API로 저장소 카드 불러오기
   --------------------------------------------------------- */
const repoList = document.querySelector('#repo-list');

// 영어 저장소 이름에 한글 제목·설명을 덧씌웁니다. (없으면 GitHub 정보 그대로)
const repoInfo = {
  portfolio: {
    title: '나를 소개하는 포트폴리오',
    description: '지금 보고 계신 이 사이트 (HTML · CSS · JavaScript)',
  },
  'leejuran-workout-ai-assistant': {
    title: '운동 AI 도우미',
    description: 'AI가 운동을 함께 계획하고 도와주는 서비스',
  },
  'today-diet': {
    title: '오늘의 식단',
    description: '오늘 먹은 음식을 입력하면 AI가 칼로리를 분석해 주는 서비스',
  },
  'mini-npu-simulator': {
    title: '미니 NPU 시뮬레이터',
    description: 'AI 칩(NPU)이 계산하는 원리를 파이썬으로 흉내 내 본 실습',
  },
  'quiz-game': {
    title: '퀴즈 게임',
    description: '파이썬으로 만든 문제 풀이 게임',
  },
  codyssey_final: {
    title: '생활 · 여행 영어 앱',
    description: '여행과 생활에서 바로 쓰는 영어를 익히는 앱',
    badge: '팀 프로젝트 · 아이디어 제안',
  },
};

// fork(남의 저장소 복사본)는 빼되, 내가 참여한 팀 프로젝트는 예외로 보여 줌
const FORK_ALLOW = ['codyssey_final'];

// 과정 중 연습용 저장소와 프로필 저장소는 숨김
const HIDE = [
  GITHUB_USER,
  'final_temp', 'quiz-practice', 'M1-1', 'A1-2-ljr', 'cody1-1',
  'B1-2', 'B1-3', 'C1-1', 'workstation', 'travel-servey',
];

function setRepoState(stateClass, message, withRetry) {
  repoList.setAttribute('aria-busy', 'false');
  repoList.replaceChildren();

  const box = document.createElement('div');
  box.className = `repo-state ${stateClass}`;

  const text = document.createElement('p');
  text.textContent = message;
  box.append(text);

  if (withRetry) {
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn btn-outline';
    retry.textContent = '다시 불러오기';
    retry.addEventListener('click', loadRepos);
    box.append(retry);
  }

  repoList.append(box);
}

function showLoading() {
  repoList.setAttribute('aria-busy', 'true');
  repoList.replaceChildren();
  for (let i = 0; i < 3; i += 1) {
    const skeleton = document.createElement('div');
    skeleton.className = 'card repo-card is-loading';
    skeleton.setAttribute('aria-hidden', 'true');
    repoList.append(skeleton);
  }
  const srText = document.createElement('p');
  srText.className = 'sr-only';
  srText.textContent = '저장소 목록을 불러오는 중입니다.';
  repoList.append(srText);
}

function formatDate(isoString) {
  const date = new Date(isoString);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

function createLinkButton(href, label) {
  const link = document.createElement('a');
  link.className = 'btn btn-small';
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = label;
  return link;
}

function createRepoCard(repo) {
  const info = repoInfo[repo.name] || {};

  const card = document.createElement('article');
  card.className = 'card repo-card';

  const title = document.createElement('h3');
  title.className = 'card-title';
  title.textContent = info.title || repo.name;
  card.append(title);

  if (info.badge) {
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = info.badge;
    card.append(badge);
  }

  const desc = document.createElement('p');
  desc.textContent = info.description || repo.description || '설명이 아직 없어요.';
  card.append(desc);

  const meta = document.createElement('p');
  meta.className = 'repo-meta';
  const language = repo.language ? `${repo.language} · ` : '';
  meta.textContent = `${language}${formatDate(repo.updated_at)} 업데이트`;
  card.append(meta);

  const actions = document.createElement('div');
  actions.className = 'repo-actions';
  actions.append(createLinkButton(repo.html_url, '저장소 보기'));
  if (repo.homepage) {
    actions.append(createLinkButton(repo.homepage, '사이트 보기'));
  }
  card.append(actions);

  return card;
}

async function loadRepos() {
  if (!repoList) {
    return;
  }
  showLoading();

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`);

    if (response.status === 403 || response.status === 429) {
      throw new Error('잠시 요청이 너무 많았어요. 몇 분 뒤 다시 시도해 주세요.');
    }
    if (!response.ok) {
      throw new Error('저장소 목록을 불러오지 못했어요.');
    }

    const repos = await response.json();
    const visible = repos.filter((repo) => {
      if (HIDE.includes(repo.name)) {
        return false;
      }
      return !repo.fork || FORK_ALLOW.includes(repo.name);
    });

    if (visible.length === 0) {
      setRepoState('is-empty', '아직 공개된 저장소가 없어요. 곧 채워질 예정입니다.', false);
      return;
    }

    repoList.setAttribute('aria-busy', 'false');
    repoList.replaceChildren(...visible.map(createRepoCard));
  } catch (error) {
    const message = error instanceof TypeError
      ? '인터넷 연결을 확인해 주세요. 저장소 목록을 불러오지 못했어요.'
      : error.message;
    setRepoState('is-error', message, true);
  }
}

loadRepos();
