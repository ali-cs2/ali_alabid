import { instrument } from './instrument';
const $ = (s) => document.querySelector(s);
const ar = document.documentElement.lang === 'ar';
const t = (en, arabic) => (ar ? arabic : en);
const menu = $('#menu'),
  nav = $('#nav');
function toggle(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) nav.querySelector('a').focus({ preventScroll: true });
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('click', (event) => {
  if (!menu.contains(event.target)) toggle(false);
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('header')) toggle(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
const locale = $('#language');
function follow() {
  const current =
    scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      ? links.at(-1)
      : links.filter((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.38).pop();
  for (const a of links) {
    if (a === current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
  locale.hash = current?.hash || '';
  locale.search =
    current?.hash === '#work' && document.body.dataset.project
      ? '?project=' + document.body.dataset.project
      : '';
}
let pending = false;
function track() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    follow();
    pending = false;
  });
}
addEventListener('scroll', track, { passive: true });
addEventListener('resize', track);
addEventListener('load', track);
locale.addEventListener('click', follow);
addEventListener('projectchange', follow);
follow();

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Baghdad',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
const time = $('time');
function tick() {
  time.textContent = clock.format(new Date());
}
tick();
setInterval(() => {
  if (!document.hidden && scrollY < innerHeight * 1.5) tick();
}, 1000);

const music = $('audio'),
  button = $('#sound'),
  label = $('#sound-label');
music.volume = 0.34;
function save(on) {
  try {
    localStorage.setItem('tigris', on ? 'on' : 'off');
  } catch {}
}
function reflect() {
  button.setAttribute('aria-pressed', String(!music.paused));
  label.textContent = music.paused ? t('Sound off', 'الصوت مغلق') : t('Sound on', 'الصوت مفعّل');
}
const alert = $('#sound-error');
function fail() {
  reflect();
  save(false);
  alert.textContent = t(
    'Audio unavailable. Press sound to retry.',
    'الصوت غير متاح. اضغط زر الصوت لإعادة المحاولة.',
  );
}
async function play() {
  alert.textContent = '';
  if (music.error) music.load();
  try {
    await music.play();
    save(true);
  } catch (e) {
    if (e.name !== 'AbortError') fail();
  }
}
music.onplay = music.onpause = reflect;
music.onerror = fail;
button.onclick = () => {
  if (music.paused) play();
  else {
    music.pause();
    save(false);
  }
};
// Resume only for visitors who have previously pressed play. A browser
// can require a fresh gesture on each navigation.
try {
  if (localStorage.getItem('tigris') === 'on') music.play().catch(reflect);
} catch {}
let copyTimer;
$('#copy').onclick = async () => {
  const status = $('.mail span'),
    link = $('.mail a');
  try {
    await navigator.clipboard.writeText(link.textContent);
    status.textContent = t('Copied', 'تم النسخ');
  } catch {
    window.getSelection()?.selectAllChildren(link);
    status.textContent = t('Address selected', 'تم تحديد البريد');
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => (status.textContent = ''), 2600);
};
instrument();
