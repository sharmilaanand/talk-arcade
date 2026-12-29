// The phone apps' extra layer (js/native.js), run in Chromium with an iPhone user agent and fake iPhone plugins.
// The real plugins are checked on a simulated iPhone in .github/workflows/ios.yml.
const { test, expect, devices } = require('@playwright/test');
const path = require('path');
const installFakes = require('./fakes');
const { defaultBrowserType, ...iphone } = devices['iPhone 13'];
test.use(iphone);

async function open(page, { engine, seed } = {}) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 1 });
  await page.addInitScript(() => {
    // Safari's engine in the app: a real event target, like the browser's
    const Base = window.webkitSpeechRecognition;
    window.webkitSpeechRecognition = class extends Base {
      addEventListener(n, f) { (this._l = this._l || {})[n] = f; }
      start() { window.__webStarts = (window.__webStarts || 0) + 1; if (window.__webBlocked) { const e = { error: 'service-not-allowed' }; setTimeout(() => { this._l && this._l.error && this._l.error(e); this.onerror && this.onerror(e); this.onend && this.onend({}); }, 1); } else super.start(); }
    };
    delete window.SpeechRecognition;
    // Apple's recognizer: one session at a time, and it takes a moment to let go of the mic
    const L = {}, emit = (n, e) => (L[n] || []).forEach(f => f(e));
    const S = window.__sr = { live: false, starts: 0, clash: 0, perm: 'granted', emit, say(t) { emit('partialResults', { matches: [t] }); } };
    window.Capacitor = { Plugins: {
      SpeechRecognition: {
        addListener: async (n, f) => { (L[n] = L[n] || []).push(f); return { remove() {} }; },
        requestPermissions: async () => ({ speechRecognition: S.perm }),
        start: async o => { if (S.live) { S.clash++; throw new Error('already running'); } S.live = true; S.starts++; S.opts = o; setTimeout(() => emit('listeningState', { status: 'started' }), 5); },
        // like the real plugin: hands over its words at once and lets go of the mic
        forceStop: async () => { if (!S.live) return; if (S.txt) S.say(S.txt); S.live = false; S.forced = (S.forced || 0) + 1; emit('listeningState', { status: 'stopped' }); },
        stop: async () => { await new Promise(r => setTimeout(r, 60)); if (S.live) { S.live = false; emit('listeningState', { status: 'stopped' }); } },
      },
      ParentSignIn: {
        apple: async () => { if (window.__cancel) throw Object.assign(new Error('x'), { code: 'cancelled' }); return { idToken: 'apple-token', nonce: 'raw-nonce' }; },
        google: async () => ({ idToken: 'google-token' }),
      },
    } };
  });
  await page.addInitScript({ path: path.join(__dirname, '..', 'js', 'native.js') });
  await page.addInitScript(({ engine, seed }) => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    if (engine) localStorage.setItem('sm_engine', engine);
    if (seed) { localStorage.setItem('sm_mode', 'guest'); localStorage.setItem('sm_setup', '1'); localStorage.setItem('talkarcade', JSON.stringify({ name: 'Test', unlockAll: true, music: false })); }
  }, { engine, seed });
  await page.goto('/');
  if (seed) { const s = page.locator('#splash'); if (await s.isVisible().catch(() => false)) await s.tap(); await expect(page.locator('#vHome')).toBeVisible(); }
  return errors;
}

test('Apple recognizer: hears a phrase, ends it after a pause, and listens again without a clash', async ({ page }) => {
  const errors = await open(page, { engine: 'apple', seed: true });
  await page.evaluate(() => { window.__heard = []; onHeard = t => window.__heard.push(t); startMic(); });
  await expect.poll(() => page.evaluate(() => listening)).toBe(true);
  expect(await page.evaluate(() => __sr.opts.language)).toBe('en-IN');
  await page.evaluate(() => { __sr.say('add the'); __sr.say('add the lights'); });
  await expect.poll(() => page.evaluate(() => window.__heard), { timeout: 8000 }).toEqual(['add the lights']);
  await expect.poll(() => page.evaluate(() => __sr.live && listening && __sr.starts)).toBeGreaterThan(1);
  await page.evaluate(() => __sr.say('red ball'));
  await expect.poll(() => page.evaluate(() => window.__heard), { timeout: 8000 }).toEqual(['add the lights', 'red ball']);
  // off and straight back on: the new session waits for the old one
  await page.evaluate(() => { stopMic(); startMic(); });
  await expect.poll(() => page.evaluate(() => __sr.live && listening)).toBe(true);
  expect(await page.evaluate(() => __sr.clash)).toBe(0);
  await page.evaluate(() => stopMic());
  await expect.poll(() => page.evaluate(() => __sr.live)).toBe(false);
  expect(errors).toEqual([]);
});

