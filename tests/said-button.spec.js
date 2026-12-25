// "I said it" can be turned off in the parent corner; it comes back by itself when the mic can't be used.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function open(page, state, noMic) {
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(([s, noMic]) => {
    if (noMic) { window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined; }
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, [Object.assign({ name: 'Test', unlockAll: true, music: false, theme: 'xmas' }, state), !!noMic]);
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
}
async function play(page) {
  await page.locator('.thm[data-th="xmas"]').click();
  await page.locator('.worlds .world').first().click();
  await expect(page.locator('#vPlay')).toBeVisible();
}

test('the setting hides the button, and is remembered', async ({ page }) => {
  await open(page, {});
  await play(page);
  await expect(page.locator('#saidBtn')).toBeVisible();   // on unless a parent turns it off
  await page.evaluate(() => { parent(); document.querySelector('.ptab[data-t="set"]').click(); });
  await expect(page.locator('#sSaid')).toBeChecked();
  await page.locator('#sSaid').uncheck();
  // resetting progress keeps settings, this one included
  await page.locator('#sReset').click();
  await page.locator('#rY').click();
  await page.evaluate(() => document.querySelector('.ptab[data-t="set"]').click());
  await expect(page.locator('#sSaid')).not.toBeChecked();
  await page.reload();
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await play(page);
  await expect(page.locator('#typeBtn')).toBeVisible();
  await expect(page.locator('#saidBtn')).toBeHidden();
  // the surprise gift hides it too, and still opens by voice
  await page.evaluate(() => finish());
  await expect(page.locator('.gift')).toBeVisible();
  await expect(page.locator('#saidBtn')).toBeHidden();
  await expect.poll(() => page.evaluate(() => { if (!ignoring()) __say('open the surprise gift'); return !!document.getElementById('again'); }), { timeout: 20000 }).toBe(true);
});

test('turned off, it still shows when there is no microphone', async ({ page }) => {
  await open(page, { saidBtn: false }, true);
  await play(page);
  await expect(page.locator('#saidBtn')).toBeVisible();
});

test('turned off, it comes back when the microphone fails', async ({ page }) => {
  await open(page, { saidBtn: false });
  await play(page);
  await expect(page.locator('#saidBtn')).toBeHidden();
  await page.evaluate(() => micFail('audio-capture'));
  await expect(page.locator('#saidBtn')).toBeVisible();
  await page.evaluate(() => { finish(); });
  await expect(page.locator('#saidBtn')).toBeVisible();
});
