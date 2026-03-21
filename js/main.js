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

const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];

function updateActiveNav() {
  const navbar = document.querySelector('.navbar');
  const navOffset = (navbar ? navbar.offsetHeight : 0) + 120;

  let currentSectionId = sections[0]?.id || '';

  sections.forEach((section) => {
    if (window.scrollY + navOffset >= section.offsetTop) {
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

const clockTime = document.getElementById('clockTime');
const clockDate = document.getElementById('clockDate');
const clockGreet = document.getElementById('clockGreet');

function updateClock() {
  const now = new Date();

  if (clockTime) {
    clockTime.textContent = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  }

  if (clockDate) {
    clockDate.textContent = now.toLocaleDateString([], {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  if (clockGreet) {
    const hour = now.getHours();
    let greeting = 'Hello there.';

    if (hour < 12) {
      greeting = 'Good morning.';
    } else if (hour < 18) {
      greeting = 'Good afternoon.';
    } else {
      greeting = 'Good evening.';
    }

    clockGreet.textContent = greeting;
  }
}

updateClock();
setInterval(updateClock, 1000);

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


document.querySelectorAll('.conveyor').forEach((conveyor) => {
  const row = conveyor.querySelector('.conveyor-row');
  if (!row || row.dataset.initialized === 'true') return;

  const originalItems = [...row.children];
  const pxPerSecond = 32;
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let autoScrollPaused = false;
  let lastTimestamp = null;
  let virtualScrollLeft = conveyor.scrollLeft;

  const disableInteractiveChildren = (node) => {
    node.querySelectorAll('a, button, input, textarea, select').forEach((el) => {
      el.tabIndex = -1;
    });
  };

  for (let copyIndex = 0; copyIndex < 6; copyIndex += 1) {
    originalItems.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      disableInteractiveChildren(clone);
      row.appendChild(clone);
    });
  }

  const getGap = () => parseFloat(getComputedStyle(row).gap) || 0;

  const getLoopPoint = () => {
    const gap = getGap();
    let width = 0;

    originalItems.forEach((item, index) => {
      width += item.getBoundingClientRect().width;
      if (index < originalItems.length - 1) {
        width += gap;
      }
    });

    return width + gap;
  };

  const syncScroll = () => {
    conveyor.scrollLeft = virtualScrollLeft;
  };

  const normalizeScroll = () => {
    const loopPoint = getLoopPoint();
    if (!loopPoint) return;

    while (virtualScrollLeft >= loopPoint) {
      virtualScrollLeft -= loopPoint;
    }

    while (virtualScrollLeft < 0) {
      virtualScrollLeft += loopPoint;
    }

    syncScroll();
  };

  const autoScroll = (timestamp) => {
    if (lastTimestamp === null) {
      lastTimestamp = timestamp;
    }

    const delta = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    if (!autoScrollPaused && !isDragging) {
      virtualScrollLeft += (pxPerSecond * delta) / 1000;
      normalizeScroll();
    }

    requestAnimationFrame(autoScroll);
  };

  const pointerDown = (clientX) => {
    isDragging = true;
    autoScrollPaused = true;
    conveyor.classList.add('is-dragging');
    startX = clientX;
    startScrollLeft = virtualScrollLeft;
  };

  const pointerMove = (clientX) => {
    if (!isDragging) return;
    const walk = clientX - startX;
    virtualScrollLeft = startScrollLeft - walk;
    normalizeScroll();
  };

  const pointerUp = () => {
    if (!isDragging) return;
    isDragging = false;
    conveyor.classList.remove('is-dragging');
    setTimeout(() => {
      autoScrollPaused = false;
      lastTimestamp = null;
    }, 250);
  };

  conveyor.addEventListener('mousedown', (event) => {
    event.preventDefault();
    pointerDown(event.pageX);
  });

  window.addEventListener('mousemove', (event) => {
    if (!isDragging) return;
    event.preventDefault();
    pointerMove(event.pageX);
  });

  window.addEventListener('mouseup', pointerUp);

  conveyor.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) return;
    pointerDown(event.touches[0].pageX);
  }, { passive: true });

  conveyor.addEventListener('touchmove', (event) => {
    if (!isDragging || event.touches.length !== 1) return;
    pointerMove(event.touches[0].pageX);
  }, { passive: true });

  conveyor.addEventListener('touchend', pointerUp);
  conveyor.addEventListener('touchcancel', pointerUp);

  row.dataset.initialized = 'true';
  requestAnimationFrame(autoScroll);
});
