// Cloud save with a fake Firebase: face photos and the answer log stay on the phone.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

const PHOTO = 'data:image/jpeg;base64,' + 'A'.repeat(200);
const LOG = [{ d: '2026-12-18', w: 'w6', q: 'Add the lights.', a: 'add the lights', n: 3 }];

// window.FBX stand-in: one signed-in parent with one child; saves are recorded in localStorage
function fakeFirebase(kid) {
  const db = JSON.parse(sessionStorage.getItem('__cloud') || 'null') || { kids: [kid], saves: [] };
  const keep = () => { sessionStorage.setItem('__cloud', JSON.stringify(db)); };
  keep();
  window.FBX = {
    onUser: cb => setTimeout(() => cb({ uid: 'u1', email: 'parent@example.com', displayName: 'Parent' }), 0),
    listKids: async () => db.kids.map(k => Object.assign({}, k)),
    getMeta: async () => ({ pinH: '', lastKid: kid.id }),
    setMeta: async () => {},
    saveKid: async (uid, cid, data) => { db.saves.push(data); Object.assign(db.kids.find(k => k.id === cid), data); keep(); },
    addKid: async () => { throw new Error('not in this test'); },
    signOut: async () => {}, deleteKid: async () => {}, deleteAll: async () => {},
  };
}

async function signIn(page, kid, local) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(([k, l]) => {
    if (!sessionStorage.getItem('__seeded')) {
      sessionStorage.setItem('__seeded', '1');
      localStorage.clear();
      localStorage.setItem('sm_mode', 'cloud');
      localStorage.setItem('sm_setup', '1');
      if (l) localStorage.setItem('sm_u1_' + k.id, JSON.stringify(l));
    }
  }, [kid, local]);
  await page.addInitScript(fakeFirebase, kid);
  await page.goto('/');
  const splash = page.locator('#splash');
  await expect(page.locator('#vHome')).toBeVisible({ timeout: 15000 });
  if (await splash.isVisible().catch(() => false)) await splash.click();
  // make a change so the app saves to the cloud
  await page.locator('.thm[data-th="shelter"]').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')).saves.length)).toBeGreaterThan(0);
  const cloud = await page.evaluate(() => JSON.parse(JSON.parse(sessionStorage.getItem('__cloud')).saves.slice(-1)[0].st));
  const device = await page.evaluate(id => JSON.parse(localStorage.getItem('sm_u1_' + id)), kid.id);
  return { cloud, device, errors };
}

test('an old cloud copy with photos is cleaned up, and the phone keeps them', async ({ page }) => {
  const st = { name: 'Veer', stars: 10, sessions: { w6: 2 }, faces: { Rio: { name: 'Arjun', photo: PHOTO } }, log: LOG };
  const { cloud, device, errors } = await signIn(page, { id: 'k1', name: 'Veer', st: JSON.stringify(st) }, null);
  expect(cloud.stars).toBe(10);
  expect(cloud.log).toBeUndefined();
  expect(cloud.faces.Rio).toEqual({ name: 'Arjun' });
  expect(device.faces.Rio.photo).toBe(PHOTO);
  expect(device.log).toEqual(LOG);
  expect(errors).toEqual([]);
});

test('newer progress from another device keeps this phone\'s photos and answer log', async ({ page }) => {
  const st = { name: 'Veer', stars: 40, sessions: { w6: 5, w7: 3 }, faces: { Rio: { name: 'Arjun' } } };
  const local = { name: 'Veer', stars: 10, sessions: { w6: 2 }, faces: { Rio: { name: 'Arjun', photo: PHOTO } }, log: LOG };
  const { cloud, device, errors } = await signIn(page, { id: 'k1', name: 'Veer', st: JSON.stringify(st) }, local);
  expect(device.stars).toBe(40);
  expect(device.faces.Rio.photo).toBe(PHOTO);
  expect(device.log).toEqual(LOG);
  expect(cloud.stars).toBe(40);
  expect(JSON.stringify(cloud)).not.toContain('base64');
  expect(cloud.log).toBeUndefined();
  expect(errors).toEqual([]);
});

test('coming back from Google shows a loading screen, not the Welcome page', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 1 });
  await page.addInitScript(() => {
    localStorage.setItem('sm_mode', 'cloud'); sessionStorage.setItem('sm_gstate', 'S1');
    const kids = [{ id: 'k0', name: 'Veer', st: JSON.stringify({ name: 'Veer', stars: 5 }), created: 1 }];
    let user = null; const cbs = [];
    window.FBX = {
      onUser: cb => { cbs.push(cb); setTimeout(() => cb(user), 200); },
      signInWithToken: () => new Promise(r => setTimeout(() => { user = { uid: 'u1' }; cbs.forEach(c => c(user)); r(); }, 800)),
      listKids: () => new Promise(r => setTimeout(() => r(kids), 800)),
      getMeta: async () => ({ lastKid: 'k0' }), setMeta: async () => {}, saveKid: async () => {},
    };
  });
  await page.goto('/#state=S1&id_token=TOK');
  await expect(page.locator('.loadbox h2')).toHaveText('Signing you in…');
  await expect(page.locator('#gIn')).toHaveCount(0);
  await expect(page.locator('.loadbox h2')).toHaveText('Loading your profiles…');
  await expect(page.locator('#vHome')).toBeVisible({ timeout: 10000 });
  expect(errors).toEqual([]);
});
