const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navAnchors = [...document.querySelectorAll('.nav-links a')];
const sections = [...document.querySelectorAll('main section[id]')];

const savedTheme = localStorage.getItem('amirul-theme');
if (savedTheme) root.dataset.theme = savedTheme;

themeToggle?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('amirul-theme', next);
});

navToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

navAnchors.forEach(link => link.addEventListener('click', () => {
  navLinks?.classList.remove('open');
  navToggle?.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const updateActiveNav = () => {
  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 130) current = section.id;
  });
  navAnchors.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
};
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll('.interactive-card').forEach(card => {
  const activate = () => {
    const active = card.classList.toggle('is-active');
    if (card.hasAttribute('aria-expanded')) card.setAttribute('aria-expanded', String(active));
    if (card.hasAttribute('aria-pressed')) card.setAttribute('aria-pressed', String(active));
  };
  card.addEventListener('click', activate);
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activate();
    }
  });
});


// JPA Lab Inventory System screenshot gallery
(() => {
  const gallery = document.querySelector('[data-jpa-gallery]');
  if (!gallery) return;
  const slides = [
    { src: 'assets/projects/jpa-lab/dashboard.webp', label: 'Dashboard', alt: 'JPA Lab Inventory System dashboard' },
    { src: 'assets/projects/jpa-lab/manage-users.webp', label: 'Manage Users', alt: 'Manage laboratory staff users' },
    { src: 'assets/projects/jpa-lab/add-new-item.webp', label: 'Add New Item', alt: 'Add a new laboratory inventory item' },
    { src: 'assets/projects/jpa-lab/manage-reports.webp', label: 'Manage Reports', alt: 'Manage laboratory issue reports' },
    { src: 'assets/projects/jpa-lab/report-issue.webp', label: 'Report Issue', alt: 'Submit a laboratory issue report' }
  ];
  const image = gallery.querySelector('.jpa-gallery-image');
  const caption = gallery.querySelector('[data-jpa-caption]');
  const count = gallery.querySelector('[data-jpa-count]');
  const dots = [...gallery.querySelectorAll('[data-jpa-dots] button')];
  const frame = gallery.querySelector('.jpa-gallery-frame');
  let current = 0;
  let startX = 0;
  let moved = false;

  function show(index) {
    current = (index + slides.length) % slides.length;
    frame.classList.add('is-changing');
    const next = slides[current];
    const preload = new Image();
    preload.onload = () => {
      image.src = next.src;
      image.alt = next.alt;
      caption.textContent = next.label;
      count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
        dot.setAttribute('aria-current', i === current ? 'true' : 'false');
      });
      frame.classList.remove('is-changing');
    };
    preload.onerror = () => frame.classList.remove('is-changing');
    preload.src = next.src;
  }

  gallery.querySelector('.jpa-gallery-prev')?.addEventListener('click', () => show(current - 1));
  gallery.querySelector('.jpa-gallery-next')?.addEventListener('click', () => show(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

  frame.addEventListener('pointerdown', event => {
    startX = event.clientX;
    moved = false;
  });
  frame.addEventListener('pointerup', event => {
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 45) {
      moved = true;
      show(current + (delta < 0 ? 1 : -1));
    }
  });
  frame.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  show(0);
})();


// Internship IT support and hardware troubleshooting gallery
(() => {
  const gallery = document.querySelector('[data-support-gallery]');
  if (!gallery) return;
  const slides = [
    { src: 'assets/projects/it-support/cooling-fan-replacement.webp', label: 'Cooling Fan Replacement', alt: 'Laptop cooling fan replacement' },
    { src: 'assets/projects/it-support/psu-troubleshooting.webp', label: 'PSU Troubleshooting', alt: 'Desktop power supply troubleshooting' },
    { src: 'assets/projects/it-support/lcd-screen-replacement.webp', label: 'Laptop LCD Screen Replacement', alt: 'Damaged laptop display screen replacement' },
    { src: 'assets/projects/it-support/laptop-cleaning-thermal-paste.webp', label: 'Deep Cleaning & Thermal Paste', alt: 'Laptop internal cleaning and thermal paste replacement' },
    { src: 'assets/projects/it-support/printer-waste-ink-pad.webp', label: 'Printer Waste Ink Pad Replacement', alt: 'Printer waste ink pad replacement' },
    { src: 'assets/projects/it-support/keyboard-disassembly.webp', label: 'Keyboard Disassembly', alt: 'Laptop disassembly to prepare keyboard replacement' },
    { src: 'assets/projects/it-support/keyboard-soldering.webp', label: 'Keyboard Soldering & Replacement', alt: 'Laptop keyboard soldering and replacement' }
  ];
  const image = gallery.querySelector('.support-gallery-image');
  const caption = gallery.querySelector('[data-support-caption]');
  const count = gallery.querySelector('[data-support-count]');
  const dots = [...gallery.querySelectorAll('[data-support-dots] button')];
  const frame = gallery.querySelector('.support-gallery-frame');
  let current = 0, startX = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    frame.classList.add('is-changing');
    const slide = slides[current];
    const preload = new Image();
    preload.onload = () => {
      image.src = slide.src;
      image.alt = slide.alt;
      caption.textContent = slide.label;
      count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
        dot.setAttribute('aria-current', i === current ? 'true' : 'false');
      });
      frame.classList.remove('is-changing');
    };
    preload.onerror = () => frame.classList.remove('is-changing');
    preload.src = slide.src;
  }
  gallery.querySelector('.support-gallery-prev')?.addEventListener('click', () => show(current - 1));
  gallery.querySelector('.support-gallery-next')?.addEventListener('click', () => show(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  frame.addEventListener('pointerdown', e => { startX = e.clientX; });
  frame.addEventListener('pointerup', e => {
    const delta = e.clientX - startX;
    if (Math.abs(delta) > 45) show(current + (delta < 0 ? 1 : -1));
  });
  frame.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  show(0);
})();
