// Run: npm run test:reminders
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isDue, localNow, message } from './due.mjs';

const dev = { on: true, token: 't', time: '18:00', tz: 'Asia/Kolkata' };
// 18:10 in India = 12:40 UTC
const at = (utc) => new Date('2026-12-20T' + utc + 'Z');

test('local time follows the device time zone', () => {
  assert.deepEqual(localNow('Asia/Kolkata', at('12:40:00')), { day: '2026-12-20', min: 18 * 60 + 10 });
  assert.deepEqual(localNow('America/New_York', at('03:00:00')), { day: '2026-12-19', min: 22 * 60 });
  assert.equal(localNow('Not/AZone', at('12:40:00')).min, 12 * 60 + 40);
});

test('due once the reminder time has passed that day', () => {
  assert.equal(isDue(dev, at('12:29:00')), false);
  assert.equal(isDue(dev, at('12:30:00')), '2026-12-20');
  assert.equal(isDue(dev, at('14:00:00')), '2026-12-20');
});

test('never more than 3 hours late', () => {
  assert.equal(isDue(dev, at('15:31:00')), false);
});

test('skipped if sent or opened today, or turned off', () => {
  assert.equal(isDue({ ...dev, sent: '2026-12-20' }, at('12:40:00')), false);
  assert.equal(isDue({ ...dev, seen: '2026-12-20' }, at('12:40:00')), false);
  assert.equal(isDue({ ...dev, seen: '2026-12-19', sent: '2026-12-19' }, at('12:40:00')), '2026-12-20');
  assert.equal(isDue({ ...dev, on: false }, at('12:40:00')), false);
  assert.equal(isDue({ ...dev, token: '' }, at('12:40:00')), false);
  assert.equal(isDue({ ...dev, time: 'soon' }, at('12:40:00')), false);
});

test('message names the child when known', () => {
  assert.match(message({ kid: 'Veer' }).title, /Veer/);
  assert.equal(message({}).title, 'Time to talk! 🗣️');
});
