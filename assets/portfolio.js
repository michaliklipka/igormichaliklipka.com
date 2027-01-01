const header = document.querySelector('header');
const contact = document.querySelector('.contact');
function syncHeader() {
  header.classList.toggle('floating', window.scrollY > 0);
}
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });
window.addEventListener('pageshow', syncHeader);
if (contact) {
  const observer = new IntersectionObserver(([entry]) => {
    header.classList.toggle('at-contact', entry.isIntersecting);
  });
  observer.observe(contact.querySelector('.scheduler'));

  const booking = contact.querySelector('.booking-window');
  const schedule = booking.querySelector('iframe');
  // Google opens the guest form inside its own document.
  window.addEventListener('blur', () => {
    requestAnimationFrame(() => {
      if (document.activeElement === schedule) booking.classList.add('is-active');
    });
  });
  window.addEventListener('focus', () => {
    booking.classList.remove('is-active');
    booking.scrollTop = 0;
  });
}

const root = document.documentElement;
const toggle = document.getElementById('theme');
function updateLabel() {
  toggle.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
}
toggle.hidden = false;
updateLabel();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateLabel();
  try { localStorage.setItem('igor-portfolio-theme', root.dataset.theme); } catch {}
});
document.getElementById('year').textContent = new Date().getFullYear();

const clock = document.getElementById('clock');
if (clock) {
  const editingYears = document.getElementById('editing-years');
  const timeZone = 'Europe/Warsaw';
  const date = new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric' });
  const time = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' });
  function tick() {
    const now = new Date();
    const [day, month, year] = date.format(now).split('/').map(Number);
    const beforeBirthday = month < 9 || (month === 9 && day < 23);
    const yearsOld = year - 2005 - (beforeBirthday ? 1 : 0);
    editingYears.textContent = (yearsOld - 14) + '+';
    clock.textContent = time.format(now);
  }
  tick();
  setInterval(tick, 1000);
}

const filters = document.querySelector('.filters');
if (filters) {
  const cards = [...document.querySelectorAll('.card')];
  const buttons = filters.querySelectorAll('button');
  buttons.forEach(button => button.addEventListener('click', () => {
    const category = button.textContent;
    cards.forEach(card => {
      card.hidden = category !== 'All' && !card.dataset.categories.split(' ').includes(category);
    });
    buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
  }));
  filters.hidden = false;
}

const vslLink = document.querySelector('[aria-controls="vsl-player"]');
const player = document.getElementById('vsl-player');
if (vslLink && player?.showModal) {
  const video = player.querySelector('video');
  vslLink.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    player.showModal();
    video.src = vslLink.href;
    video.play().catch(() => { /* Native controls allow manual playback. */ });
  });
  player.addEventListener('click', event => {
    if (event.target === player) player.close();
  });
  player.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
}
