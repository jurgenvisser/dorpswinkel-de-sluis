const header = document.querySelector('[data-header]');
const navToggle = document.querySelector('[data-nav-toggle]');
const navMenu = document.querySelector('[data-nav-menu]');
const todayHours = document.querySelector('[data-today-hours]');
const storeStatus = document.querySelector('[data-store-status]');
const hourRows = document.querySelectorAll('[data-day]');
const currentYear = document.querySelector('[data-current-year]');
const siteVersion = document.querySelector('[data-site-version]');
const backToTop = document.querySelector('[data-back-to-top]');

const SITE_VERSION = 'DWDS.0.0.0D';

const hoursByDay = {
  0: { label: '09:00 - 16:00', open: '09:00', close: '16:00' },
  1: { label: '08:30 - 17:30', open: '08:30', close: '17:30' },
  2: { label: '08:30 - 17:30', open: '08:30', close: '17:30' },
  3: { label: '08:30 - 17:30', open: '08:30', close: '17:30' },
  4: { label: '08:30 - 17:30', open: '08:30', close: '17:30' },
  5: { label: '08:30 - 17:30', open: '08:30', close: '17:30' },
  6: { label: '09:00 - 16:00', open: '09:00', close: '16:00' },
};

const setScrolledHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 10);
};

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const highlightToday = () => {
  const now = new Date();
  const day = now.getDay();
  const hours = hoursByDay[day];

  if (todayHours) {
    todayHours.textContent = hours.label;
  }

  if (storeStatus) {
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const isOpen = currentMinutes >= toMinutes(hours.open) && currentMinutes < toMinutes(hours.close);

    storeStatus.textContent = isOpen ? `Nu open tot ${hours.close}` : 'Momenteel gesloten';
    storeStatus.classList.toggle('is-open', isOpen);
    storeStatus.classList.toggle('is-closed', !isOpen);
  }

  hourRows.forEach((row) => {
    row.classList.toggle('is-today', Number(row.dataset.day) === day);
  });
};

const setBackToTopVisibility = () => {
  if (!backToTop) return;

  backToTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.75);
};

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

if (siteVersion) {
  siteVersion.textContent = SITE_VERSION;
}

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isOpen));
  navMenu?.classList.toggle('is-open', !isOpen);
});

navMenu?.addEventListener('click', (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navToggle?.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('is-open');
  }
});

window.addEventListener('scroll', setScrolledHeader, { passive: true });
window.addEventListener('scroll', setBackToTopVisibility, { passive: true });
setScrolledHeader();
highlightToday();
setBackToTopVisibility();
