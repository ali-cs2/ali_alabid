// A synthetic point set sampled from the exhibit, never survey data.
export function pointStudy(draw, reduce) {
  const canvas = document.querySelector('#twin');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.closest('figure').hidden = true;
    return;
  }
  const spin = document.querySelector('#spin'),
    slider = document.querySelector('#orbit');
  const ar = document.documentElement.lang === 'ar';
  let seed = 2025;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points = [];
  const small = matchMedia('(max-width: 740px)').matches;
  const density = small ? 0.35 : 0.61;
  const add = (x, y, z, shade, normal = 0) => points.push([x, y, z, shade, normal]);
  draw('mattai', ({ x, y, z, w, d, h, tone }) => {
    // Pick all six faces in proportion to surface area.
    for (let axis = 0; axis < 3; axis++) {
      const size = [w, d, h],
        area = size[(axis + 1) % 3] * size[(axis + 2) % 3];
      for (let i = 0; i < area * density; i++) {
        const pos = [random() * w, random() * d, random() * h];
        pos[axis] = size[axis] * (i % 2);
        const [a, b, c] = pos;
        // Cut recesses in the points on the same faces as the SVG arches.
        const front = axis === 1 && i % 2;
        if (
          front &&
          w === 46 &&
          h === 47 &&
          Math.abs(x + a) < 10 &&
          c < 22 + Math.sqrt(100 - (x + a) ** 2)
        )
          continue;
        if (
          front &&
          w === 122 &&
          (Math.abs(x + a) < 23 ||
            (c > 7 && c < 25 && [11, 26, 97, 112].some((start) => a > start - 4 && a < start + 4)))
        )
          continue;
        if (axis === 0 && i % 2 && w === 122 && c > 8 && c < 26 && (71 - b - 4) % 13 < 7) continue;
        if (axis === 2 && !(i % 2)) continue;
        add(
          x + a,
          y + b,
          z + c,
          tone === 'amber' ? 4 : axis === 2 ? 3 : axis + 1,
          (axis + 1) * (i % 2 ? 1 : -1),
        );
      }
    }
  });
  for (let i = 0; i < 5300; i++) {
    const x = random() * 206 - 103,
      y = random() * 164 - 82;
    const distance = Math.max(0, Math.abs(x) - 70, Math.abs(y) - 48);
    const height = distance * (0.5 + random() * 0.4 + 0.22 * Math.sin(x / 10)) + random() * 3;
    add(x, y, -height, random() < 0.4 ? 4 : 0);
  }
  const quantity = document.querySelector('#quantity');
  let stride = 1,
    zoom = 1;
  function updateCount() {
    const count = groups.reduce((sum, g) => sum + Math.ceil(g.length / stride), 0);
    quantity.textContent = count.toLocaleString(ar ? 'ar-IQ' : 'en-US') + (ar ? ' نقطة' : ' PTS');
  }
  const palette = ['#e492553b', '#ee985998', '#ffcf9bce', '#fff1d7ee', '#ff8039c4'];
  const groups = palette.map((_, i) => points.filter((p) => p[3] === i));
  updateCount();
  let angle = 35,
    moving = false,
    frame = 0,
    visible = false,
    previous = 0;
  function render(time) {
    frame = 0;
    if (!visible) return;

    if (moving) {
      angle = (angle + Math.min(time - previous, 80) * 0.008) % 360;
      slider.value = Math.round(angle);
    }
    previous = time;
    const a = (angle * Math.PI) / 180,
      cos = Math.cos(a),
      sin = Math.sin(a);
    ctx.clearRect(0, 0, 1000, 740);
    groups.forEach((group, i) => {
      ctx.fillStyle = palette[i];
      for (let k = 0; k < group.length; k += stride) {
        const [x, y, z, normal] = group[k];
        if (
          (Math.abs(normal) === 1 && normal * sin < 0) ||
          (Math.abs(normal) === 2 && normal * cos < 0)
        )
          continue;
        const horizontal = x * cos - y * sin,
          depth = x * sin + y * cos;
        const scale = (3.54 + depth * 0.0025) * zoom;
        const size = Math.round((2 + depth * 0.006 + (small ? 0.42 : 0)) * Math.sqrt(zoom));
        ctx.fillRect(
          Math.round(500 + horizontal * scale),
          Math.round(370 + 80 * zoom + (0.39 * depth - 0.92 * z) * scale),
          size,
          size,
        );
      }
    });
    if (moving) frame = requestAnimationFrame(render);
  }
  function queue() {
    if (!frame && visible) frame = requestAnimationFrame(render);
  }
  function play(value) {
    moving = value;
    spin.setAttribute('aria-pressed', String(value));
    spin.querySelector('span').textContent = ar
      ? value
        ? 'إيقاف'
        : 'تدوير'
      : value
        ? 'Pause'
        : 'Rotate';
    queue();
  }
  slider.oninput = () => {
    angle = Number(slider.value);
    play(false);
  };
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    slider.focus({ preventScroll: true });
    play(false);
    const start = e.clientX,
      initial = angle;
    canvas.onpointermove = (ev) => {
      if (!canvas.hasPointerCapture(ev.pointerId)) return;
      angle = (initial + ((ev.clientX - start) * 320) / canvas.clientWidth + 3600) % 360;
      slider.value = Math.round(angle);
      queue();
    };
    canvas.onlostpointercapture = () => (canvas.onpointermove = null);
  };
  const levels = document.querySelectorAll('[data-stride]');
  for (const button of levels)
    button.onclick = () => {
      stride = Number(button.dataset.stride);
      levels.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      updateCount();
      queue();
    };
  const detail = document.querySelector('#zoom');
  detail.onclick = () => {
    zoom = zoom === 1 ? 1.53 : 1;
    detail.setAttribute('aria-pressed', String(zoom !== 1));
    queue();
  };
  spin.onclick = () => play(!moving);
  reduce.addEventListener('change', () => play(false));
  slider.value = angle;
  play(moving);
  new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting;
    if (visible) queue();
  }).observe(canvas);
}
