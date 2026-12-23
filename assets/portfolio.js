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

const comparison = document.querySelector('.comparison');
if (comparison) {
  const slider = comparison.querySelector('input');
  const presets = comparison.querySelectorAll('button');
  const update = () => {
    const before = slider.valueAsNumber;
    comparison.style.setProperty('--split', before + '%');
    slider.setAttribute('aria-valuetext', before + '% original, ' + (100 - before) + '% with effects');
    for (const button of presets) {
      button.setAttribute('aria-pressed', String(button.dataset.position === slider.value));
    }
  };
  slider.addEventListener('input', update);
  for (const button of presets) {
    button.addEventListener('click', () => {
      slider.value = button.dataset.position;
      update();
    });
  }
  const original = comparison.querySelector('.original');
  const reveal = () => {
    update();
    for (const element of comparison.querySelectorAll('[hidden]')) element.hidden = false;
  };
  if (original.naturalWidth) reveal();
  else original.addEventListener('load', reveal, { once: true });
}
