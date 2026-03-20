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

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

if (sections.length && navLinks.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach((section) => observer.observe(section));
}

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
    event.preventDefault();

    if (contactForm.checkValidity()) {
      formStatus.textContent = 'Form demo ready. Connect this to FormSubmit or another backend before deployment.';
      contactForm.reset();
    } else {
      formStatus.textContent = 'Please complete all required fields first.';
      contactForm.reportValidity();
    }
  });
}

document.querySelectorAll('.conveyor-row').forEach((row) => {
  if (row.dataset.cloned === 'true') return;

  const items = [...row.children];

  items.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');

    clone.querySelectorAll('a, button, input, textarea, select').forEach((el) => {
      el.tabIndex = -1;
    });

    row.appendChild(clone);
  });

  row.dataset.cloned = 'true';
});

document.querySelectorAll('.conveyor').forEach((conveyor) => {
  const row = conveyor.querySelector('.conveyor-row');
  if (!row) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gapValue = parseFloat(getComputedStyle(row).gap) || 0;

  if (row.dataset.prepared !== 'true') {
    const originalItems = [...row.children];
    const originalWidth = originalItems.reduce((total, item) => {
      return total + item.getBoundingClientRect().width;
    }, 0) + (gapValue * Math.max(originalItems.length - 1, 0));

    // Distance from the start of group 1 to the start of group 2
    const loopPoint = originalWidth + gapValue;

    // Clone enough copies so the conveyor has plenty of overflow on wide screens
    for (let copyIndex = 0; copyIndex < 4; copyIndex += 1) {
      originalItems.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');

        clone.querySelectorAll('a, button, input, textarea, select').forEach((el) => {
          el.tabIndex = -1;
        });

        row.appendChild(clone);
      });
    }

    row.dataset.loopPoint = String(loopPoint);
    row.dataset.prepared = 'true';
  }

  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let autoScrollPaused = false;
  const speed = 0.45;
  const getLoopPoint = () => parseFloat(row.dataset.loopPoint || '0');

  const normalizeScroll = () => {
    const loopPoint = getLoopPoint();
    if (!loopPoint) return;

    if (conveyor.scrollLeft >= loopPoint) {
      conveyor.scrollLeft -= loopPoint;
    } else if (conveyor.scrollLeft < 0) {
      conveyor.scrollLeft += loopPoint;
    }
  };

  const autoScroll = () => {
    if (!autoScrollPaused && !isDragging && !prefersReducedMotion) {
      conveyor.scrollLeft += speed;
      normalizeScroll();
    }
    requestAnimationFrame(autoScroll);
  };

  const pointerDown = (clientX) => {
    isDragging = true;
    autoScrollPaused = true;
    conveyor.classList.add('is-dragging');
    startX = clientX;
    startScrollLeft = conveyor.scrollLeft;
  };

  const pointerMove = (clientX) => {
    if (!isDragging) return;
    const walk = clientX - startX;
    conveyor.scrollLeft = startScrollLeft - walk;
    normalizeScroll();
  };

  const pointerUp = () => {
    if (!isDragging) return;
    isDragging = false;
    conveyor.classList.remove('is-dragging');
    setTimeout(() => {
      autoScrollPaused = false;
    }, 350);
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

  if (!prefersReducedMotion) {
    requestAnimationFrame(autoScroll);
  }
});