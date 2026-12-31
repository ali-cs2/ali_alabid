import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const root = process.env.SITE || 'http://localhost:4173/';
const dir = process.env.CAPTURES;
const widths = [360, 390, 768, 1024, 1440, 1920, 2560];
const heights = [800, 844, 1024, 768, 900, 1080, 1440];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const errors = [];
if (dir) await mkdir(dir, { recursive: true });
async function scenario(width, lang) {
  const page = await browser.newPage({
    viewport: { width, height: heights[widths.indexOf(width)] },
    reducedMotion: 'reduce',
    hasTouch: width < 800,
  });
  page.setDefaultTimeout(12500);
  const id = lang + '-' + width,
    path = lang === 'ar' ? 'ar/' : '';
  const check = (ok, why) => {
    if (!ok) errors.push(id + ' ' + why);
  };
  page.on('pageerror', (e) => errors.push(id + ' ' + e.message));
  page.on('console', (e) => {
    if (e.type() === 'error') errors.push(id + ' ' + e.text());
  });
  page.on('response', (r) => check(r.status() < 400, r.status() + ' ' + r.url()));
  const $ = (q) => page.locator(q);
  const click = async (q) => $(q).click();
  const attr = (q, k) => $(q).getAttribute(k);
  const key = async (q, k) => $(q).press(k);
  async function view(name, save = true) {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(85);
    check(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      'overflow ' + name,
    );
    if (dir && save) await page.screenshot({ path: dir + '/' + id + '-' + name + '.jpg', quality: 91 });
  }
  async function section(name) {
    await page.evaluate((name) => document.getElementById(name).scrollIntoView(), name);
    await page.waitForTimeout(100);
  }
  async function axe(name) {
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const result = await page.evaluate(async () => {
      const audit = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      });
      return audit.violations.map((v) => [
        v.id,
        v.nodes.slice(0, 4).map((n) => [n.target, n.failureSummary]),
      ]);
    });
    check(!result.length, 'axe ' + name + ' ' + JSON.stringify(result));
  }
  try {
    await page.goto(root + path);
    await page.evaluate(() => document.querySelector('.plate img').decode());
    check((await attr('html', 'dir')) === (lang === 'ar' ? 'rtl' : 'ltr'), 'direction');
    check(
      await $('audio').evaluate((a) => a.paused && a.readyState === 0),
      'audio loaded without consent',
    );
    await view('home');
    const deep = [390, 1440].includes(width);
    if (deep) {
      await axe('home');
      for (const name of ['points', 'mesh', 'relief']) {
        await key('[data-mode=' + name + ']', 'Enter');
        check((await attr('[data-mode=' + name + ']', 'aria-pressed')) === 'true', 'mode ' + name);
        if (name !== 'relief') await view(name);
      }
      await click('#sound');
      await page.waitForFunction(
        () => !document.querySelector('audio').paused && localStorage.tigris === 'on',
      );
      check(await page.evaluate(() => localStorage.tigris === 'on'), 'audio preference');
      await click('#sound');
      check(await page.evaluate(() => localStorage.tigris === 'off'), 'mute preference');
      const download = page.waitForEvent('download');
      await click('.actions [download]');
      check((await download).url().endsWith('/files/resume-cv.pdf'), 'download URL');
    }
    if (width < 741) {
      await click('#menu');
      check(await $('#nav').isVisible(), 'mobile menu');
      check(await page.evaluate(() => document.activeElement.hash === '#work'), 'first menu link');
      await page.keyboard.press('Tab');
      check(await page.evaluate(() => document.activeElement.hash === '#research'), 'second menu link');
      await page.keyboard.press('Escape');
      check(!(await $('#nav').isVisible()), 'menu escape');
      await click('#menu');
    }
    await click('#nav a[href="#work"]');
    await page.waitForFunction(() => document.querySelector('.reveal canvas').width > 300);
    const titles = ['mattai', 'signal', 'library', 'camera', 'city', 'film'];
    for (const [i, name] of titles.entries()) {
      if (i) await click('#next');
      await section('work');
      check((await attr('article:visible', 'data-entry')) === name, 'project ' + i);
      check((await attr('[data-demo]:visible', 'data-demo')) === name, 'demo ' + i);
      await view(name, deep || !i);
      if (!deep) continue;
      if (i === 0) {
        await key('.reveal input', 'End');
        check((await $('.reveal input').inputValue()) === '100', 'reveal');
      } else if (i === 1) {
        await key('#queue', 'End');
        await click('#priority');
        check((await $('#phase').innerText()).includes('30'), 'priority');
        await click('#signal-play');
        await page.waitForFunction(() => !document.querySelector('#signal-play').disabled);
      } else if (i === 2) {
        await click('[data-book="2"]');
        await click('#borrow');
        await click('#borrow');
        check((await $('.loaned').count()) === 1, 'book checkout');
        await click('#borrow');
        check((await $('.loaned').count()) === 0, 'return');
      } else if (i === 3) {
        await key('#pan', 'End');
        check((await attr('.panorama img', 'style')).includes('100%'), 'panorama');
      } else if (i === 4) {
        await click('#stop');
        check((await attr('[data-place="1"]', 'aria-pressed')) === 'true', 'route');
      } else {
        await key('#timeline', 'End');
        check((await attr('[data-shot="2"]', 'aria-pressed')) === 'true', 'storyboard');
      }
      if (width === 1440 && lang === 'en') await axe(name);
      await click('.controls:visible .anatomy');
      await $('#model svg').waitFor();
      for (let k = 0; k < 3; k++) {
        await click('.controls:visible [data-part="' + k + '"]');
        check((await attr('.assembly.selected', 'data-layer')) === String(k), 'assembly ' + name);
      }

      await $('#model').evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await view(name + '-layers');
      check(
        await page.evaluate(() => {
          const bounds = document.querySelector('#model').getBoundingClientRect();
          return [...document.querySelectorAll('.assembly')].every((g) => {
            const r = g.getBoundingClientRect();
            return r.top >= bounds.top && r.bottom <= bounds.bottom;
          });
        }),
        name + ' cropped diagram',
      );
      if (i === 0) await axe('assembly');
      await key('#separate', 'Home');
      check((await $('#mechanism output').innerText()) === '0%', 'assembly zero');
      await click('.controls:visible .anatomy');
      check(await $('#mechanism').isHidden(), 'close layers');
    }
    await section('work');
    await click('#previous');
    check((await attr('article:visible', 'data-entry')) === 'city', 'previous');
    for (const node of await $('.archive summary').all()) {
      await node.click();
      check(await $('.archive details[open] a').isVisible(), 'archive');
    }
    await $('.archive').evaluate((el) => el.scrollIntoView());
    await view('archive');
    await section('research');
    await page.waitForFunction(() => document.querySelector('#quantity').textContent.length > 0);
    await view('research');
    await $('.cloud').evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await view('cloud', deep);
    const total = await $('#quantity').innerText();
    await click('[data-stride="5"]');
    check((await $('#quantity').innerText()) !== total, 'sparse sample');
    await click('[data-stride="1"]');
    check((await $('#quantity').innerText()) === total, 'dense sample');
    await click('#zoom');
    check((await attr('#zoom', 'aria-pressed')) === 'true', 'detail');
    await click('#zoom');
    await key('#orbit', 'Home');
    await click('#spin');
    check((await attr('#spin', 'aria-pressed')) === 'true', 'rotate');
    await click('#spin');
    if (deep) await axe('research');
    for (const name of ['.compare', '#about', '.history', '.honors', '#contact']) {
      await $(name).evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await view(name.slice(1));
    }
    await click('#copy');
    await page.waitForFunction(() => document.querySelector('.mail span').textContent.length);
    await section('work');
    await click('#language');
    await page.waitForURL(/project=city#work/);
    await page.waitForLoadState('load');
    check(
      (await attr('html', 'lang')) !== lang && (await attr('article:visible', 'data-entry')) === 'city',
      'language state',
    );
    console.log(id, 'done', errors.length, 'issues so far');
  } catch (err) {
    errors.push(id + ' ' + err.stack);
    console.log(errors.at(-1));
  } finally {
    await page.close();
  }
}
try {
  for (const w of process.env.QUICK ? [390, 1440] : widths) {
    await Promise.all(['en', 'ar'].map((lang) => scenario(w, lang)));
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify(errors, null, 2));
assert.equal(errors.length, 0);
