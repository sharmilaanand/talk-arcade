// Database rule tests. Run: npm run test:rules (starts the Firestore emulator)
import { test, before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, deleteDoc, collection, getDocs, writeBatch, updateDoc } from 'firebase/firestore';

let env;
before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'speech-mantra-test',
    firestore: { rules: readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8181 },
  });
});
after(() => env.cleanup());
beforeEach(() => env.clearFirestore());

const parent = uid => env.authenticatedContext(uid).firestore();
const nobody = () => env.unauthenticatedContext().firestore();
const kid = { name: 'Veer', st: JSON.stringify({ stars: 3 }), created: 1, updated: 2 };
// a new child is written together with the place it takes, as js/firebase.js does
const addKid = (db, cid, n, extra = {}, uid = 'mum') => { const b = writeBatch(db); b.set(doc(db, `users/${uid}/slots/${n}`), { cid }); b.set(doc(db, `users/${uid}/children/${cid}`), { ...kid, slot: n, ...extra }); return b.commit(); };
const seedKid = (cid = 'k1') => env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'users/mum/children/' + cid), kid));

test('a parent can save and read their own child', async () => {
  const db = parent('mum');
  await assertSucceeds(addKid(db, 'k1', 1));
  await assertSucceeds(setDoc(doc(db, 'users/mum/children/k1'), { st: '{}', updated: 3 }, { merge: true }));
  await assertSucceeds(getDoc(doc(db, 'users/mum/children/k1')));
  await assertSucceeds(getDocs(collection(db, 'users/mum/children')));
  await assertSucceeds(deleteDoc(doc(db, 'users/mum/children/k1')));
});

test('a parent can save their PIN hash and last child', async () => {
  const db = parent('mum');
  await assertSucceeds(setDoc(doc(db, 'users/mum'), { pinH: 'a'.repeat(64) }, { merge: true }));
  await assertSucceeds(setDoc(doc(db, 'users/mum'), { lastKid: 'k1' }, { merge: true }));
  await assertSucceeds(getDoc(doc(db, 'users/mum')));
  await assertSucceeds(deleteDoc(doc(db, 'users/mum')));
});

test('another parent cannot read or change my children', async () => {
  await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'users/mum/children/k1'), kid));
  const db = parent('stranger');
  await assertFails(getDoc(doc(db, 'users/mum/children/k1')));
  await assertFails(getDocs(collection(db, 'users/mum/children')));
  await assertFails(setDoc(doc(db, 'users/mum/children/k1'), kid));
  await assertFails(deleteDoc(doc(db, 'users/mum/children/k1')));
  await assertFails(getDoc(doc(db, 'users/mum')));
});

test('someone not signed in gets nothing', async () => {
  await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'users/mum/children/k1'), kid));
  const db = nobody();
  await assertFails(getDoc(doc(db, 'users/mum/children/k1')));
  await assertFails(getDocs(collection(db, 'users')));
  await assertFails(setDoc(doc(db, 'users/mum/children/k2'), kid));
});

test('unknown fields, wrong types and oversized saves are refused', async () => {
  const db = parent('mum');
  const bad = [{ pro: true }, { st: { stars: 3 } }, { st: 'x'.repeat(150001) }, { name: 'x'.repeat(61) }];
  for (const x of bad) await assertFails(addKid(db, 'k1', 1, x));
  await assertSucceeds(addKid(db, 'k1', 1, { st: 'x'.repeat(150000) }));
  for (const x of bad) await assertFails(setDoc(doc(db, 'users/mum/children/k1'), { ...kid, ...x }));
  await assertFails(setDoc(doc(db, 'users/mum'), { pro: true }, { merge: true }));
  await assertFails(setDoc(doc(db, 'users/mum'), { pinH: 1234 }, { merge: true }));
});

test('nothing outside users/ can be read or written', async () => {
  const db = parent('mum');
  await assertFails(setDoc(doc(db, 'other/x'), { a: 1 }));
  await assertFails(getDoc(doc(db, 'other/x')));
});

