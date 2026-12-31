import { renderPlate } from './instrument';
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const t = (en, ar) => (document.documentElement.lang === 'ar' ? ar : en);
const entries = all('[data-entry]'),
  tabs = all('[data-project]'),
  demos = all('[data-demo]');
const panels = all('.controls');
const model = $('#model'),
  assembly = $('#mechanism'),
  slider = $('#separate');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;
const pressed = (list, index) =>
  list.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));

function choose(index) {
  const next = (index + tabs.length) % tabs.length;
  if (next === current) return;
  if (current === 1) resetCycle();
  const initialSelection = current === -1;
  current = next;
  document.body.dataset.project = tabs[next].dataset.project;
  if (!initialSelection) {
    const url = new URL(location.href);
    url.searchParams.set('project', document.body.dataset.project);
    url.hash = 'work';
    history.replaceState(null, '', url);
    dispatchEvent(new Event('projectchange'));
  }
  pressed(tabs, next);
  entries.forEach((el, i) => {
    el.hidden = panels[i].hidden = demos[i].hidden = i !== next;
  });
  $('#counter').textContent = '0' + (next + 1) + ' / 06';
  $('.index select').value = next;
  closeAssembly();
  if (!motion.matches) {
    for (const el of [entries[next], demos[next]])
      el.animate?.(
        [
          { opacity: 0.5, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 330, easing: 'ease-out' },
      );
  }
}
const initial = new URLSearchParams(location.search).get('project');
choose(
  Math.max(
    0,
    tabs.findIndex((b) => b.dataset.project === initial),
  ),
);
tabs.forEach((b, i) => (b.onclick = () => choose(i)));
$('#previous').onclick = () => choose(current - 1);
$('#next').onclick = () => choose(current + 1);
$('.index select').onchange = (e) => choose(Number(e.target.value));

function closeAssembly() {
  assembly.hidden = true;
  demos[current].hidden = false;
  panels[current].querySelector('.anatomy').setAttribute('aria-expanded', 'false');
  panels[current].querySelector('.layers').hidden = true;
}
function explode(amount) {
  slider.value = amount;
  $('#mechanism output').value = amount + '%';
  model.style.setProperty('--shift', Number(amount) * 0.8 + 'px');
}
function selectLayer(index) {
  const group = panels[current].querySelector('.layers');
  pressed([...group.querySelectorAll('button')], index);
  group.querySelectorAll('p span').forEach((s, i) => (s.hidden = i !== index));
  model.querySelectorAll('.assembly').forEach((g, i) => g.classList.toggle('selected', index === i));
  if (slider.value === '0') explode(100);
}
slider.oninput = () => {
  model.classList.add('scrub');
  explode(slider.value);
};
slider.onchange = () => model.classList.remove('scrub');
all('.anatomy').forEach((button, i) => {
  button.onclick = async () => {
    if (!assembly.hidden) {
      closeAssembly();
      return;
    }
    try {
      if (i === 1) resetCycle();
      const { draw } = await import('../lib/exhibits');
      if (i !== current) return;
      model.innerHTML = draw(entries[i].dataset.entry);
      assembly.hidden = false;
      demos[i].hidden = true;
      button.setAttribute('aria-expanded', 'true');
      panels[i].querySelector('.layers').hidden = false;
      explode(0);
      model.getBoundingClientRect();
      selectLayer(0);
      if (model.getBoundingClientRect().top < document.querySelector('header').offsetHeight)
        model.scrollIntoView({ block: 'start' });
    } catch {
      button.querySelector('span').textContent = t('Retry exploded view', 'أعد المحاولة');
    }
  };
});
all('[data-part]').forEach((b) => (b.onclick = () => selectLayer(Number(b.dataset.part))));
model.onclick = (e) => {
  const g = e.target.closest('.assembly');
  if (g) selectLayer(Number(g.dataset.layer));
};

// Defer raster sampling until the courtyard is close to the viewport.
const split = $('.reveal'),
  range = split.querySelector('input');
range.oninput = () => split.style.setProperty('--split', range.value + '%');
const observer = new IntersectionObserver(
  async (records) => {
    if (!records.some((r) => r.isIntersecting)) return;
    observer.disconnect();
    const img = split.querySelector('img'),
      canvas = split.querySelector('canvas');
    try {
      await img.decode();
      const print = renderPlate(img, 'points', innerWidth < 740 ? 720 : 1260, true);
      canvas.width = print.width;
      canvas.height = print.height;
      canvas.getContext('2d').drawImage(print, 0, 0);
    } catch {
      range.hidden = split.querySelector('.divider').hidden = split.nextElementSibling.hidden = true;
    }
  },
  { rootMargin: '200px' },
);
observer.observe(split);

// The queue selects the duration of the east-west phase. Playback
// compresses the illustrative seconds. It never requests a camera feed.
const queue = $('#queue'),
  priority = $('#priority'),
  run = $('#signal-play');
const cars = all('.vehicle');
let playback = null;
function setSignal(axis) {
  for (const light of all('.crossroads [data-axis]')) {
    const green = light.dataset.axis === axis;
    light.setAttribute(
      'fill',
      light.classList.contains('green')
        ? green
          ? '#90ffc0'
          : '#344b49'
        : green
          ? '#3e4b49'
          : '#ff7259',
    );
  }
}
function changePhase() {
  const count = Number(queue.value),
    urgent = priority.getAttribute('aria-pressed') === 'true';
  $('#lane').classList.toggle('urgent', urgent);
  cars.forEach((v, i) => (v.style.display = i < count ? '' : 'none'));
  const seconds = urgent ? 30 : 6 + count * 3;
  $('#phase').textContent = t(
    count + ' waiting · ' + seconds + ' s green',
    count + ' في الانتظار · أخضر لمدة ' + seconds + ' ث',
  );
  return seconds;
}
queue.oninput = changePhase;
priority.onclick = () => {
  priority.setAttribute('aria-pressed', String(priority.getAttribute('aria-pressed') !== 'true'));
  changePhase();
};
function resetCycle() {
  if (!playback) return;
  playback.forEach((a) => a.cancel());
  playback = null;
  queue.disabled = priority.disabled = run.disabled = false;
  setSignal('x');
  changePhase();
}
run.onclick = async () => {
  const seconds = changePhase();
  const duration = seconds * 98;
  const animations = [];
  playback = animations;
  queue.disabled = priority.disabled = run.disabled = true;
  const move = (node, delta, ms, delay = 0) => {
    const animation = node.animate([{ translate: '0 0' }, { translate: delta }], {
      duration: motion.matches ? 0 : ms,
      delay: motion.matches ? 0 : delay,
      fill: 'forwards',
      easing: 'ease-in',
    });
    animations.push(animation);
    return animation.finished;
  };
  try {
    await Promise.all(
      cars.slice(0, Number(queue.value)).map((v, i) => move(v, '790px 0', duration - i * 112, i * 112)),
    );
    if (playback !== animations) return;
    setSignal('y');
    $('#phase').textContent = t('Cross traffic · 15 s green', 'السير المتقاطع · أخضر لمدة 15 ث');
    await move($('#cross-lane'), '0 480px', 1470);
  } catch (error) {
    if (error.name !== 'AbortError') throw error;
  } finally {
    if (playback === animations) resetCycle();
  }
};
const crossing = $('.traffic');
new IntersectionObserver((entries) => {
  if (!entries.at(-1).isIntersecting) resetCycle();
}).observe(crossing);
changePhase();

const books = all('[data-book]'),
  borrow = $('#borrow');
let selected = 0,
  identified = false;
function catalogue() {
  const loan = books[selected].classList.contains('loaned');
  pressed(books, selected);
  $('#borrow-status').textContent = loan
    ? t('On loan', 'مُعار')
    : identified
      ? t('Reader identified', 'تم تحديد القارئ')
      : t('Available', 'متاح');
  borrow.textContent = loan
    ? t('Return book', 'أعد الكتاب')
    : identified
      ? t('Borrow book', 'استعر الكتاب')
      : t('Tap NFC card', 'مرّر بطاقة NFC');
}
books.forEach(
  (b, i) =>
    (b.onclick = () => {
      selected = i;
      identified = false;
      catalogue();
    }),
);
borrow.onclick = () => {
  if (!identified && !books[selected].classList.contains('loaned')) identified = true;
  else {
    books[selected].classList.toggle('loaned');
    identified = false;
  }
  catalogue();
};
catalogue();

const pan = $('#pan'),
  pano = $('.panorama');
function updatePan() {
  pano.querySelector('img').style.objectPosition = pan.value + '% center';
  const site =
    pan.value < 33
      ? t('Gate', 'البوابة')
      : pan.value < 66
        ? t('Ziggurat', 'الزقورة')
        : t('River', 'النهر');
  $('output[for=pan]').value = site;
  pan.setAttribute('aria-valuetext', site);
}
pan.oninput = updatePan;
pano.onpointerdown = (e) => {
  if (e.button !== 0) return;
  const at = e.clientX,
    start = Number(pan.value);
  pano.setPointerCapture(e.pointerId);
  pano.onpointermove = (m) => {
    if (!pano.hasPointerCapture(m.pointerId)) return;
    pan.value = start + ((at - m.clientX) * 150) / pano.clientWidth;
    updatePan();
  };
  pano.onlostpointercapture = () => (pano.onpointermove = null);
};
updatePan();

const stops = all('[data-place]');
let place = 0;
function stopAt(i) {
  place = i % stops.length;
  pressed(stops, place);
  $('#place').textContent = stops[place].dataset.name;
}
stops.forEach((b, i) => (b.onclick = () => stopAt(i)));
$('#stop').onclick = () => stopAt(place + 1);
stopAt(0);

const timeline = $('#timeline'),
  shots = all('[data-shot]');
timeline.oninput = () => {
  const i = timeline.value < 35 ? 0 : timeline.value < 57 ? 1 : 2;
  pressed(shots, i);
  $('output[for=timeline]').value = shots[i].dataset.name;
  timeline.setAttribute('aria-valuetext', shots[i].dataset.name);
};
shots.forEach(
  (b, i) =>
    (b.onclick = () => {
      timeline.value = [0, 35, 57][i];
      timeline.oninput();
    }),
);
timeline.oninput();
