// Sends the daily practice reminders. Run by .github/workflows/reminders.yml every 30 minutes.
// Needs FIREBASE_SERVICE_ACCOUNT: the JSON key of a Firebase service account (GitHub secret).
// Reads every users/{uid}/devices/{id}, sends to the ones that are due, and records the day in 'sent'.
// Devices whose push token no longer works (app removed, notifications reset) are turned off.
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { isDue, message } from './due.mjs';

const key = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!key) { console.log('FIREBASE_SERVICE_ACCOUNT is not set, so no reminders are sent.'); process.exit(0); }
const app = initializeApp({ credential: cert(JSON.parse(key)) });
const db = getFirestore(app), fcm = getMessaging(app);
const LINK = process.env.APP_URL || 'https://sharmilaanand.github.io/talk-arcade/';
const dry = process.argv.includes('--dry-run');

const snap = await db.collectionGroup('devices').get();
let sent = 0, off = 0, failed = 0;
for (const doc of snap.docs) {
  const d = doc.data(), day = isDue(d);
  if (!day) continue;
  const { title, body } = message(d);
  if (dry) { console.log('would send to', doc.ref.path, title); continue; }
  try {
    await fcm.send({
      token: d.token,
      data: { title, body, link: LINK + '?source=reminder' },
      webpush: { headers: { Urgency: 'normal', TTL: String(3 * 3600) }, fcmOptions: { link: LINK + '?source=reminder' } },
    });
    await doc.ref.update({ sent: day });
    sent++;
  } catch (e) {
    const code = e.code || e.errorInfo?.code || '';
    if (/registration-token-not-registered|invalid-registration-token|invalid-argument/.test(code)) {
      await doc.ref.update({ on: false, token: '' }); off++;
    } else { failed++; console.warn('send failed', doc.ref.path, code || e.message); }
  }
}
console.log(`${snap.size} devices checked: ${sent} reminders sent, ${off} dead tokens turned off, ${failed} failed.`);
if (failed && !sent) process.exit(1);