test('Apple recognizer: it hears the kids on screen, but only the child’s own words count', async ({ page }) => {
  const errors = await open(page, { engine: 'apple', seed: true });
  await page.evaluate(() => {
    // a voice that takes 1 s a line, and Apple's recognizer writing down all it hears in one session, 600 ms late
    const ss = window.speechSynthesis, S = __sr, start = window.Capacitor.Plugins.SpeechRecognition.start;
    window.Capacitor.Plugins.SpeechRecognition.start = o => { S.txt = ''; return start(o); };
    S.hear = t => { if (!S.live) return false; const n = S.starts; S.txt = (S.txt + ' ' + t).trim(); setTimeout(() => { if (S.live && S.starts === n) S.say(S.txt); }, 600); return true; };
    window.__said = []; window.__shown = []; window.__quietLines = 0;
    ss.speak = u => { const go = () => { if (ss.speaking) return setTimeout(go, 20); ss.speaking = true; window.__said.push(u.text); if (S.live) window.__quietLines++; setTimeout(() => { S.hear(u.text); ss.speaking = false; u.onend && u.onend({}); }, 1000); }; setTimeout(go, 1); };
    const show = showHeard; showHeard = () => { window.__shown.push((heardText + ' ' + partial).trim()); show(); };
    startWorld(0);
    const c = { kind: 'pic', pic: 'gift', m: 'My favourite is the present.', keys: ['present'], goalWords: 4, q: 'What is your favourite?' };
    SES.cards = [c, c]; card();
  });
  await expect.poll(() => page.evaluate(() => window.__said.includes('Can you say: My favourite is the present?')), { timeout: 20000 }).toBe(true);
  await page.waitForTimeout(5000);
  expect(await page.evaluate(() => ({ shown: window.__shown, tries: SES.tries }))).toEqual({ shown: [], tries: 0 });
  // the mic is off whenever a kid on screen talks (with it on, the iPhone plays them very quietly)
  expect(await page.evaluate(() => window.__quietLines)).toBe(0);
  await expect(page.locator('#micBtn')).toContainText('Listening');
  expect(await page.evaluate(() => __sr.hear('my favourite is the present'))).toBe(true);
  await expect.poll(() => page.evaluate(() => SES.tries), { timeout: 8000 }).toBe(1);
  expect(await page.evaluate(() => ({ heard: ST.log[0].a, ok: ST.log[0].ok, clash: __sr.clash }))).toEqual({ heard: 'my favourite is the present', ok: 1, clash: 0 });
  expect(errors).toEqual([]);
});

test('Apple recognizer: silence is not shown as a fault, and no permission says where to turn it on', async ({ page }) => {
  await open(page, { engine: 'apple', seed: true });
  await page.evaluate(() => startMic());
  await expect.poll(() => page.evaluate(() => listening)).toBe(true);
  await page.evaluate(() => { __sr.live = false; __sr.emit('error', { code: 'KAFASSISTANTERRORDOMAIN_1110' }); __sr.emit('listeningState', { status: 'stopped' }); });
  await expect.poll(() => page.evaluate(() => __sr.starts)).toBe(2);
  expect(await page.evaluate(() => micOn)).toBe(true);
  await page.evaluate(() => { stopMic(); __sr.perm = 'denied'; });
  await expect.poll(() => page.evaluate(() => __sr.live)).toBe(false);
  await page.evaluate(() => { let m = ''; heardMsg = h => { window.__msg = h; }; lastTap = Date.now(); startMic(); });
  await expect.poll(() => page.evaluate(() => window.__msg || '')).toContain('Speech Mantra');
});

test('Safari engine is used first; if the iPhone blocks it in the app, the next tap uses Apple’s', async ({ page }) => {
  await open(page, { seed: true });
  expect(await page.evaluate(() => NATIVE.engine())).toBe('web');
  await page.evaluate(() => { window.__webBlocked = true; startMic(); });
  await expect.poll(() => page.evaluate(() => NATIVE.engine())).toBe('apple');
  await page.evaluate(() => startMic());
  await expect.poll(() => page.evaluate(() => __sr.live)).toBe(true);
  expect(await page.evaluate(() => window.__webStarts)).toBe(1);
});

