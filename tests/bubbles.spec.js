// Speech bubbles in chat worlds: the line points at who says it, and his own bubble shows when it is his turn.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function open(page, theme, world, chat, speed) {
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: speed || 3 });
  await page.addInitScript(() => {
    localStorage.clear(); localStorage.setItem('sm_mode', 'guest'); localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify({ name: 'Test', unlockAll: true, music: false, words: 5, reps: 1, v2: 1, v3: 1 }));
  });
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect(page.locator('#vHome')).toBeVisible();
  await page.evaluate(([w, c]) => { const wd = ALLW.find(x => x.id === w); wd.chats = [wd.chats[c]]; }, [world, chat]);
  await page.locator('.thm[data-th="' + theme + '"]').click();
  const i = await page.evaluate(w => { const n = ALLW.find(x => x.id === w).name; return [...document.querySelectorAll('.worlds .world')].findIndex(x => x.textContent.includes(n)); }, world);
  await page.locator('.worlds .world').nth(i).click();
}
const card = (page, i) => page.evaluate(i => { SES.i = i; card(); }, i);
const stage = page => page.locator('#stage');

test('the new kid talks in their own bubble, then his bubble says it is his turn', async ({ page }) => {
  await open(page, 'school', 'd6', 0);
  await expect(stage(page)).toHaveAttribute('data-say', 'L'); // the hello card is still a kid
  await card(page, 1);
  await expect(stage(page)).toHaveAttribute('data-say', 'who');
  await expect(stage(page)).not.toHaveClass(/myTurn/);
  await expect(page.locator('#cap b')).toHaveText('New kid');
  await expect(stage(page)).toHaveClass(/myTurn/, { timeout: 20000 });
  await expect(page.locator('#cueWhy .yt')).toBeVisible();
  await page.evaluate(() => route('Hi and welcome to our class', true));
  await expect(stage(page)).not.toHaveClass(/myTurn/);
  await expect(page.locator('#cap')).toContainText('Thank you for talking to me');
  await expect(stage(page)).toHaveAttribute('data-say', 'who');
});

test('when he asks the question, the helper points him to the new kid', async ({ page }) => {
  await open(page, 'school', 'd6', 1, 5);
  await card(page, 2);
  await expect(stage(page)).toHaveClass(/myTurn/, { timeout: 20000 });
  await expect(page.locator('#cap')).toContainText('Can you ask the new kid:');
  await expect(stage(page)).toHaveAttribute('data-say', 'R');
});

test('in other chats the bubble points at the kid he talks to', async ({ page }) => {
  await open(page, 'town', 'm4', 0);
  await card(page, 1);
  await expect(stage(page)).toHaveClass(/myTurn/, { timeout: 20000 });
  await expect(stage(page)).toHaveAttribute('data-say', 'L');
  await expect(page.locator('#cap b')).toHaveText(await page.evaluate(() => LEFT));
});

test('every chat world gets bubbles, and other worlds keep the caption', async ({ page }) => {
  await open(page, 'school', 'd6', 0);
  const bad = await page.evaluate(() => {
    const bad = [];
    ALLW.forEach((w, i) => {
      if ((w.t || w.id) === 'w5') (w.chats || []).forEach(c => { if (c.who && !TALKERS[c.who]) bad.push(w.name + ' who ' + c.who); });
    });
    for (const k in TALKERS) if (!D[k]) bad.push('no picture ' + k);
    play = () => {};
    const see = k => { SES.cards = [k]; SES.i = 0; card(); return document.getElementById('stage').classList.contains('chatSt'); };
    if (!see({ kind: 'chat', pic: 'dog', q: 'Hi', m: 'Hi', keys: [] })) bad.push('chat has no bubbles');
    if (see({ kind: 'pic', pic: 'dog', q: 'Hi', m: 'Hi', keys: [] })) bad.push('picture card has bubbles');
    return bad;
  });
  expect(bad).toEqual([]);
});
