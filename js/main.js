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