test('Sign in with Apple passes its token and nonce to Firebase, also from guest mode', async ({ page }) => {
  const errors = await open(page, { seed: true });
  await page.addInitScript(() => {
    window.FBX = { onUser: cb => { window.__user = cb; setTimeout(() => cb(null), 5); }, signInWithToken: async (t, n) => { window.__cred = [t, n]; __user({ uid: 'u1', email: 'a@b.c' }); }, listKids: async () => [], getMeta: async () => null, getScripts: async () => null, isAdmin: async () => false };
  });
  await page.evaluate(() => { localStorage.removeItem('sm_mode'); ACCT.mode = ''; authView(); });
  await expect(page.locator('#gIn')).toBeVisible(); // the iPhone Google client ID is filled in, so both buttons show
  await page.evaluate(() => { window.__cancel = true; });
  await page.locator('#aplIn').tap();
  await expect(page.locator('#authMsg')).toContainText('cancelled');
  await page.evaluate(() => { window.__cancel = false; localStorage.setItem('sm_mode', 'guest'); });
  await page.locator('#aplIn').tap();
  await expect(page.locator('#vAuth')).toContainText('Create a parent PIN');
  expect(await page.evaluate(() => window.__cred)).toEqual(['apple-token', 'raw-nonce']);
  expect(await page.evaluate(() => sessionStorage.getItem('sm_ntok'))).toBe(null);
  expect(errors).toEqual([]);
});

test('Google sign-in in the iPhone app passes its token to Firebase', async ({ page }) => {
  const errors = await open(page, { seed: true });
  await page.addInitScript(() => {
    window.FBX = { onUser: cb => { window.__user = cb; setTimeout(() => cb(null), 5); }, signInWithToken: async (t, n) => { window.__cred = [t, n]; __user({ uid: 'u1', email: 'a@b.c' }); }, listKids: async () => [], getMeta: async () => null, getScripts: async () => null, isAdmin: async () => false };
  });
  await page.evaluate(() => { localStorage.removeItem('sm_mode'); ACCT.mode = ''; authView(); });
  await page.locator('#gIn').tap();
  await expect(page.locator('#vAuth')).toContainText('Create a parent PIN');
  expect(await page.evaluate(() => window.__cred)).toEqual(['google-token', undefined]);
  expect(errors).toEqual([]);
});

test('Parent corner: choose how the phone listens, and open the privacy policy and come back', async ({ page }) => {
  await open(page, { seed: true });
  await page.evaluate(() => { PTAB = 'set'; parent(); });
  await page.locator('#sEng').selectOption('apple');
  expect(await page.evaluate(() => NATIVE.engine())).toBe('apple');
  await expect(page.locator('#micTestOut')).toContainText('Apple speech recognizer');
  await page.locator('.ptab[data-t="help"]').tap();
  await page.locator('#vParent a[href="privacy.html"]').tap();
  await expect(page.locator('h1')).toHaveText('Speech Mantra privacy policy');
  await page.locator('.back').tap();
  await expect(page.locator('#vHome')).toBeVisible();
});

