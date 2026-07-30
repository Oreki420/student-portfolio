const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {
  const html = document.documentElement;
  const storedTheme = localStorage.getItem('portfolio-theme');

  if (storedTheme === 'dark' || storedTheme === 'light') {
    html.setAttribute('data-bs-theme', storedTheme);
  }

  const updateThemeLabel = () => {
    const current = html.getAttribute('data-bs-theme') || 'light';
    themeToggle.textContent = current === 'dark' ? 'Light Mode' : 'Dark Mode';
  };

  updateThemeLabel();

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-bs-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-bs-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateThemeLabel();
  });
}

const sections = [...document.querySelectorAll('.nav-target[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];

function updateActiveNav() {
  const navbar = document.querySelector('.navbar');
  const navOffset = (navbar ? navbar.offsetHeight : 0) + 120;

  let currentSectionId = sections[0]?.id || '';

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY + navOffset >= sectionTop) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${currentSectionId}`
    );
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('load', updateActiveNav);
window.addEventListener('resize', updateActiveNav);

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    if (!contactForm.checkValidity()) {
      event.preventDefault();
      formStatus.textContent = 'Please complete all required fields first.';
      contactForm.reportValidity();
    } else {
      formStatus.textContent = 'Sending message...';
    }
  });
}

const marqueeTrack = document.getElementById('marqueeTrack');

if (marqueeTrack && !marqueeTrack.dataset.initialized) {
  [...marqueeTrack.children].forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    marqueeTrack.appendChild(clone);
  });
  marqueeTrack.dataset.initialized = 'true';
}

const statementText = document.getElementById('statementText');

if (statementText) {
  const words = statementText.textContent.trim().split(/\s+/);
  statementText.innerHTML = words
    .map((word) => `<span class="word">${word}</span>`)
    .join(' ');

  const wordEls = [...statementText.querySelectorAll('.word')];

  function updateStatementReveal() {
    const rect = statementText.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const progress = (viewportHeight * 0.85 - rect.top) / rect.height;
    const clamped = Math.min(1, Math.max(0, progress));
    const revealCount = Math.round(clamped * wordEls.length);

    wordEls.forEach((word, index) => {
      word.classList.toggle('is-visible', index < revealCount);
    });
  }

  window.addEventListener('scroll', updateStatementReveal, { passive: true });
  window.addEventListener('load', updateStatementReveal);
  window.addEventListener('resize', updateStatementReveal);
  updateStatementReveal();
}
