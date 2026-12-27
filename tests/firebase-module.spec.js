// js/firebase.js itself, with stand-ins for Google's Firebase files: how it adds a child, sends feedback and deletes an account.
// The database rules it must satisfy are tested in tests/rules.
const { test, expect } = require('@playwright/test');

const AUTH = `
const T = window.__t;
export const browserLocalPersistence = {}, browserPopupRedirectResolver = {};
export const initializeAuth = () => ({ get currentUser() { return T.user } });
export class GoogleAuthProvider { setCustomParameters() {} static credential(t) { return { google: t } } }
export class OAuthProvider { constructor(id) { this.id = id } credential(o) { return Object.assign({ id: this.id }, o) } }
export const onAuthStateChanged = () => {};
export const reauthenticateWithCredential = async (u, c) => { T.calls.push('reauth ' + (c.idToken || c.google) + ' ' + (c.rawNonce || '')) };
export const deleteUser = async () => { T.calls.push('deleteUser') };`;
// a tiny Firestore: documents by path in __t.db, and __t.refuse(path, data) plays the part of the rules
const STORE = `
const T = window.__t, deny = () => Object.assign(new Error('denied'), { code: 'permission-denied' });
export const initializeFirestore = () => ({}), getFirestore = initializeFirestore, persistentLocalCache = () => ({}), persistentMultipleTabManager = () => ({});
export const collection = (db, ...p) => ({ path: p.join('/') });
export const doc = (a, ...p) => { const path = a.path ? a.path + '/' + (p[0] || 'new' + (++T.n)) : p.join('/'); return { path, id: path.split('/').pop() } };
const put = l => { for (const [r, d] of l) if (T.refuse(r.path, d)) throw deny(); for (const [r, d] of l) T.db[r.path] = d };
export const setDoc = async (r, d) => put([[r, d]]);
export const writeBatch = () => { const l = []; return { set: (r, d) => l.push([r, d]), commit: async () => put(l) } };
export const getDocs = async c => { if (T.refuse(c.path)) throw deny(); return { docs: Object.keys(T.db).filter(k => k.startsWith(c.path + '/') && !k.slice(c.path.length + 1).includes('/')).map(k => ({ id: k.split('/').pop(), ref: { path: k }, data: () => T.db[k] })) } };
export const deleteDoc = async r => { T.calls.push('delete ' + r.path); delete T.db[r.path] };`;

async function open(page, { provider = 'google.com', native = false, revoke = 200 } = {}) {
  const revoked = [];
  await page.route(/^https?:\/\/(?!localhost)/, r => {
    const u = r.request().url(), js = body => r.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body });
    if (u.endsWith('firebase-app.js')) return js('export const initializeApp = () => ({});');
    if (u.endsWith('firebase-auth.js')) return js(AUTH);
    if (u.endsWith('firebase-firestore.js')) return js(STORE);
    if (u.includes('accounts:revokeToken')) {
      if (r.request().method() === 'POST') revoked.push(r.request().postDataJSON());
      return r.fulfill({ status: r.request().method() === 'POST' ? revoke : 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: '{}' });
    }
    return r.abort();
  });
  await page.addInitScript(({ provider, native }) => {
    window.__t = { db: {}, calls: [], n: 0, refuse: () => false, user: { uid: 'u1', providerData: [{ providerId: provider }], getIdToken: async () => 'firebase-token' } };
    if (native) window.__native = { token: async () => { if (window.__cancel) throw Object.assign(new Error('x'), { code: 'cancelled' }); return { idToken: 'apple-token', nonce: 'raw', code: 'one-time' }; } };
  }, { provider, native });
  await page.goto('/privacy.html'); // a page without the app, so only js/firebase.js runs
  await page.evaluate(async () => { window.NATIVE = window.__native; await import('/js/firebase.js'); });
  return revoked;
}

