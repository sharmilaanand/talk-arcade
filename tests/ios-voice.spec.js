// iPhone voice: stopping Safari's voice mid-line can freeze the page on iOS, so tapping Next while the kids
// talk must not cut the voice off. The line finishes, stale lines are dropped, and play moves on.
const { test, expect, devices } = require('@playwright/test');
const installFakes = require('./fakes');

// iPhone screen and user agent, run in Chromium (the app checks the user agent for iPhone)
const { defaultBrowserType, ...iphone } = devices['iPhone 13'];
test.use(iphone);

test('on iPhone, Help and Next while the kids talk never stop the voice mid-line, and play goes on', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 1 });
  // a voice that takes 1.2 s per line, and records any cancel() made while a line is playing
  await page.addInitScript(() => {
    const st = window.setTimeout, ss = window.speechSynthesis;
    window.__cutMidLine = 0; window.__said = [];
    ss.speak = function (u) {
      const go = () => {
        if (ss.speaking) return st(go, 20);
        ss.speaking = true; ss._u = u; window.__said.push(u.text);
        u.onstart && u.onstart({});
        ss._t = st(() => { ss.speaking = false; ss._u = null; u.onend && u.onend({}); }, 1200);
      };
      st(go, 1);
    };
    ss.cancel = function () {
      if (ss.speaking) { window.__cutMidLine++; clearTimeout(ss._t); ss.speaking = false; const u = ss._u; ss._u = null; u && u.onend && u.onend({}); }
    };
  });
  await page.addInitScript(s => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, { name: 'Test', unlockAll: true, music: false, theme: 'xmas' });
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.tap();
  await expect(page.locator('#vHome')).toBeVisible();
  expect(await page.evaluate(() => IOS)).toBe(true);
  await page.locator('.thm[data-th="xmas"]').tap();
  const names = await page.locator('.worlds .world').allInnerTexts();
  await page.locator('.worlds .world[data-w="' + names.findIndex(n => /snowman/i.test(n)) + '"]').tap();
  await expect(page.locator('#vPlay')).toBeVisible();

  // tap Next while the first line is still being said, three times in a row
  for (let k = 1; k <= 3; k++) {
    await page.waitForFunction(() => window.speechSynthesis.speaking, null, { timeout: 5000 });
    // Next is locked until he says the sentence: two taps on Help open it (and Help must not cut the voice either)
    await page.locator('#helpBtn').tap();
    await page.locator('#helpBtn').tap();
    await expect(page.locator('#skipBtn')).not.toHaveClass(/locked/);
    await page.locator('#skipBtn').tap();
    await expect.poll(() => page.evaluate(() => SES.i)).toBe(k);
  }
  // the new step's kids still talk, and its own lines are heard
  await page.waitForTimeout(4000);
  const r = await page.evaluate(() => ({ cut: window.__cutMidLine, said: window.__said.slice(), i: SES.i }));
  expect(r.cut).toBe(0);
  expect(r.i).toBe(3);
  expect(r.said.length).toBeGreaterThan(3);
  // and the page still answers taps: "I said it" works on this step
  await page.locator('#saidBtn').tap();
  await expect.poll(() => page.evaluate(() => SES.i), { timeout: 20000 }).toBe(4);
  expect(errors).toEqual([]);
});

test('closing a world mid-line and opening another at once never plays the old world’s lines', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 1 });
  await page.addInitScript(() => {
    const st = window.setTimeout, ss = window.speechSynthesis;
    window.__said = [];
    ss.speak = function (u) {
      const go = () => {
        if (ss.speaking) return st(go, 20);
        ss.speaking = true; ss._u = u; window.__said.push(u.text);
        ss._t = st(() => { ss.speaking = false; ss._u = null; u.onend && u.onend({}); }, 700);
      };
      st(go, 1);
    };
  });
  await page.addInitScript(s => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, { name: 'Test', unlockAll: true, music: false, theme: 'chef' });
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.tap();
  const open = async (th, re) => {
    if (!(await page.locator('.worlds .world').first().isVisible().catch(() => false)) || (await page.evaluate(() => ST.theme)) !== th) {
      const back = page.locator('#thBack');
      if (await back.isVisible()) await back.tap();
      await page.locator('.thm[data-th="' + th + '"]').tap();
    }
    const names = await page.locator('.worlds .world').allInnerTexts();
    await page.locator('.worlds .world[data-w="' + names.findIndex(n => re.test(n)) + '"]').tap();
  };
  await open('chef', /burger/i);
  await page.waitForFunction(() => window.__said.some(t => /bun/i.test(t)), null, { timeout: 10000 });
  await page.locator('#quit').tap();
  await open('firstaid', /teddy/i);
  const from = await page.evaluate(() => window.__said.length);
  await page.waitForTimeout(6000);
  const after = await page.evaluate(n => window.__said.slice(n), from);
  expect(after.join(' | ')).not.toMatch(/bun|burger|tikki/i);
  expect(after.join(' | ')).toMatch(/teddy|okay/i);
  expect(errors).toEqual([]);
});

test('on iPhone, the mic does not switch back on while a kid is mid-sentence', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 1 });
  await page.addInitScript(() => {
    const st = window.setTimeout, ss = window.speechSynthesis;
    window.__micOnMidLine = 0; window.__starts = 0;
    ss.speak = function (u) {
      const go = () => {
        if (ss.speaking) return st(go, 20);
        ss.speaking = true; ss._u = u;
        ss._t = st(() => { ss.speaking = false; ss._u = null; u.onend && u.onend({}); }, 1500);
      };
      st(go, 1);
    };
    // Safari's mic on iPhone stops after each phrase (here: after 400 ms) and the app turns it back on
    const R = window.SpeechRecognition, start = R.prototype.start;
    R.prototype.start = function () {
      window.__starts++; if (ss.speaking) window.__micOnMidLine++;
      start.call(this); st(() => this.stop(), 400);
    };
  });
  await page.addInitScript(s => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, { name: 'Test', unlockAll: true, music: false, theme: 'xmas' });
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.tap();
  await page.locator('.thm[data-th="xmas"]').tap();
  await page.locator('.worlds .world[data-w="0"]').tap();
  await page.waitForTimeout(9000);
  const r = await page.evaluate(() => ({ mid: window.__micOnMidLine, starts: window.__starts, on: micOn }));
  expect(r.on).toBe(true);
  expect(r.starts).toBeGreaterThan(1);
  expect(r.mid).toBe(0);
  expect(errors).toEqual([]);
});
