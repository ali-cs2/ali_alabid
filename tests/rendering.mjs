// Additional release check for touch gestures and frame cadence.
// Run on an idle machine. The rate is specific to that browser session.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const root = process.env.SITE || 'http://localhost:4173/';
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      hasTouch: true,
    });
    const cdp = await page.context().newCDPSession(page);
    await page.goto(root);
    const $ = (s) => page.locator(s);
    async function swipe(selector, from, to) {
      await $(selector).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const box = await $(selector).boundingBox();
      const finger = (type, x) =>
        cdp.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: x == null ? [] : [{ x: box.x + box.width * x, y: box.y + box.height * 0.5 }],
        });
      await finger('touchStart', from);
      for (let i = 1; i <= 9; i++) await finger('touchMove', from + ((to - from) * i) / 9);
      await finger('touchEnd');
    }
    await swipe('.reveal input', 0.38, 0.72);
    assert.ok(Number(await $('.reveal input').inputValue()) > 50);
    await page.evaluate(() => document.querySelector('[data-project=camera]').click());
    await swipe('.panorama', 0.8, 0.25);
    assert.ok(Number(await $('#pan').inputValue()) > 60);
    await $('#twin').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForFunction(() => document.querySelector('#quantity').textContent.length);
    await swipe('#twin', 0.26, 0.7);
    assert.notEqual(await $('#orbit').inputValue(), '35');
    await $('#spin').tap();
    await page.waitForTimeout(450);
    const result = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const ticks = [];
          const tick = (t) => {
            ticks.push(t);
            if (t - ticks[0] < 2800) requestAnimationFrame(tick);
            else {
              const dt = ticks
                .slice(1)
                .map((x, i) => x - ticks[i])
                .sort((a, b) => a - b);
              resolve({
                frames: dt.length,
                seconds: (t - ticks[0]) / 1000,
                rate: Math.round((1e4 * dt.length) / (t - ticks[0])) / 10,
                p95: dt[Math.floor(0.95 * dt.length)].toFixed(1),
              });
            }
          };
          requestAnimationFrame(tick);
        }),
    );
    console.log(browser.version(), width, result);
    await page.close();
  }
} finally {
  await browser.close();
}
