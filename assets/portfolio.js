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
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit'
  });
  function tick() {
    clock.textContent = formatter.format(new Date());
  }
  tick();
  setInterval(tick, 1000);
}

const compare = document.querySelector('.compare');
if (compare) {
  const slider = compare.querySelector('input');
  function reveal() {
    compare.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '% original shot');
    compare.querySelector('.before').hidden = slider.value < 20;
    compare.querySelector('.after').hidden = slider.value > 80;
  }
  compare.parentElement.querySelectorAll('[hidden]').forEach(el => el.hidden = false);
  slider.addEventListener('input', reveal);
  reveal();
}

const filters = document.querySelector('.filters');
if (filters) {
  const cards = [...document.querySelectorAll('.card')];
  const more = document.querySelector('.more');
  const buttons = filters.querySelectorAll('button');
  const limit = 6;
  function show(category, expanded = false) {
    cards.forEach((card, i) => {
      card.hidden = category === 'All' ? i >= limit && !expanded : category !== card.dataset.category;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', button.textContent === category));
    more.hidden = category !== 'All' || expanded || cards.length <= limit;
  }
  buttons.forEach(button => button.addEventListener('click', () => show(button.textContent)));
  more.addEventListener('click', () => {
    show('All', true);
    cards[limit].focus({preventScroll: true});
  });
  filters.hidden = false;
  show('All');
}

const dialog = document.querySelector('dialog');
if (dialog) {
  const reel = document.querySelector('.reel');
  const clips = [...document.querySelectorAll('.clip')];
  const player = dialog.querySelector('video');
  let current = 0;
  // Chapter boundaries in the silent, 24 fps reel, in card order.
  const starts = [0, 122, 180, 338, 513, 608, 767].map(frame => frame / 24);
  let continuous = false;
  function describe(index) {
    current = index;
    const clip = clips[current];
    dialog.querySelector('#clip-name').textContent = clip.querySelector('.title').textContent;
    dialog.querySelector('#description').textContent = clip.dataset.description;
    dialog.querySelector('#counter').textContent = 'Silent ' + (continuous ? 'reel' : 'excerpt') + ' · ' + (current + 1) + ' / ' + clips.length;
  }
  function play(index) {
    describe((index + clips.length) % clips.length);
    const clip = clips[current];
    player.poster = clip.querySelector('img').src;
    if (continuous && dialog.open) {
      player.currentTime = starts[current];
    } else {
      player.src = continuous ? 'assets/showreel.mp4' : clip.href;
    }
    player.loop = !continuous;
    if (!dialog.open) dialog.showModal();
    player.play().catch(() => { /* Native controls remain available. */ });
  }
  clips.forEach((clip, index) => clip.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    continuous = false;
    play(index);
  }));
  reel.hidden = false;
  reel.addEventListener('click', () => {
    continuous = true;
    play(0);
  });
  player.addEventListener('timeupdate', () => {
    if (!continuous || !dialog.open) return;
    const index = starts.findLastIndex(time => time <= player.currentTime);
    if (index >= 0 && current !== index) describe(index);
  });
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.querySelector('.prev').onclick = () => play(current - 1);
  dialog.querySelector('.next-clip').onclick = () => play(current + 1);
  dialog.addEventListener('keydown', event => {
    if (event.target === player) return;
    if (event.key === 'ArrowLeft') play(current - 1);
    if (event.key === 'ArrowRight') play(current + 1);
  });
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
  });
}
