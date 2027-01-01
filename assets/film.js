// Each column is a sequence of frames from one of the featured edits.
const film = document.querySelector('.film');
const strips = [
  ['investor', [.55,.41,.27,.25,.25,.21]],
  ['rena', [.24,.5,.21,.17,.77,.78]],
  ['prosperity', [.5,.55,.72,.77,.76,.76]],
  ['abud', [.11,.43,.48,.65,.56,.25]],
  ['orbit', [.05,.06,.5,.94,.94,.5]]
];
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)');
strips.forEach(([name, positions], i) => {
  const strip = document.createElement('div');
  strip.style.setProperty('--shift', [-25,-52,-12,-68,-35][i] + 'cqw');
  for (let frame = 0; frame < 8; frame++) {
    const index = (frame + [1,5,1,1,4][i]) % positions.length;
    const still = new Image();
    still.src = 'assets/frames/' + name + index + '.jpg';
    still.alt = '';
    still.style.objectPosition = positions[index] * 100 + '% center';
    strip.append(still);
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
