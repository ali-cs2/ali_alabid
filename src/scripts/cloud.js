// A synthetic point set sampled from the exhibit, never survey data.
export function pointStudy(draw, reduce) {
  const canvas = document.querySelector('#twin');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const spin = document.querySelector('#spin'),
    slider = document.querySelector('#orbit');
  const ar = document.documentElement.lang === 'ar';
  let seed = 2025;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points = [];
  const add = (x, y, z, shade, normal = 0) => points.push([x, y, z, shade, normal]);
  draw('mattai', ({ x, y, z, w, d, h, tone }) => {
    // Pick all six faces in proportion to surface area.
    for (let axis = 0; axis < 3; axis++) {
      const size = [w, d, h],
        area = size[(axis + 1) % 3] * size[(axis + 2) % 3];
      for (let i = 0; i < area * 0.32; i++) {
        const pos = [random() * w, random() * d, random() * h];
        pos[axis] = size[axis] * (i % 2);
        const [a, b, c] = pos;
        if (axis === 1 && i % 2 && w === 46 && h === 47 && Math.abs(x + a) < 10 && c < 29) continue;
        if (axis === 0 && i % 2 && w === 122 && c > 6 && c < 23 && b % 13 < 6) continue;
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
  quantity.textContent = points.length.toLocaleString('en-US') + ' PTS';
  const palette = ['#e492553b', '#ff9d5b80', '#ffcb96b3', '#fff1d7d9', '#ff702fc4'];
  const groups = palette.map((_, i) => points.filter((p) => p[3] === i));
  let angle = 35,
    moving = !reduce.matches,
    frame = 0,
    visible = false,
    previous = 0;
  function render(time) {
    frame = 0;
    if (!visible) return;
    if (moving && time - previous < 32) {
      queue();
      return;
    }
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
      for (const [x, y, z, normal] of group) {
        if ((Math.abs(normal) === 1 && normal * sin < 0) || (Math.abs(normal) === 2 && normal * cos < 0))
          continue;
        const horizontal = x * cos - y * sin,
          depth = x * sin + y * cos;
        const scale = 3.54 + depth * 0.0025;
        const size = 2 + depth * 0.006;
        ctx.fillRect(500 + horizontal * scale, 450 + (0.39 * depth - 0.92 * z) * scale, size, size);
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
    spin.querySelector('span').textContent = ar ? (value ? 'إيقاف' : 'تدوير') : value ? 'Pause' : 'Rotate';
    queue();
  }
  slider.oninput = () => {
    angle = Number(slider.value);
    play(false);
  };
  slider.onpointerdown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    slider.setPointerCapture(e.pointerId);
    slider.focus({ preventScroll: true });
    play(false);
    const start = e.clientX,
      initial = angle;
    slider.onpointermove = (ev) => {
      if (!slider.hasPointerCapture(ev.pointerId)) return;
      angle = (initial + ((ev.clientX - start) * 320) / slider.clientWidth + 3600) % 360;
      slider.value = Math.round(angle);
      queue();
    };
    slider.onlostpointercapture = () => (slider.onpointermove = null);
  };
  spin.onclick = () => play(!moving);
  reduce.addEventListener('change', () => play(!reduce.matches));
  play(moving);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    queue();
  }).observe(canvas);
}