test('an account can have 10 children, not 11, whichever way it tries', async () => {
  const db = parent('mum');
  for (let n = 1; n <= 10; n++) await assertSucceeds(addKid(db, 'c' + n, n));
  await assertFails(addKid(db, 'c11', 11));
  await assertFails(addKid(db, 'c11', 0));
  await assertFails(addKid(db, 'c11', 3));                                           // place 3 is taken
  await assertFails(setDoc(doc(db, 'users/mum/children/c11'), kid));                 // no place
  await assertFails(setDoc(doc(db, 'users/mum/children/c11'), { ...kid, slot: 3 })); // someone else's place
  await assertFails(deleteDoc(doc(db, 'users/mum/slots/3')));                        // can't free a place that's in use
  await assertFails(setDoc(doc(db, 'users/mum/slots/x'), { cid: 'c11' }));
  // two children can't share one place in the same write
  await assertSucceeds(deleteDoc(doc(db, 'users/mum/children/c3')));
  const b = writeBatch(db);
  b.set(doc(db, 'users/mum/slots/3'), { cid: 'x1' });
  for (const c of ['x1', 'x2']) b.set(doc(db, 'users/mum/children/' + c), { ...kid, slot: 3 });
  await assertFails(b.commit());
  // a deleted child's place can be used again
  await assertSucceeds(addKid(db, 'c11', 3));
  await assertFails(addKid(db, 'c12', 3));
});

test('a child added before places existed still saves and can be deleted', async () => {
  await seedKid('old');
  const db = parent('mum');
  await assertSucceeds(setDoc(doc(db, 'users/mum/children/old'), { st: '{"stars":4}', name: 'Veer', updated: 3 }, { merge: true }));
  await assertSucceeds(addKid(db, 'new', 1));
  await assertSucceeds(deleteDoc(doc(db, 'users/mum/children/old')));
});

test('places belong to one parent, and go when the account is deleted', async () => {
  const db = parent('mum');
  await assertSucceeds(addKid(db, 'c1', 1));
  await assertFails(getDocs(collection(parent('stranger'), 'users/mum/slots')));
  await assertFails(setDoc(doc(parent('stranger'), 'users/mum/slots/2'), { cid: 'z' }));
  await assertSucceeds(getDocs(collection(db, 'users/mum/slots')));
  await assertSucceeds(deleteDoc(doc(db, 'users/mum/children/c1')));
  await assertSucceeds(deleteDoc(doc(db, 'users/mum/slots/1')));
});

test('four years of daily practice in every world fits the size limit', async () => {
  const days = {}, sessions = {};
  for (let i = 0; i < 4 * 365; i++) days[new Date(1.7e12 + i * 864e5).toISOString().slice(0, 10)] = { tries: 120, words: 480, heard: 118, stars: 340, sessions: 9 };
  for (let i = 0; i < 200; i++) sessions['world' + i] = 250;
  const faces = Object.fromEntries(Array.from({ length: 12 }, (_, i) => ['Friend' + i, { name: 'Fourteenletters' }]));
  const st = JSON.stringify({ name: 'Veer', stars: 99999, days, sessions, faces, stickers: Array.from({ length: 300 }, (_, i) => 'sticker' + i) });
  console.log('heavy profile:', st.length, 'characters');
  await seedKid();
  await assertSucceeds(setDoc(doc(parent('mum'), 'users/mum/children/k1'), { st, updated: 3 }, { merge: true }));
});

// sentence scripts: everyone signed in reads, only admins save, and every save is logged
const scripts = ver => ({ data: JSON.stringify({ 'len:Are you okay?#2': 'Are you okay now?' }), ver, by: 'Ms Rao', updated: Date.now() });
const entry = (uid, ver) => ({ at: Date.now(), by: 'Ms Rao', uid, id: 'len:Are you okay?#2', where: 'First Aid', from: 'Are you okay now?', to: 'Are you okay, friend?', note: 'why', act: 'edit', ver });
const makeAdmin = uid => env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'admins/' + uid), { note: 'therapist' }));
const saveWithLog = (db, uid, ver) => { const b = writeBatch(db); b.set(doc(db, 'config/scripts'), scripts(ver)); b.set(doc(collection(db, 'scriptLog')), entry(uid, ver)); return b.commit(); };