test('a new child takes the first free place, up to 10', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => {
    const db = __t.db, out = {};
    db['users/u1/children/old'] = { name: 'Old' };
    db['users/u1/children/a'] = {}; db['users/u1/slots/1'] = { cid: 'a' };
    db['users/u1/slots/2'] = { cid: 'deleted-child' };
    const k = await FBX.addKid('u1', { name: 'Veer', st: '{}' });
    out.slot = db['users/u1/children/' + k.id].slot; out.held = db['users/u1/slots/2'].cid === k.id;
    for (let i = 0; i < 8; i++) await FBX.addKid('u1', { name: 'K', st: '{}' });
    out.err = await FBX.addKid('u1', { name: 'K', st: '{}' }).then(() => '', e => e.message);
    out.kids = Object.keys(db).filter(x => x.includes('/children/')).length;
    return out;
  });
  expect(r).toEqual({ slot: 2, held: true, err: 'this account already has the most children it can have', kids: 11 });
});

test('before the new rules are published, a child is still saved', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => {
    __t.refuse = (p, d) => p.includes('/slots') || (d && 'slot' in d);
    const k = await FBX.addKid('u1', { name: 'Veer', st: '{}' });
    return Object.keys(__t.db[('users/u1/children/' + k.id)]).sort();
  });
  expect(r).toEqual(['created', 'name', 'st', 'updated']);
});

test('feedback: five a day, then a clear stop; other errors come through', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => {
    __t.refuse = p => p in __t.db; // a second write to the same id is refused
    const ids = []; for (let i = 0; i < 5; i++) ids.push((await FBX.sendFeedback({ uid: 'u1' })).replace(/_\d+_/, '_day_'));
    return { ids, sixth: await FBX.sendFeedback({ uid: 'u1' }).catch(e => e.code) };
  });
  expect(r).toEqual({ ids: [1, 2, 3, 4, 5].map(n => 'u1_day_' + n), sixth: 'feedback-limit' });
});

const seed = page => page.evaluate(() => Object.assign(__t.db, { 'users/u1/children/a': {}, 'users/u1/slots/1': { cid: 'a' }, 'users/u1': {} }));

test('deleting an Apple account in the iPhone app confirms with Apple, ends the link, then deletes everything', async ({ page }) => {
  const revoked = await open(page, { provider: 'apple.com', native: true });
  await seed(page);
  expect(await page.evaluate(() => FBX.deleteAll('u1'))).toEqual({ appleLeft: false });
  expect(revoked).toEqual([{ providerId: 'apple.com', tokenType: 'CODE', token: 'one-time', idToken: 'firebase-token' }]);
  expect(await page.evaluate(() => __t.calls)).toEqual(['reauth apple-token raw', 'delete users/u1/children/a', 'delete users/u1/slots/1', 'delete users/u1', 'deleteUser']);
  expect(await page.evaluate(() => Object.keys(__t.db))).toEqual([]);
});

test('cancelling at Apple deletes nothing; if Apple’s link can’t be ended, the account still goes and we say so', async ({ page }) => {
  await open(page, { provider: 'apple.com', native: true, revoke: 400 });
  await seed(page);
  expect(await page.evaluate(async () => { window.__cancel = true; return FBX.deleteAll('u1').catch(e => e.code); })).toBe('cancelled');
  expect(await page.evaluate(() => __t.calls)).toEqual([]);
  expect(await page.evaluate(async () => { window.__cancel = false; return FBX.deleteAll('u1'); })).toEqual({ appleLeft: true });
  expect(await page.evaluate(() => __t.calls.slice(-1)[0])).toBe('deleteUser');
});

test('deleting a Google account never contacts Apple', async ({ page }) => {
  const revoked = await open(page);
  await seed(page);
  expect(await page.evaluate(() => FBX.deleteAll('u1'))).toEqual({ appleLeft: false });
  expect(revoked).toEqual([]);
  expect(await page.evaluate(() => __t.calls)).not.toContain('reauth');
});
