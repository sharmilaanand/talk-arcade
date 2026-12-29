// Sends a signed app bundle to Google Play. Used by .github/workflows/android.yml:
//   PLAY_SERVICE_ACCOUNT_JSON=… node scripts/play-upload.js <file.aab> <track>
// Uses only Google's own Play Developer API and Node, so no other company's code sees the key.
const fs = require('fs'), crypto = require('crypto');
const APP = 'in.speechmantra.app', HOST = 'https://androidpublisher.googleapis.com';
const [aab, track] = process.argv.slice(2);

async function call(url, opts, what) {
  const r = await fetch(url, opts), text = await r.text();
  let body = {}; try { body = JSON.parse(text); } catch (e) {}
  if (!r.ok) throw Object.assign(new Error(`${what}: ${(body.error && body.error.message) || body.error_description || r.status}`), { status: r.status });
  return body;
}

async function accessToken() {
  let key; try { key = JSON.parse(process.env.PLAY_SERVICE_ACCOUNT_JSON); } catch (e) { throw new Error('The secret PLAY_SERVICE_ACCOUNT_JSON must be the whole text of the .json key file.'); }
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url'), now = Math.floor(Date.now() / 1000);
  const aud = 'https://oauth2.googleapis.com/token';
  const head = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: key.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud, iat: now, exp: now + 3000 });
  const assertion = head + '.' + crypto.sign('sha256', Buffer.from(head), key.private_key).toString('base64url');
  const body = new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion });
  return (await call(aud, { method: 'POST', body }, 'Signing in to Google')).access_token;
}

(async () => {
  const auth = { Authorization: 'Bearer ' + await accessToken() }, json = { ...auth, 'Content-Type': 'application/json' };
  const app = `${HOST}/androidpublisher/v3/applications/${APP}`;
  let edit;
  try { edit = (await call(`${app}/edits`, { method: 'POST', headers: json, body: '{}' }, 'Opening the app in Play Console')).id; }
  catch (e) {
    if (e.status === 404) e.message += '\nThe first version has to be uploaded by hand in Play Console (see ios-app/README.md).';
    if (e.status === 401 || e.status === 403) e.message += '\nIn Play Console › Users and permissions, invite the service account’s email and allow it to release to testing tracks.';
    throw e;
  }
  const { versionCode } = await call(`${HOST}/upload/androidpublisher/v3/applications/${APP}/edits/${edit}/bundles?uploadType=media`,
    { method: 'POST', headers: { ...auth, 'Content-Type': 'application/octet-stream' }, body: fs.readFileSync(aab) }, 'Uploading the app');
  const release = async status => {
    await call(`${app}/edits/${edit}/tracks/${track}`, { method: 'PUT', headers: json, body: JSON.stringify({ track, releases: [{ status, versionCodes: [String(versionCode)] }] }) }, 'Adding it to the test');
    await call(`${app}/edits/${edit}:commit`, { method: 'POST', headers: auth }, 'Saving the release');
  };
  let draft = false;
  // until the app's setup is finished, Google takes new versions only as drafts
  try { await release('completed'); } catch (e) { if (!/draft/i.test(e.message)) throw e; draft = true; await release('draft'); }
  const msg = `Version ${versionCode} is in Google Play, track "${track}"` + (draft ? ', as a draft. Open Play Console › Testing to review it and roll it out.' : '.');
  console.log(msg);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, msg + '\n');
})().catch(e => { console.error('::error::' + e.message.replace(/\n/g, '%0A')); process.exit(1); });
