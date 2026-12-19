// Database rule tests. Run: npm run test:rules (starts the Firestore emulator)
import { test, before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, deleteDoc, collection, getDocs } from 'firebase/firestore';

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
