// The mic hears the phone's own speaker. What the kids on screen say must never count as the child's answer:
// the app has to wait for the child, in every theme.
const { test, expect, devices } = require('@playwright/test');
const installFakes = require('./fakes');

const { defaultBrowserType, ...iphone } = devices['iPhone 13'];

// A voice that takes time, and a mic that hears it. Like a real recognizer, a session writes down everything it
// has heard since it started, and its words arrive late (after the line has finished).
function leakyMic({ lineMs, lateMs }) {
  const st = window.setTimeout, ss = window.speechSynthesis;
  window.__said = []; window.__shown = [];
  let live = null;
  class Rec {
    start() { if (this._on) throw new Error('already started'); this._on = true; this._txt = ''; st(() => { if (!this._on) return; live = this; this.onstart && this.onstart({}); }, 50); }
    _hear(t) { this._txt = (this._txt + ' ' + t).trim(); st(() => this._emit(false), lateMs); }
    _emit(fin) {
      if (!this._txt || !this.onresult) return;
      const r = [{ transcript: this._txt, confidence: 0.9 }]; r.isFinal = fin;
      this.onresult({ resultIndex: 0, results: [r] });
    }
    _end(emit) { if (!this._on) return; this._on = false; if (live === this) live = null; st(() => { if (emit) this._emit(true); this.onend && this.onend({}); }, 50); }
    stop() { this._end(true); }
    abort() { this._end(false); }
    addEventListener(n, f) { this['on' + n] = f; }
  }
  window.SpeechRecognition = window.webkitSpeechRecognition = Rec;
  window.__child = t => { if (!live) return false; live._hear(t); return true; };
  ss.speak = u => {
    const go = () => {
      if (ss.speaking) return st(go, 20);
      ss.speaking = true; window.__said.push(u.text);
      st(() => { if (live) live._hear(u.text); ss.speaking = false; u.onend && u.onend({}); }, lineMs);
    };
    st(go, 1);
  };
  document.addEventListener('DOMContentLoaded', () => new MutationObserver(() => {
    const h = document.getElementById('heardBox'), t = h && h.textContent;
    if (t && /I heard|You/.test(t)) window.__shown.push(t);
  }).observe(document.body, { subtree: true, childList: true, characterData: true }));
}

async function openWorld(page, theme, w, lateMs) {
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 1 });
  await page.addInitScript(leakyMic, { lineMs: 900, lateMs });
  await page.addInitScript(s => {
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, { name: 'Test', unlockAll: true, music: false, theme });
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await page.locator('.thm[data-th="' + theme + '"]').click();
  await page.locator('.worlds .world[data-w="' + w + '"]').click();
  await expect(page.locator('#vPlay')).toBeVisible();
}
const state = page => page.evaluate(() => ({ tries: SES.tries, i: SES.i, rep: SES.rep || 0, shown: window.__shown.slice(), said: window.__said.slice() }));

for (const phone of [true, false]) {
  test.describe(phone ? 'iPhone' : 'other browsers', () => {
    if (phone) test.use(iphone);

    for (const theme of ['xmas', 'chef', 'firstaid', 'places', 'shelter', 'ocean', 'train', 'hero', 'school', 'town', 'feelings']) {
      test(theme + ': the kids’ own voices are never taken as his answer, and his answer is', async ({ page }) => {
        const errors = [];
        page.on('pageerror', e => errors.push(String(e)));
        await openWorld(page, theme, 0, 600);
        // the kids finish asking, then the app waits: nothing heard, nothing scored, still the same card
        await expect.poll(() => page.evaluate(() => !!(SES.sc && window.__said.includes(SES.sc.ask[1]))), { timeout: 30000 }).toBe(true);
        await page.waitForTimeout(5000);
        let s = await state(page);
        expect(s.shown).toEqual([]);
        expect(s.tries).toBe(0);
        // now he says it
        await expect(page.locator('#micBtn')).toContainText('Listening');
        expect(await page.evaluate(() => window.__child(SES.cards[SES.i].m || 'hello'))).toBe(true);
        await expect.poll(async () => (await state(page)).tries, { timeout: 6000 }).toBe(1);
        expect(errors).toEqual([]);
      });
    }

    test('sentence builder: "Can you say: …?" is not taken as his answer', async ({ page }) => {
      await openWorld(page, 'xmas', 0, 600);
      await page.evaluate(() => {
        const c = { kind: 'pic', pic: 'gift', m: 'My favourite is the present.', keys: ['present', 'gift'], goalWords: 4, q: 'What is your favourite?' };
        SES.cards = [c, c]; SES.i = 0; SES.rep = 0; SES.tries = 0; window.__shown.length = 0; hush(); card();
      });
      await expect.poll(() => page.evaluate(() => window.__said.includes('Can you say: My favourite is the present?')), { timeout: 30000 }).toBe(true);
      await page.waitForTimeout(5000);
      const s = await state(page);
      expect(s.shown).toEqual([]);
      expect(s.tries).toBe(0);
    });
  });
}
