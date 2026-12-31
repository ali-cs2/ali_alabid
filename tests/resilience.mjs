import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const base = process.env.SITE || 'http://localhost:4173/';
try {
  for (const lang of ['', 'ar/']) {
    const url = base + lang;
    const small = { viewport: { width: 320, height: 780 } };
    const plain = await browser.newPage({ ...small, javaScriptEnabled: false });
    await plain.goto(url);
    assert.equal(await plain.locator('article:visible').count(), 6);
    assert.equal(await plain.locator('nav a:visible').count(), 4);
    assert.ok(await plain.locator('.compare img').first().isVisible());
    assert.equal(await plain.evaluate(() => document.documentElement.scrollWidth), 320);
    await plain.close();
    const fallback = await browser.newPage(small);
    await fallback.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null;
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw Error('denied');
        },
      });
      Object.defineProperty(navigator, 'clipboard', { value: null });
    });
    await fallback.route('**/*.mp3', (r) => r.abort());
    await fallback.goto(url);
    await fallback.locator('#sound').click();
    await fallback.waitForFunction(() => document.querySelector('#sound-error').textContent.length);
    assert.ok(await fallback.locator('.mode-bar').isHidden());
    await fallback.locator('.reveal').scrollIntoViewIfNeeded();
    await fallback.locator('.reveal input').waitFor({ state: 'hidden' });
    assert.ok(await fallback.locator('.reveal img').isVisible());
    await fallback.locator('.cloud').scrollIntoViewIfNeeded();
    await fallback.locator('.cloud').waitFor({ state: 'hidden' });
    await fallback.locator('#copy').click();
    await fallback.waitForFunction(() => document.querySelector('.mail span').textContent.length);
    assert.ok(await fallback.evaluate(() => getSelection().toString().includes('@')));
    await fallback.close();
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto(url);
    await page.evaluate(() => document.querySelector('.plate img').decode());
    const mode = page.locator('[data-mode=mesh]');
    await mode.click();
    await page.waitForTimeout(700);
    await page.locator('[data-mode=relief]').click();
    await page.waitForTimeout(750);
    await page.mouse.move(lang ? 400 : 1040, 320);
    await page.waitForTimeout(250);
    assert.ok(
      await page.evaluate(() => {
        const c = document.querySelector('.plate canvas'),
          p = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        return p.some((v) => v !== 0);
      }),
    );
    await page.locator('button[data-project=signal]').click();
    await page.locator('#signal-play').click();
    await page.waitForFunction(() => document.querySelector('#phase').textContent.includes('15'));
    await page.waitForFunction(() => !document.querySelector('#signal-play').disabled);
    await page.reload();
    assert.equal(await page.locator('article:visible').getAttribute('data-entry'), 'signal');
    await page.locator('#twin').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('#quantity').textContent.length > 0);
    const b = await page.locator('#twin').boundingBox();
    const a = await page.locator('#orbit').inputValue();
    await page.mouse.move(b.x + 55, b.y + 150);
    await page.mouse.down();
    await page.mouse.move(b.x + 195, b.y + 150, { steps: 8 });
    await page.mouse.up();
    assert.notEqual(await page.locator('#orbit').inputValue(), a);
    assert.deepEqual(errors, []);
    await page.close();
    console.log('Fallbacks and motion passed', url);
  }
} finally {
  await browser.close();
}
