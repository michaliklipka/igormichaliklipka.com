const root = document.documentElement;
const toggle = document.getElementById('theme');
const label = () => { toggle.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; };
toggle.hidden = false;
label();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  label();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});
const clock = document.getElementById('clock');
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', second: '2-digit'
});
function tick() { clock.textContent = formatter.format(new Date()); }
if (clock) {
  tick();
  setInterval(tick, 1000);
}
document.getElementById('year').textContent = new Date().getFullYear();