test('any signed-in parent can read the scripts, someone not signed in cannot', async () => {
  await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'config/scripts'), scripts(1)));
  await assertSucceeds(getDoc(doc(parent('mum'), 'config/scripts')));
  await assertFails(getDoc(doc(nobody(), 'config/scripts')));
});

test('an admin saves the scripts with log entries; the version must go up by one', async () => {
  await makeAdmin('slp');
  const db = parent('slp');
  await assertSucceeds(getDoc(doc(db, 'admins/slp')));
  await assertSucceeds(saveWithLog(db, 'slp', 1));
  await assertSucceeds(saveWithLog(db, 'slp', 2));
  await assertFails(saveWithLog(db, 'slp', 2));   // someone else saved first
  await assertFails(saveWithLog(db, 'slp', 5));
  await assertSucceeds(getDocs(collection(db, 'scriptLog')));
});

test('a log entry must match a save, and cannot be changed or deleted', async () => {
  await makeAdmin('slp');
  const db = parent('slp');
  await assertSucceeds(saveWithLog(db, 'slp', 1));
  await assertFails(setDoc(doc(db, 'scriptLog/x'), entry('slp', 7)));          // no matching save
  await assertFails(setDoc(doc(db, 'scriptLog/y'), entry('someoneelse', 1)));  // must be my own uid
  const q = await getDocs(collection(db, 'scriptLog'));
  await assertFails(updateDoc(q.docs[0].ref, { note: 'changed' }));
  await assertFails(deleteDoc(q.docs[0].ref));
  await assertFails(deleteDoc(doc(db, 'config/scripts')));
});

test('a parent who is not an admin cannot save scripts, read the log or make themselves admin', async () => {
  const db = parent('mum');
  await assertFails(saveWithLog(db, 'mum', 1));
  await assertFails(setDoc(doc(db, 'config/scripts'), scripts(1)));
  await assertFails(getDocs(collection(db, 'scriptLog')));
  await assertFails(setDoc(doc(db, 'admins/mum'), { yes: true }));
  await assertFails(getDoc(doc(db, 'admins/slp')));
});

test('an admin cannot add unknown fields to the scripts', async () => {
  await makeAdmin('slp');
  const db = parent('slp');
  await assertFails(setDoc(doc(db, 'config/scripts'), { ...scripts(1), extra: 1 }));
  await assertFails(setDoc(doc(db, 'config/scripts'), { ...scripts(1), data: { a: 1 } }));
});

const device = { token: 'tok-123', on: true, time: '18:00', tz: 'Asia/Kolkata', kid: 'Veer', seen: '2026-12-20', plat: 'ios', updated: 1 };

test('a parent can save, change and remove a reminder device of their own', async () => {
  const db = parent('mum');
  await assertSucceeds(setDoc(doc(db, 'users/mum/devices/d1'), device));
  await assertSucceeds(setDoc(doc(db, 'users/mum/devices/d1'), { time: '07:30', seen: '2026-12-21' }, { merge: true }));
  await assertSucceeds(getDoc(doc(db, 'users/mum/devices/d1')));
  await assertSucceeds(deleteDoc(doc(db, 'users/mum/devices/d1')));
});

test('nobody else can read or write my reminder devices', async () => {
  await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'users/mum/devices/d1'), device));
  await assertFails(getDoc(doc(parent('dad'), 'users/mum/devices/d1')));
  await assertFails(setDoc(doc(parent('dad'), 'users/mum/devices/d2'), device));
  await assertFails(getDoc(doc(nobody(), 'users/mum/devices/d1')));
});

