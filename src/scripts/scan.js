// Turn illuminated pixels into dots. The illustration stays visible without Canvas.
export async function scanArt(art, reduce) {
  const range = art.querySelector('input'),
    img = art.querySelector('img'),
    canvas = art.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    range.hidden = true;
    return;
  }
  await img.decode();
  const n = 1000;
  canvas.width = canvas.height = n;
  const buffer = document.createElement('canvas');
  buffer.width = buffer.height = n;
  const ink = buffer.getContext('2d', { willReadFrequently: true });
  ink.drawImage(img, 0, 0, n, n);
  const pixels = ink.getImageData(0, 0, n, n).data;
  ink.clearRect(0, 0, n, n);
  const sparks = [];
  for (let y = 1; y < n; y += 3) {
    for (let x = 1 + (y % 2); x < n; x += 3) {
      const i = (y * n + x) * 4,
        value = pixels[i] * 0.65 + pixels[i + 1] * 0.35;
      if (value < 19) continue;
      const a = Math.min(1, value / 190);
      ink.fillStyle = 'rgba(255,' + Math.round(94 + a * 54) + ',54,' + a + ')';
      ink.fillRect(x + Math.random(), y + Math.random(), 1.2 + a, 1.2 + a);
      if (x > 430 && Math.random() < 0.012)
        sparks.push([x, y, Math.random() * 6.28, Math.random() * 105 + 28]);
    }
  }
  let cursor = reduce.matches ? Number(range.value) : 92,
    target = Number(range.value),
    visible = false,
    frame,
    previous = 0;
  function paint(ms) {
    frame = 0;
    if (!visible) return;
    const dt = Math.min(ms - previous, 80);
    previous = ms;
    cursor += (target - cursor) * (reduce.matches ? 1 : 1 - Math.exp(-dt / (tour ? 400 : 52)));
    if (Math.abs(cursor - target) < 0.04) cursor = target;
    const line = (cursor * n) / 100;
    art.style.setProperty('--scan', cursor + '%');
    // Keep the original and the point field aligned while scanning.
    img.style.clipPath = 'inset(0 ' + (100 - cursor) + '% 0 0)';
    ctx.clearRect(0, 0, n, n);
    if (line < n) {
      ctx.globalAlpha = 0.08 + 0.64 * Math.min(1, cursor / 59);
      ctx.drawImage(
        img,
        (line / n) * img.naturalWidth,
        0,
        ((n - line) / n) * img.naturalWidth,
        img.naturalHeight,
        line,
        0,
        n - line,
        n,
      );
      ctx.globalAlpha = 1;
      ctx.drawImage(buffer, line, 0, n - line, n, line, 0, n - line, n);
    }
    const t = reduce.matches ? 0 : ms * 0.00034;
    ctx.fillStyle = '#ff843f';
    for (const [x, y, phase, d] of sparks) {
      const f = (t + phase) % 1;
      if (x < line) continue;
      ctx.globalAlpha = Math.sin(f * Math.PI) * 0.82;
      ctx.fillRect(x + f * d, y + Math.sin(t * 3 + phase) * 16 - f * 26, 1.9, 1.9);
    }
    ctx.globalAlpha = 1;
    if (!reduce.matches && cursor !== target) wake();
    else if (!reduce.matches && line < n) timer = window.setTimeout(wake, 42);
  }
  let timer,
    tour = !reduce.matches;
  function wake() {
    clearTimeout(timer);
    if (!frame && visible) frame = requestAnimationFrame(paint);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(art);
  range.addEventListener('input', () => {
    tour = false;
    target = Number(range.value);
    wake();
  });
  reduce.addEventListener('change', wake);
}
