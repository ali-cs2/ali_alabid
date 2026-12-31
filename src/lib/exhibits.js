import { slabOf, solidSvg, sideMatrix, topMatrix } from './iso.mjs';

// Each exhibit sits on the same bench. Coordinates are in model space, Z upwards.
// The three independently addressable assemblies move on the projected Z axis.
export function draw(id, record) {
  const projection = { origin: [300, id === 'signal' ? 329 : 301], scale: 1.35, azimuth: 53, elevation: 26 };
  const parts = ['', '', ''];
  let index = 0;
  const add = (markup) => {
    parts[index] += markup;
  };
  function box(x, y, z, w, d, h, tone = '', r = 1.1) {
    if (record) {
      if (z >= 0) record({ x, y, z, w, d, h, tone });
      return;
    }
    const plan = { x, y, w, d, r };
    add(solidSvg(slabOf(plan, z, h, projection, 4, Math.min(0.65, h / 3)), { className: tone }));
  }
  const face = (x, y, z, content, side = 'left') =>
    add(
      '<g transform="' +
        (side === 'top' ? topMatrix([x, y], z, projection) : sideMatrix([x, y], z, projection, side)) +
        '">' +
        content +
        '</g>',
    );
  const dot = (x, y, r, fill = '#191919') =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>';
  const rect = (x, y, w, h, fill = '#171717', r = 0.5) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="' +
    r +
    '" fill="' +
    fill +
    '"/>';
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const hot = '#ff803f',
    steel = '#cbc8bc',
    dark = '#252321';
  // Vibration feet, two-piece enclosure, gasket, recessed fasteners and vents.
  for (const x of [-78, 64])
    for (const y of [-53, 39]) {
      box(x, y, -19, 14, 14, 5, 'dark', 3);
      box(x, y, -14, 14, 14, 2, 'steel', 3);
    }
  box(-90, -65, -12, 180, 130, 8, 'dark', 7);
  box(-89, -64, -4, 178, 128, 1, 'amber', 6);
  box(-90, -65, -3, 180, 130, 3, '', 7);
  face(0, 0, 0, rect(-86, -61, 172, 122, 'none', 5) + rect(-84, -59, 168, 118, 'none', 4), 'top');
  for (const x of [-78, 78])
    for (const y of [-53, 53]) face(x, y, 0, dot(0, 0, 2.6) + rect(-1.6, -0.3, 3.2, 0.6, steel), 'top');
  face(
    90,
    2,
    -5,
    repeat(10, (i) => rect(i * 4, 0, 2, 5)),
    'right',
  );
  face(
    -78,
    65,
    -5,
    rect(0, 0, 29, 5) +
      repeat(3, (i) => rect(2 + i * 8, 1, 6, 2.6, i === 0 ? hot : steel)) +
      dot(151, 2, 1.8, hot),
  );
  function arch(x, y, z, w, h, side = 'left') {
    const r = w / 2;
    face(
      x,
      y,
      z,
      '<path d="M0 0v-' +
        (h - r) +
        'a' +
        r +
        ' ' +
        r +
        ' 0 0 1 ' +
        w +
        ' 0V0Z" fill="#25221f" stroke="#c6b298"/>' +
        rect(1, -h + r, w - 2, 1, hot),
      side,
    );
  }

  if (id === 'mattai') {
    box(-70, -48, 0, 140, 96, 5, 'stone', 2);
    box(-19, 48, 0, 38, 8, 2, 'stone');
    box(-19, 43, 2, 38, 9, 3, 'stone');
    index = 1;
    box(-61, -38, 5, 122, 71, 34, 'stone');
    face(
      61,
      33,
      39,
      repeat(6, (i) => rect(0, 3 + i * 5, 71, 0.24, '#82705e')),
      'right',
    );
    for (let i = 0; i < 5; i++) arch(61, 29 - i * 13, 13, 7, 19, 'right');
    for (const x of [-54, -39, 32, 47]) arch(x, 33, 12, 8, 20);
    box(-23, -38, 39, 46, 71, 13, 'stone');
    box(-23, 33, 5, 46, 10, 47, 'stone');
    arch(-10, 43, 5, 20, 32);
    for (const x of [-21, 15]) box(x, 43, 5, 6, 3, 36, 'steel');
    box(-23, 43, 41, 46, 4, 3, 'steel');
    face(0, 43, 41, dot(0, 2, 1.5, hot));
    index = 2;
    for (const x of [-63, 23]) {
      box(x, -40, 39, 40, 75, 3, 'steel');
      box(x, -40, 42, 40, 3, 4, 'stone');
      box(x, 32, 42, 40, 3, 4, 'stone');
      box(x < 0 ? x : x + 37, -37, 42, 3, 69, 4, 'stone');
    }
    box(-25, -40, 52, 50, 85, 4, 'steel');
    box(-15, 7, 56, 30, 29, 3, 'stone');
    for (const x of [-13, 8]) for (const y of [9, 29]) box(x, y, 59, 5, 5, 19, 'stone');
    box(-15, 7, 78, 30, 29, 3, 'steel');
    box(-12, 10, 81, 24, 23, 4, 'stone');
    box(-8, 14, 85, 16, 15, 4, 'stone');
    box(-1, 21, 89, 2, 2, 15, 'amber');
    box(-5, 21, 98, 4, 2, 2, 'amber');
    box(1, 21, 98, 4, 2, 2, 'amber');
  } else if (id === 'signal') {
    box(-55, -36, 0, 110, 72, 3, 'dark');
    face(
      0,
      0,
      3,
      repeat(
        7,
        (i) =>
          rect(-50, -27 + i * 8, 100, 1, '#bb794b') +
          dot(-50, -26.5 + i * 8, 1.4, hot) +
          dot(50, -26.5 + i * 8, 1.4, hot),
      ),
      'top',
    );
    for (const x of [-43, 25]) box(x, -16, 3, 18, 32, 3, 'dark');
    box(-16, -15, 3, 32, 30, 5, 'steel');
    box(-10, -9, 8, 20, 18, 21);
    index = 1;
    box(-28, -13, 29, 56, 26, 93, 'dark', 4);
    box(-23, 13, 32, 46, 4, 87, '', 1);
    for (let i = 0; i < 3; i++) {
      const z = 48 + 28 * i;
      face(
        0,
        17,
        z,
        dot(0, 0, 12) +
          dot(0, 0, 9, i === 2 ? hot : '#46443f') +
          repeat(5, (j) => rect(-6, -5 + j * 2.5, 12, 0.45, '#ffffff50')),
      );
      box(-14, 17, z + 11, 28, 10, 2, 'dark');
    }
    face(
      28,
      10,
      113,
      repeat(7, (i) => rect(0, i * 3, 18, 1)),
      'right',
    );
    index = 2;
    box(-8, -7, 122, 16, 14, 7);
    box(-17, -14, 129, 34, 31, 15, 'steel');
    face(0, 17, 136.5, rect(-15, -6, 30, 12) + dot(0, 0, 5, hot) + dot(0, 0, 3) + dot(1, -1, 1, steel));
    box(-18, -15, 144, 36, 36, 2, 'dark');
  } else if (id === 'library') {
    box(-60, -44, 0, 120, 88, 5, 'dark', 5);
    index = 1;
    box(-62, -46, 5, 124, 92, 7, '', 6);
    box(-59, -43, 12, 118, 86, 3, 'dark', 5);
    face(
      0,
      0,
      15,
      repeat(6, (i) => rect(-54 + i * 3, -38 + i * 3, 108 - 6 * i, 76 - 6 * i, 'none', 6)),
      'top',
    );
    face(-54, 46, 11, rect(0, 0, 21, 3, hot) + repeat(6, (i) => rect(80 + i * 5, 0, 2, 4)));
    index = 2;
    for (let i = 0; i < 3; i++) {
      const x = -50 + 4 * i,
        y = -32 + i * 2,
        z = 15 + i * 18,
        w = 108 - i * 8,
        d = 74 - i * 4,
        tone = ['', 'amber', 'steel'][i];
      box(x, y, z, w, d, 2, tone);
      box(x + 2, y + 2, z + 2, w - 4, d - 4, 14, 'stone');
      face(
        x + 2,
        y + d - 2,
        z + 15,
        repeat(6, (j) => rect(0, j * 2, w - 4, 0.4, '#57493e')),
      );
      box(x, y + d - 2, z + 2, w, 2, 14, tone);
      face(
        x,
        y + d,
        z + 16,
        rect(8, 0, 2, 14, steel) + rect(w - 10, 0, 2, 14, steel) + rect(18, 4, w / 2, 6, dark),
      );
      box(x, y, z + 16, w, d, 2, tone);
    }
    face(
      0,
      0,
      69,
      rect(-26, -15, 52, 20, dark) + rect(-20, -9, 40, 2, hot) + rect(-20, -4, 26, 2, steel),
      'top',
    );
  } else if (id === 'camera') {
    box(-47, -20, 0, 94, 40, 5, 'dark');
    box(-25, -14, 5, 50, 28, 11);
    index = 1;
    box(-64, -27, 16, 128, 53, 58, '', 6);
    box(-64, -27, 74, 128, 53, 9, 'steel', 6);
    box(-62, 26, 17, 24, 8, 55, 'dark', 3);
    face(
      -60,
      34,
      68,
      repeat(7, (i) => rect(i * 3, 0, 1, 45, '#514e4a')),
    );
    face(
      10,
      26,
      46,
      dot(0, 0, 27, dark) +
        dot(0, 0, 24, steel) +
        dot(0, 0, 22) +
        dot(0, 0, 18, hot) +
        dot(0, 0, 16) +
        dot(0, 0, 12, '#32373a') +
        dot(0, 0, 9) +
        dot(-4, -4, 3, steel) +
        dot(42, -11, 2, hot),
    );
    face(64, 12, 67, rect(0, 0, 24, 32) + rect(3, 6, 18, 4, steel) + rect(3, 15, 18, 4, steel), 'right');
    index = 2;
    box(-13, -18, 83, 45, 38, 13, 'dark');
    box(-8, -14, 96, 35, 30, 5);
    face(9, 20, 90, rect(-15, -5, 30, 10, steel) + rect(-11, -4, 22, 8));
    box(-51, -8, 83, 23, 22, 5, '', 5);
    box(-48, -5, 88, 17, 16, 4, 'amber', 4);
    box(39, -7, 83, 17, 16, 8, 'dark', 5);
    face(
      39,
      9,
      91,
      repeat(5, (i) => rect(i * 2 + 4, 0, 0.6, 8, steel)),
    );
  } else if (id === 'city') {
    box(-70, -48, 0, 140, 96, 4, 'dark');
    face(
      0,
      0,
      4,
      rect(-14, -48, 26, 96, '#9c592e') +
        rect(-70, -4, 140, 8, '#858077') +
        repeat(12, (i) => rect(-67 + i * 11, -0.6, 5, 1.2, steel)),
      'top',
    );
    index = 1;
    for (const x of [-64, -40, 19, 42])
      for (const y of [-39, 11]) {
        const h = (Math.abs(x * 3 + y) % 32) + 12;
        box(x, y, 4, 19, 27, h, 'stone');
        face(
          x,
          y + 27,
          h + 1,
          repeat(Math.floor(h / 6), (i) => rect(3, i * 6, 4, 3) + rect(11, i * 6, 4, 3)),
        );
        box(x - 1, y - 1, 4 + h, 21, 29, 2, 'steel');
      }
    box(-17, -5, 4, 34, 10, 4, 'steel');
    index = 2;
    face(
      0,
      0,
      8,
      '<path fill="#ff7238" stroke="#ffd5ae" d="M0 0Q-26 -38 -26 -58a26 26 0 1 1 52 0Q26 -38 0 0Z"/>' +
        dot(0, -58, 12) +
        dot(0, -58, 6, steel),
    );
  } else if (id === 'film') {
    box(-57, -17, 0, 114, 34, 8, 'dark');
    box(-54, -7, 8, 108, 14, 6);
    index = 1;
    box(-64, -6, 14, 128, 12, 68, 'dark');
    face(
      0,
      6,
      82,
      rect(-59, 5, 118, 58, 'none') +
        repeat(3, (i) => rect(-59, 19 + i * 14, 118, 0.7, steel)) +
        rect(-21, 5, 1, 14, steel) +
        rect(21, 5, 1, 14, steel) +
        repeat(4, (i) => rect(-53, 10 + 14 * i, 22, 3, hot)),
    );
    for (let i = 0; i < 2; i++) {
      index = i + 1;
      box(-64, -6, 82 + i * 16, 128, 12, 16, i ? 'amber' : '');
      face(
        -64,
        6,
        98 + i * 16,
        repeat(6, (j) => '<path d="M' + (4 + j * 20) + ' 0h10l6 16h-10Z" fill="' + steel + '"/>'),
      );
    }
    face(
      -64,
      6,
      114,
      rect(0, 0, 19, 16) + dot(4, 4, 1.6, steel) + dot(4, 12, 1.6, steel) + dot(14, 8, 1.6, steel),
    );
  }
  return (
    '<svg viewBox="0 -6 600 534" xmlns="http://www.w3.org/2000/svg"><g class="rig">' +
    parts.map((p, i) => '<g class="assembly" data-layer="' + i + '">' + p + '</g>').join('') +
    '</g></svg>'
  );
}