test('reminder devices refuse bad times, wrong types and unknown fields', async () => {
  const db = parent('mum');
  await assertFails(setDoc(doc(db, 'users/mum/devices/d1'), { ...device, time: '25:00' }));
  await assertFails(setDoc(doc(db, 'users/mum/devices/d1'), { ...device, on: 'yes' }));
  await assertFails(setDoc(doc(db, 'users/mum/devices/d1'), { ...device, extra: 1 }));
  await assertFails(setDoc(doc(db, 'users/mum/devices/d1'), { ...device, token: 'x'.repeat(5000) }));
});

// feedback: anyone signed in sends as themselves; only admins read it and mark it done
const fb = uid => ({ type: 'missing', text: 'He loves phone models, please add a phone shop world', uid, email: 'mum@example.com', ctx: 'App 1 · Theme: Christmas', at: Date.now(), status: 'new' });
const day = Math.floor(Date.now() / 864e5), fid = (uid, n, d = day) => `feedback/${uid}_${d}_${n}`;

test('a signed-in parent can send feedback as themselves, but cannot read it back', async () => {
  const db = parent('mum');
  await assertSucceeds(setDoc(doc(db, fid('mum', 1)), fb('mum')));
  const { email, ...noEmail } = fb('mum');
  await assertSucceeds(setDoc(doc(db, fid('mum', 2)), { ...noEmail, type: 'bug' }));
  await assertFails(getDoc(doc(db, fid('mum', 1))));
  await assertFails(getDocs(collection(db, 'feedback')));
  await assertFails(updateDoc(doc(db, fid('mum', 1)), { status: 'done' }));
  await assertFails(deleteDoc(doc(db, fid('mum', 1))));
});

test('bad feedback is refused: not signed in, someone else’s uid, unknown type or fields, empty or too long', async () => {
  await assertFails(setDoc(doc(nobody(), fid('mum', 1)), fb('mum')));
  const db = parent('mum');
  await assertFails(setDoc(doc(db, fid('mum', 1)), fb('dad')));
  await assertFails(setDoc(doc(db, fid('mum', 1)), { ...fb('mum'), type: 'spam' }));
  await assertFails(setDoc(doc(db, fid('mum', 1)), { ...fb('mum'), extra: 1 }));
  await assertFails(setDoc(doc(db, fid('mum', 1)), { ...fb('mum'), text: 'hi' }));
  await assertFails(setDoc(doc(db, fid('mum', 1)), { ...fb('mum'), text: 'x'.repeat(1001) }));
  await assertFails(setDoc(doc(db, fid('mum', 1)), { ...fb('mum'), status: 'done' }));
  await assertFails(setDoc(doc(db, fid('mum', 1)), { ...fb('mum'), ctx: 'x'.repeat(501) }));
});

test('an account can send 5 feedback messages a day, and only under its own id', async () => {
  const db = parent('mum');
  for (let n = 1; n <= 5; n++) await assertSucceeds(setDoc(doc(db, fid('mum', n)), fb('mum')));
  await assertFails(setDoc(doc(db, fid('mum', 5)), { ...fb('mum'), text: 'one more' }));
  for (const id of [fid('mum', 6), fid('mum', 0), fid('mum', 1, day + 1), fid('mum', 1, day - 1), fid('dad', 1), 'feedback/random']) await assertFails(setDoc(doc(db, id), fb('mum')));
  await assertSucceeds(setDoc(doc(parent('dad'), fid('dad', 1)), fb('dad')));
});

test('an admin can read feedback and mark it done, but not change what was said or delete it', async () => {
  await env.withSecurityRulesDisabled(c => setDoc(doc(c.firestore(), 'feedback/f1'), fb('mum')));
  await makeAdmin('slp');
  const db = parent('slp');
  await assertSucceeds(getDocs(collection(db, 'feedback')));
  await assertSucceeds(updateDoc(doc(db, 'feedback/f1'), { status: 'done' }));
  await assertSucceeds(updateDoc(doc(db, 'feedback/f1'), { status: 'new' }));
  await assertFails(updateDoc(doc(db, 'feedback/f1'), { status: 'deleted' }));
  await assertFails(updateDoc(doc(db, 'feedback/f1'), { text: 'changed' }));
  await assertFails(deleteDoc(doc(db, 'feedback/f1')));
});

