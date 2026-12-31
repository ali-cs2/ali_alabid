// The engraving is the source of the sampled relief. All representations
// are in image coordinates, including when CSS mirrors the plate for RTL.
export function renderPlate(image, mode, width, full = false) {
  const plate = document.createElement('canvas');
  const scale = image.naturalHeight / image.naturalWidth;
  const height = Math.round(width * scale);
  plate.width = width;
  plate.height = height;
  const ctx = plate.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw Error('Canvas unavailable');
  ctx.drawImage(image, 0, 0, width, height);
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const at = (x, y) =>
    4 * (Math.min(height - 1, Math.max(0, y | 0)) * width + Math.min(width - 1, Math.max(0, x | 0)));
  let seed = 712;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = full ? '#201f1d' : '#fbf3ea';
  ctx.fillRect(0, 0, width, height);
  if (mode === 'points') {
    const step = full ? 3.3 : 2.65;
    for (let y = 1; y < height; y += step)
      for (let x = 0; x < width; x += step) {
        const u = x + rand() * 2,
          v = y + rand() * 2,
          i = at(u, v);
        const strength = full ? pixels[i] / 255 : Math.max(0, (236 - pixels[i + 1]) / 205);
        if (strength < 0.05) continue;
        const radius = 0.5 + strength * 1.8;
        ctx.globalAlpha = Math.min(1, 0.15 + strength * 1.3);
        ctx.fillStyle = full ? '#ffe3b8' : rand() < 0.09 ? '#b14321' : '#2c211a';
        ctx.fillRect(u, v, radius, radius);
      }
  } else {
    // Project an irregular triangular lattice through the print's luminance.
    const step = width / 174;
    const triangle = (a, b, c) => {
      const d = (a.d + b.d + c.d) / 3;
      if (d < 0.04) return;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(116,47,24,' + d * 0.68 + ')';
      ctx.fill();
      ctx.strokeStyle = 'rgba(67,36,18,' + Math.min(d * 1.45, 0.86) + ')';
      ctx.stroke();
    };
    ctx.lineWidth = width / 1950;
    let prev = [];
    for (let j = 0; j <= height / step + 2; j++) {
      const row = [];
      for (let i = 0; i <= 176; i++) {
        const x = (i + (j % 2) * 0.5 + rand() * 0.45 - 0.7) * step,
          y = (j + rand() * 0.48 - 0.15) * step;
        const d = Math.max(0, (231 - pixels[at(x, y) + 1]) / 207);
        const a = { x, y: y - d * step * 0.9, d };
        row.push(a);
        if (i && j) {
          triangle(row[i - 1], a, prev[i - (j % 2)]);
          triangle(prev[i - 1], prev[i], row[i - 1 + (j % 2)]);
        }
      }
      prev = row;
    }
  }
  if (!full) {
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'destination-in';
    const gradient = ctx.createLinearGradient(width * 0.43, 0, width * 0.56, 0);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(1, 'black');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }
  return plate;
}

export function instrument() {
  const root = document.querySelector('.plate');
  const image = root.querySelector('img'),
    canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const buttons = [...document.querySelectorAll('[data-mode]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fallback = () => {
    canvas.hidden = true;
    document.querySelector('.mode-bar').hidden = true;
  };
  if (!ctx) return fallback();
  let mode = 'relief',
    frame = 0,
    raf = 0,
    cache = {},
    ready = false;
  function layer(name) {
    return (cache[name] ??= renderPlate(image, name, canvas.width));
  }
  function stamp(name) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (name !== 'relief') ctx.drawImage(layer(name), 0, 0);
  }
  function prepare() {
    if (ready) return;
    canvas.width = innerWidth < 800 ? 1152 : 1740;
    canvas.height = canvas.width / 2;
    ready = true;
  }
  function select(next) {
    if (!ready) {
      image
        .decode()
        .then(() => {
          prepare();
          select(next);
        })
        .catch(fallback);
      return;
    }
    cancelAnimationFrame(frame);
    cancelAnimationFrame(raf);
    raf = frame = 0;
    const old = mode;
    mode = next;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === next)));
    try {
      if (next !== 'relief') layer(next);
      if (reduced.matches || old === next) return stamp(next);
      const start = performance.now();
      function wipe(now) {
        const progress = Math.max(0, Math.min(1, (now - start) / 650));
        const x = canvas.width * (1 - 0.61 * (1 - progress) ** 3);
        stamp(old);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, x, canvas.height);
        ctx.clip();
        stamp(next);
        ctx.restore();
        if (progress < 1) {
          ctx.fillStyle = '#b94426';
          ctx.fillRect(x, 0, 1.5, canvas.height);
          frame = requestAnimationFrame(wipe);
        } else frame = 0;
      }
      frame = requestAnimationFrame(wipe);
    } catch {
      fallback();
    }
  }
  buttons.forEach((b) => (b.onclick = () => select(b.dataset.mode)));
  image.decode().then(prepare).catch(fallback);
  // Holding a fingertip or passing the pointer over the stone reveals
  // the alternate sampling, without consuming vertical touch scroll.
  let x = 0,
    y = 0;
  function inspect(event) {
    if (!ready || frame || reduced.matches) return;
    const box = canvas.getBoundingClientRect();
    const width = Math.max(box.width, box.height * 2);
    const u = 0.5 + (event.clientX - box.left - box.width / 2) / width;
    x = canvas.width * (document.dir === 'rtl' ? 1 - u : u);
    y = canvas.height * (0.5 + (event.clientY - box.top - box.height / 2) / (width / 2));
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      stamp(mode);
      if (x < canvas.width * 0.52) return;
      const r = canvas.width * 0.072;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.clip();
      try {
        stamp(mode === 'relief' ? 'points' : 'relief');
      } catch {
        fallback();
      }
      ctx.restore();
      ctx.lineWidth = 1.7;
      ctx.strokeStyle = '#ac4529';
      ctx.stroke();
    });
  }
  root.onpointermove = inspect;
  root.onpointerdown = inspect;
  root.onpointerleave = root.onpointercancel = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (!frame) stamp(mode);
  };
}
