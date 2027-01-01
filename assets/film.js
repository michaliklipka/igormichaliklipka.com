// Keep all four projects represented in the first three strips on mobile.
const film = document.querySelector('.film');
const strips = [
  ['whop-store', 'dg-ai-conscious', 'revive-aisle', 'revive-cars', 'tne-abud', 'dg-earth', 'revive-phone'],
  ['revive-planet', 'whop-logo', 'tne-rena', 'dg-host', 'revive-look', 'tne-logo', 'revive-flight'],
  ['revive-cubicles', 'tne-louisa', 'revive-buy', 'revive-mark', 'dg-julian', 'whop-shirt', 'revive-night'],
  ['dg-mountain', 'revive-eye', 'dg-robert-pape', 'tne-guest', 'whop-fintech', 'tne-studio', 'revive-cash'],
  ['whop-build', 'dg-el-nino', 'revive-mirror', 'tne-interview', 'revive-sport', 'dg-title', 'tne-vial']
];
// Frame the guests on the left of the original episode artwork.
const portraits = { 'dg-ai-conscious': 248, 'dg-el-nino': 242, 'dg-robert-pape': 362 };
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)');
strips.forEach((frames, i) => {
  const strip = document.createElement('div');
  strip.style.setProperty('--shift', [0,-27,-12,-57,0][i] + 'cqw');
  for (const name of frames) {
    const frame = document.createElement('span');
    const still = new Image();
    still.alt = '';
    still.decoding = 'async';
    const zoom = portraits[name];
    if (zoom) {
      still.className = 'portrait';
      still.style.width = zoom + '%';
    }
    if (name === 'revive-mark' || name === 'whop-logo') still.className = 'film-logo';
    still.src = (zoom ? 'assets/' : 'assets/frames/') + name + '.jpg';
    frame.append(still);
    strip.append(frame);
  }
  film.append(strip);
});
film.parentElement.addEventListener('pointermove', event => {
  if (!motion.matches || !film.clientWidth) return;
  const bounds = film.getBoundingClientRect();
  const visible = Array.from(film.children).filter(strip => strip.clientWidth);
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  visible.forEach((strip, i) => {
    const delta = Math.abs(x - (i + .5) / visible.length);
    const strength = Math.max(0, 1 - delta * 4);
    strip.style.setProperty('--offset', (y - .5) * -120 * strength + 'px');
    strip.style.opacity = .64 + .36 * strength;
  });
});
film.parentElement.addEventListener('pointerleave', () => {
  for (const strip of film.children) {
    strip.style.removeProperty('--offset');
    strip.style.removeProperty('opacity');
  }
});
