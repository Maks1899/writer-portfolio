const navigation = document.querySelector('#main-nav');
const menuButton = document.querySelector('.menu-toggle');
const mobileLayout = window.matchMedia('(max-width: 42rem)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
  navigation.hidden = mobileLayout.matches && !open;
}

function syncMenu() {
  const focusWasInNav = navigation.contains(document.activeElement);
  const menuHadFocus = document.activeElement === menuButton;
  menuButton.hidden = !mobileLayout.matches;
  setMenu(false);
  if (mobileLayout.matches && focusWasInNav) {
    menuButton.focus();
  } else if (!mobileLayout.matches && menuHadFocus) {
    navigation.querySelector('a').focus();
  }
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!mobileLayout.matches || !link) return;
  const destination = document.querySelector(link.hash);
  if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
  destination.focus({ preventScroll: true });
  setMenu(false);
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
    event.preventDefault();
  }
});

mobileLayout.addEventListener('change', syncMenu);
syncMenu();

const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button')];
const cards = [...document.querySelectorAll('.work-card')];

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('[data-filter]');
  if (!selected) return;
  let visible = 0;
  for (const card of cards) {
    card.hidden = selected.dataset.filter !== 'all' && card.dataset.category !== selected.dataset.filter;
    if (!card.hidden) visible += 1;
  }
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  document.querySelector('#filter-status').textContent = `${visible} works shown. Filter: ${selected.textContent}.`;
});
filters.hidden = false;

const dialog = document.querySelector('#work-dialog');

if (typeof dialog.showModal === 'function') {
  document.querySelector('.works-grid').addEventListener('click', (event) => {
    const summary = event.target.closest('.work-details summary');
    if (!summary) return;

    event.preventDefault();
    const card = summary.closest('.work-card');
    document.querySelector('#dialog-genre').textContent = card.querySelector('.eyebrow').textContent;
    document.querySelector('#dialog-title').textContent = card.querySelector('h3').textContent;
    const detail = card.querySelector('.detail-content');
    document.querySelector('#dialog-content').replaceChildren(...[...detail.children].map((node) => node.cloneNode(true)));
    summary.focus({ preventScroll: true });
    dialog.showModal();
  });

  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
}

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const messageFields = [
  [form.querySelector('#name'), 'Enter your name.'],
  [form.querySelector('#message'), 'Enter a message.'],
];

function validateTextFields() {
  for (const [field, error] of messageFields) {
    field.setCustomValidity(field.value && !field.value.trim() ? error : '');
  }
}

form.addEventListener('input', () => {
  validateTextFields();
  formStatus.textContent = '';
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  validateTextFields();
  if (!form.reportValidity()) return;
  formStatus.textContent = 'Form check complete. No message was sent or stored.';
});
form.hidden = false;

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    observer.observe(element);
  }
}
