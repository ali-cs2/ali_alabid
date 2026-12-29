import { pointStudy } from './cloud';
import { scanArt } from './scan';
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const ar = document.documentElement.lang === 'ar',
  t = (en, arabic) => (ar ? arabic : en);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const menu = $('#menu'),
  nav = $('nav');
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => showMenu(!nav.classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
const items = all('nav a');
function markSection() {
  let active =
    items.filter((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.33).pop() || items[0];
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = items.at(-1);
  items.forEach((a) =>
    a === active ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'),
  );
  const locale = $('#language');
  locale.hash = active.hash === '#home' ? '' : active.hash;
}
markSection();
window.addEventListener('scroll', markSection, { passive: true });
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Baghdad',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
function tick() {
  $('time').textContent = clock.format(new Date());
}
tick();
setInterval(tick, 1000);
const sound = $('#sound'),
  music = $('audio');
music.volume = 0.4;
function reflectSound() {
  sound.setAttribute('aria-pressed', String(!music.paused));
  $('#sound-label').textContent = music.paused ? sound.dataset.off : sound.dataset.on;
}
music.onplay = music.onpause = reflectSound;
sound.onclick = async () => {
  if (!music.paused) return music.pause();
  try {
    await music.play();
  } catch {
    reflectSound();
    $('#sound-label').textContent = t('Retry audio', 'أعد التشغيل');
  }
};
$('#copy').onclick = async () => {
  const status = $('.mail span'),
    link = $('.mail a');
  try {
    await navigator.clipboard.writeText(link.textContent);
    status.textContent = t('Copied', 'تم النسخ');
  } catch {
    window.getSelection().selectAllChildren(link);
    status.textContent = t('Address selected', 'تم تحديد العنوان');
  }
  setTimeout(() => (status.textContent = ''), 2400);
};
scanArt($('.art'), reduce).catch(() => {
  $('.beam').hidden = true;
  $('#scan').hidden = true;
  $('figcaption').textContent = t('Lamassu', 'لاماسو');
});

const projects = all('article'),
  tabs = all('.selector button'),
  model = $('#model');
const range = $('#separate'),
  trigger = $('#explode');
const num = (i) => String(i).padStart(2, '0');
let current = 0,
  focus = 0,
  renderer,
  level = 0;
function spread(value) {
  level = Number(value);
  range.value = level;
  $('output').textContent = level + '%';
  trigger.setAttribute('aria-pressed', String(level > 0));
  $('#explode span').textContent = level
    ? t('Reassemble', 'إعادة التجميع')
    : t('Explode view', 'تفكيك المجسّم');
  model.style.setProperty('--offset', level * 0.67 + 'px');
  model.style.setProperty('--zoom', String(1.07 - level * 0.0027));
  highlight();
}
function highlight() {
  all('#model .assembly').forEach((el, i) => el.classList.toggle('selected', level > 0 && focus === i));
  $('#assembly').textContent = level
    ? projects[current].querySelectorAll('button')[focus].textContent
    : t('Assembled', 'مجمّع');
}
function layer(part, open = true) {
  focus = part;
  projects[current]
    .querySelectorAll('button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(i === focus)));
  projects[current].querySelectorAll('.explain span').forEach((s, i) => (s.hidden = i !== focus));
  if (open && !level) spread(100);
  else highlight();
}
function render() {
  if (!renderer) return;
  model.innerHTML = renderer(projects[current].dataset.model);
  highlight();
}
function select(index) {
  current = (index + tabs.length) % tabs.length;
  tabs.forEach((b, i) => {
    b.setAttribute('aria-pressed', String(i === current));
    projects[i].hidden = i !== current;
  });
  const count = num(current + 1) + ' / ' + num(tabs.length);
  $('#figure-no').textContent = 'FIG. ' + count;
  $('#count').textContent = count;
  layer(0, false);
  render();
}
trigger.onclick = () => spread(level ? 0 : 100);
range.oninput = () => {
  model.classList.add('scrub');
  spread(range.value);
};
range.onchange = () => model.classList.remove('scrub');
model.onclick = (e) => {
  const group = e.target.closest('.assembly');
  if (group) layer(Number(group.dataset.layer));
};
all('.parts button').forEach((b) => (b.onclick = () => layer(Number(b.dataset.part))));
tabs.forEach((b, i) => (b.onclick = () => select(i)));
$('#prev').onclick = () => select(current - 1);
$('#next').onclick = () => select(current + 1);
spread(0);
const observer = new IntersectionObserver(
  async (entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    renderer = (await import('../lib/exhibits')).draw;
    render();
    pointStudy(renderer, reduce);
  },
  { rootMargin: '650px' },
);
observer.observe(model);
observer.observe($('#twin'));

if (!reduce.matches) {
  const entrance = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arrive');
        entrance.unobserve(entry.target);
      }
    },
    { threshold: 0.14 },
  );
  all('.bio,.paper,.row,.chapter h2').forEach((node) => entrance.observe(node));
}
