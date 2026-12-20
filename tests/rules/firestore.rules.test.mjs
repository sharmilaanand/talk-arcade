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

test('a parent can save and read their own child', async () => {
  const db = parent('mum');
  await assertSucceeds(setDoc(doc(db, 'users/mum/children/k1'), kid));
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
  await assertFails(setDoc(doc(db, 'users/mum/children/k1'), { ...kid, pro: true }));
  await assertFails(setDoc(doc(db, 'users/mum/children/k1'), { ...kid, st: { stars: 3 } }));
  await assertFails(setDoc(doc(db, 'users/mum/children/k1'), { ...kid, st: 'x'.repeat(900001) }));
  await assertFails(setDoc(doc(db, 'users/mum/children/k1'), { ...kid, name: 'x'.repeat(61) }));
  await assertFails(setDoc(doc(db, 'users/mum'), { pro: true }, { merge: true }));
  await assertFails(setDoc(doc(db, 'users/mum'), { pinH: 1234 }, { merge: true }));
});

test('nothing outside users/ can be read or written', async () => {
  const db = parent('mum');
  await assertFails(setDoc(doc(db, 'other/x'), { a: 1 }));
  await assertFails(getDoc(doc(db, 'other/x')));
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

test('a signed-in parent can send feedback as themselves, but cannot read it back', async () => {
  const db = parent('mum');
  await assertSucceeds(setDoc(doc(db, 'feedback/f1'), fb('mum')));
  const { email, ...noEmail } = fb('mum');
  await assertSucceeds(setDoc(doc(db, 'feedback/f2'), { ...noEmail, type: 'bug' }));
  await assertFails(getDoc(doc(db, 'feedback/f1')));
  await assertFails(getDocs(collection(db, 'feedback')));
  await assertFails(updateDoc(doc(db, 'feedback/f1'), { status: 'done' }));
  await assertFails(deleteDoc(doc(db, 'feedback/f1')));
});

test('bad feedback is refused: not signed in, someone else’s uid, unknown type or fields, empty or too long', async () => {
  await assertFails(setDoc(doc(nobody(), 'feedback/f1'), fb('mum')));
  const db = parent('mum');
  await assertFails(setDoc(doc(db, 'feedback/f1'), fb('dad')));
  await assertFails(setDoc(doc(db, 'feedback/f1'), { ...fb('mum'), type: 'spam' }));
  await assertFails(setDoc(doc(db, 'feedback/f1'), { ...fb('mum'), extra: 1 }));
  await assertFails(setDoc(doc(db, 'feedback/f1'), { ...fb('mum'), text: 'hi' }));
  await assertFails(setDoc(doc(db, 'feedback/f1'), { ...fb('mum'), text: 'x'.repeat(1001) }));
  await assertFails(setDoc(doc(db, 'feedback/f1'), { ...fb('mum'), status: 'done' }));
  await assertFails(setDoc(doc(db, 'feedback/f1'), { ...fb('mum'), ctx: 'x'.repeat(501) }));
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