// ---------- Android: same layer, with the phone's voice (KidVoicePlugin.java) and Google sign-in only ----------
test.describe('Android', () => {
test.use({ userAgent: devices['Pixel 7'].userAgent });
async function openAndroid(page) {
  await page.addInitScript(() => {
    // runs before native.js: turns the fake iPhone from open() into an Android phone, whose web view has no voice or listening
    let cap; Object.defineProperty(window, 'Capacitor', { configurable: true, get: () => cap, set: v => {
      cap = v; v.getPlatform = () => 'android';
      delete v.Plugins.ParentSignIn.apple;
      v.Plugins.ParentSignIn.google = async o => { sessionStorage.setItem('__clientId', o.clientId); return { idToken: 'google-token' }; };
      const K = window.__kv = { said: [], stops: 0, end: [] };
      v.Plugins.KidVoice = {
        voices: async () => ({ ready: true, voices: [{ name: 'en-in-x-ene-local', lang: 'en-IN', local: true, quality: 400 }, { name: 'en-in-x-ahp-local', lang: 'en-IN', local: true, quality: 400 }, { name: 'en-in-x-ahp-network', lang: 'en-IN', local: false, quality: 500 }] }),
        speak: o => { K.said.push(o); return new Promise(r => K.end.push(() => r({ done: true }))); },
        stop: async () => { K.stops++; },
      };
      v.Plugins.ParentTools = { shareText: async o => { window.__shared = o; } };
    } });
  });
  const errors = await open(page, { seed: true });
  // opening the home screen stops any voice, and ignores words, for a moment
  await expect.poll(() => page.evaluate(() => ignoring())).toBe(false);
  return errors;
}

test('the kids talk with the phone’s voice, a boy’s and a girl’s, and it can be stopped', async ({ page }) => {
  const errors = await openAndroid(page);
  await expect.poll(() => page.evaluate(() => speechSynthesis.getVoices().length)).toBe(2); // voices that need the internet are left out
  expect(await page.evaluate(() => [kidVoice('f').voiceURI, kidVoice('m').voiceURI])).toEqual(['en-in-x-ahp-local', 'en-in-x-ene-local']);
  await page.evaluate(() => { __kv.said = []; __kv.end = []; window.__over = 0; sysSay('Add the lights.', 1.2, 'f').then(() => window.__over++); });
  expect(await page.evaluate(() => [__kv.said[0].text, __kv.said[0].voice, __kv.said[0].pitch, ttsBusy()])).toEqual(['Add the lights.', 'en-in-x-ahp-local', 1.2, true]);
  await page.evaluate(() => __kv.end[0]());
  await expect.poll(() => page.evaluate(() => [window.__over, ttsBusy()])).toEqual([1, false]);
  await page.evaluate(() => { sysSay('Red ball.', 1, 'm').then(() => window.__over++); ttsStop(); });
  await expect.poll(() => page.evaluate(() => [window.__over, ttsBusy(), __kv.stops])).toEqual([2, false, 1]);
  expect(errors).toEqual([]);
});

test('listens with the phone’s recognizer, and the tips are for Android', async ({ page }) => {
  const errors = await openAndroid(page);
  await page.evaluate(() => { window.__heard = []; onHeard = t => window.__heard.push(t); startMic(); });
  await expect.poll(() => page.evaluate(() => __sr.live && listening && !rec._stale)).toBe(true);
  expect(await page.evaluate(() => [micEngine(), NATIVE.hasBoth])).toEqual(['Android speech recognizer', false]);
  await page.evaluate(() => __sr.say('add the lights'));
  await expect.poll(() => page.evaluate(() => window.__heard), { timeout: 8000 }).toEqual(['add the lights']);
  await page.evaluate(() => { stopMic(); __sr.perm = 'denied'; heardMsg = h => { window.__msg = h; }; });
  await expect.poll(() => page.evaluate(() => __sr.live)).toBe(false);
  await page.evaluate(() => { lastTap = Date.now(); startMic(); });
  await expect.poll(() => page.evaluate(() => window.__msg || '')).toContain('Permissions › Microphone');
  expect(await page.evaluate(() => window.__msg)).not.toContain('iPhone');
  expect(errors).toEqual([]);
});

test('only Google sign-in, and only after a grown-up’s birth year', async ({ page }) => {
  const errors = await openAndroid(page);
  await page.addInitScript(() => {
    window.FBX = { onUser: cb => { window.__user = cb; setTimeout(() => cb(null), 5); }, signInWithToken: async (t, n) => { window.__cred = [t, n]; __user({ uid: 'u1', email: 'a@b.c' }); }, listKids: async () => [], getMeta: async () => null, getScripts: async () => null, isAdmin: async () => false };
  });
  await page.evaluate(() => { localStorage.removeItem('sm_mode'); ACCT.mode = ''; authView(); });
  await expect(page.locator('#gIn')).toBeVisible();
  await expect(page.locator('#aplIn')).toHaveCount(0);
  await page.locator('#gIn').tap();
  await page.locator('#guYear').fill(String(new Date().getFullYear() - 11));
  await page.locator('#guGo').tap();
  await expect(page.locator('#authMsg')).toContainText('ask a grown-up');
  expect(await page.evaluate(() => sessionStorage.getItem('__clientId'))).toBe(null);
  await page.locator('#gIn').tap();
  await page.locator('#guYear').fill('1984');
  await page.locator('#guGo').tap();
  await expect(page.locator('#vAuth')).toContainText('Create a parent PIN');
  expect(await page.evaluate(() => [window.__cred, sessionStorage.getItem('__clientId') === GCID])).toEqual([['google-token', undefined], true]);
  expect(errors).toEqual([]);
});

test('a file is handed to the phone’s share sheet', async ({ page }) => {
  await openAndroid(page);
  await page.evaluate(() => NATIVE.shareFile(new Blob(['a,b'], { type: 'text/csv;charset=utf-8' }), 'list.csv'));
  expect(await page.evaluate(() => window.__shared)).toEqual({ name: 'list.csv', type: 'text/csv', text: 'a,b' });
});

test('says what Google said when sign-in ends, so a set-up problem isn’t taken for a change of mind', async ({ page }) => {
  await openAndroid(page);
  const said = await page.evaluate(async () => {
    const out = [], go = async (code, message) => {
      Capacitor.Plugins.ParentSignIn.google = async () => { throw Object.assign(new Error(message), { code }); };
      const p = NATIVE.signIn('google', t => { out[0] = t; });
      document.getElementById('guYear').value = '1984'; document.getElementById('guGo').click();
      await p; return out[0];
    };
    return [await go('failed', '[16] Account reauth failed.'), await go('cancelled', 'activity is cancelled by the user.')];
  });
  expect(said[0]).toBe('Sign-in didn’t work: [16] Account reauth failed.');
  expect(said[1]).toContain('Sign-in was cancelled');
  expect(said[1]).toContain('Google said: activity is cancelled by the user.');
});
});