// Pro access: admins give Pro free by email; a parent reads only their own entry
const withEmail = (uid, email, verified = true) => env.authenticatedContext(uid, { email, email_verified: verified }).firestore();
const grant = { email: 'friend@example.com', note: 'Therapist', until: null, by: 'admin@example.com', at: 1 };
const plog = { at: 1, by: 'admin@example.com', uid: 'boss', email: 'friend@example.com', act: 'add', note: 'Therapist' };

test('an admin can add, list and remove Pro access, and each change is logged', async () => {
  await makeAdmin('boss');
  const db = withEmail('boss', 'admin@example.com');
  const b = writeBatch(db);
  b.set(doc(db, 'proGrants/friend@example.com'), grant);
  b.set(doc(collection(db, 'proLog')), plog);
  await assertSucceeds(b.commit());
  await assertSucceeds(getDocs(collection(db, 'proGrants')));
  await assertSucceeds(getDocs(collection(db, 'proLog')));
  await assertSucceeds(setDoc(doc(db, 'proGrants/friend@example.com'), { ...grant, until: 1999999999999 }));
  await assertSucceeds(deleteDoc(doc(db, 'proGrants/friend@example.com')));
});

test('Pro access entries must be well formed', async () => {
  await makeAdmin('boss');
  const db = withEmail('boss', 'admin@example.com');
  await assertFails(setDoc(doc(db, 'proGrants/Friend@Example.com'), { ...grant, email: 'Friend@Example.com' }));
  await assertFails(setDoc(doc(db, 'proGrants/friend@example.com'), { ...grant, email: 'other@example.com' }));
  await assertFails(setDoc(doc(db, 'proGrants/not-an-email'), { ...grant, email: 'not-an-email' }));
  await assertFails(setDoc(doc(db, 'proGrants/friend@example.com'), { ...grant, extra: 1 }));
  await assertFails(setDoc(doc(db, 'proGrants/friend@example.com'), { ...grant, note: 'x'.repeat(121) }));
  await assertFails(setDoc(doc(collection(db, 'proLog')), { ...plog, uid: 'someone' }));
  await assertFails(setDoc(doc(collection(db, 'proLog')), { ...plog, act: 'edit' }));
});

test('a parent can read only their own Pro access entry, and cannot add one', async () => {
  await env.withSecurityRulesDisabled(c => Promise.all([
    setDoc(doc(c.firestore(), 'proGrants/friend@example.com'), grant),
    setDoc(doc(c.firestore(), 'proGrants/other@example.com'), { ...grant, email: 'other@example.com' })]));
  const me = withEmail('fr', 'Friend@Example.com');
  await assertSucceeds(getDoc(doc(me, 'proGrants/friend@example.com')));
  // a parent with no entry can still look for their own (the app does this on every sign-in)
  await assertSucceeds(getDoc(doc(withEmail('nb', 'nobody@example.com'), 'proGrants/nobody@example.com')));
  await assertFails(getDoc(doc(me, 'proGrants/nobody@example.com')));
  await assertFails(getDoc(doc(me, 'proGrants/other@example.com')));
  await assertFails(getDocs(collection(me, 'proGrants')));
  await assertFails(getDocs(collection(me, 'proLog')));
  await assertFails(setDoc(doc(me, 'proGrants/me2@example.com'), { ...grant, email: 'me2@example.com' }));
  await assertFails(deleteDoc(doc(me, 'proGrants/friend@example.com')));
  // an email the sign-in provider hasn't verified doesn't count
  const unverified = withEmail('x', 'friend@example.com', false);
  await assertFails(getDoc(doc(unverified, 'proGrants/friend@example.com')));
  await assertFails(getDoc(doc(nobody(), 'proGrants/friend@example.com')));
});
