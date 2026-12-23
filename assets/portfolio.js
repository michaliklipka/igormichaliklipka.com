const root = document.documentElement;
const toggle = document.getElementById('theme');
const label = () => { toggle.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; };
toggle.hidden = false;
label();
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  label();
  try { localStorage.setItem('igor-portfolio-theme', root.dataset.theme); } catch {}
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

if (document.querySelector('.reel')) initPortfolio();

function initPortfolio() {
  const clips = [...document.querySelectorAll('.clip')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.querySelector('dialog');
  const player = dialog.querySelector('video');
  const stage = document.querySelector('.stage');
  const feature = stage.querySelector('video');
  const playButton = stage.querySelector('.motion');
  const tabs = stage.querySelectorAll('.categories button');
  let current = 0;
  let selected = 0;
  let visible = false;
  let paused = reduced.matches;

  function setMedia(video, clip) {
    video.poster = clip.querySelector('.shot img').src;
    video.src = 'assets/reel/' + clip.dataset.id + '.mp4';
  }
  function credit(clip, name, client) {
    name.textContent = clip.querySelector('strong').textContent;
    client.textContent = clip.querySelector('small').textContent;
  }
  function openClip(index) {
    current = (index + clips.length) % clips.length;
    const clip = clips[current];
    if (!dialog.open) dialog.showModal();
    credit(clip, dialog.querySelector('strong'), dialog.querySelector('small'));
    dialog.querySelector('.count').textContent = (current + 1) + ' / ' + clips.length;
    setMedia(player, clip);
    player.play().catch(() => {});
    syncPlayback();
  }
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.querySelector('.prev').onclick = () => openClip(current - 1);
  dialog.querySelector('.next-clip').onclick = () => openClip(current + 1);
  dialog.addEventListener('keydown', event => {
    if (event.target === player) return;
    if (event.key === 'ArrowLeft') openClip(current - 1);
    if (event.key === 'ArrowRight') openClip(current + 1);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.pause();
    syncPlayback();
  });

  for (const [index, clip] of clips.entries()) {
    const video = clip.querySelector('video');
    clip.style.setProperty('--order', index);
    clip.style.setProperty('--trail', 'url("' + clip.querySelector('.shot img').src + '")');
    function stop() {
      clip.classList.remove('playing');
      video.pause();
    }
    clip.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch' || reduced.matches || dialog.open) return;
      if (!video.src) setMedia(video, clip);
      video.play().then(() => {
        if (!video.paused) clip.classList.add('playing');
      }).catch(() => {});
    });
    clip.addEventListener('pointerleave', stop);
    clip.addEventListener('click', () => { stop(); openClip(index); });
  }

  function syncPlayback() {
    if (!visible || paused || dialog.open || document.hidden) feature.pause();
    else feature.play().catch(refreshButton);
  }
  function refreshButton() {
    const action = feature.paused ? 'Play' : 'Pause';
    playButton.textContent = action;
    playButton.setAttribute('aria-label', action + ' preview');
  }
  function select(button) {
    selected = clips.findIndex(c => c.dataset.id === button.dataset.clip);
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab === button));
    stage.querySelector('.tag').textContent = button.textContent;
    credit(clips[selected], stage.querySelector('strong'), stage.querySelector('small'));
    setMedia(feature, clips[selected]);
    syncPlayback();
  }
  for (const button of tabs) button.addEventListener('click', () => select(button));
  stage.querySelector('.feature').onclick = () => openClip(selected);
  feature.addEventListener('play', refreshButton);
  feature.addEventListener('pause', refreshButton);
  playButton.onclick = () => { paused = !feature.paused; syncPlayback(); };
  document.addEventListener('visibilitychange', syncPlayback);
  select(tabs[0]);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(feature);

  const clients = document.querySelector('.clients');
  const logos = clients.querySelector('.logos');
  const originals = [...logos.children];
  function fillTrack() {
    for (const clone of logos.querySelectorAll('[aria-hidden]')) clone.remove();
    clients.classList.remove('moving');
    if (reduced.matches) return;
    clients.classList.add('moving');
    const repeats = Math.max(1, Math.ceil(clients.clientWidth / logos.scrollWidth));
    for (let i = 1; i < 2 * repeats; i++) {
      for (const logo of originals) {
        const clone = logo.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        logos.appendChild(clone);
      }
    }
  }
  window.addEventListener('load', fillTrack);
  new ResizeObserver(fillTrack).observe(clients);
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    syncPlayback();
    fillTrack();
  });
}
