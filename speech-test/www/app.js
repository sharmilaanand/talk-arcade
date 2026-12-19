/* Speech Test: how well each listening engine hears him, scored with Speech Mantra's own matching (score.js). */
{
const $ = id => document.getElementById(id);
const LANG = 'en-IN';
const SENTENCES = [
  'Add the lights.', 'Hang the red balls.', 'Roll a big snowball.', 'Give the duck peas.',
  'Pin the Taj Mahal.', 'Wash the cut.', 'Are you okay, Teddy?', 'I want pizza, please.',
  'More cheese, please.', 'Can I have a mango?', 'The elephant is big.', 'I see a giraffe.',
  'First, I was running.', 'The dog is hungry.', 'Fly to the Eiffel Tower.', 'Put the plaster on.',
  'The cake tastes sweet.', 'I need a tissue.', 'Can I have water?', 'Thank you for helping me.',
];
const PASS = 0.7; // same as the app: 70% of the key words heard

/* ---------- engines ---------- */
const native = window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.SpeechRecognition;
const WebSR = window.SpeechRecognition || window.webkitSpeechRecognition;
const ENGINES = [
  { id: 'apple', name: 'Apple recognizer (standard)', native: true, opts: {},
    note: 'Apple’s usual recognizer. Audio may go to Apple’s servers.' },
  { id: 'apple-device', name: 'Apple recognizer, on the phone only', native: true, opts: { useOnDeviceRecognition: true, preferLegacyRecognizer: true },
    note: 'Same recognizer, but no audio leaves the phone. Not every phone has English (India) for this.' },
  { id: 'apple-new', name: 'Apple’s new dictation (iOS 26)', native: true, opts: { useOnDeviceRecognition: true, iosTranscriber: 'dictation' },
    note: 'The newer engine behind keyboard dictation, on the phone. Needs iOS 26 or later.' },
  { id: 'web', name: 'Web speech (like the website)', native: false,
    note: 'The browser’s speech recognition, the same kind the website uses today.' },
];
const usable = e => e.native ? !!native : !!WebSR;

let stopNow = null;
function listen(engine, target, hint, silenceMs, onWords) {
  return new Promise(async done => {
    const t0 = Date.now(); let text = '', first = 0, last = 0, finished = false, timer = null, cleanup = () => {};
    const finish = async (error) => {
      if (finished) return; finished = true; clearInterval(timer); stopNow = null;
      try { await cleanup(); } catch (e) {}
      done({ text: text.trim(), firstMs: first || null, totalMs: Date.now() - t0, error: error || '' });
    };
    const got = t => { text = t || ''; const n = Date.now(); if (text && !first) first = n - t0; last = n; onWords(text); };
    stopNow = () => finish();
    timer = setInterval(() => {
      const n = Date.now();
      if (first && n - last > silenceMs) finish();
      else if (!first && n - t0 > 8000) finish();
      else if (n - t0 > 15000) finish();
    }, 100);
    try {
      if (engine.native) {
        const p = await native.requestPermissions();
        if (p && p.speechRecognition && p.speechRecognition !== 'granted') return finish('permission ' + p.speechRecognition);
        const h1 = await native.addListener('partialResults', e => got((e.matches || [])[0]));
        const h2 = await native.addListener('listeningState', e => { if (e.status === 'stopped') setTimeout(() => finish(), 300); });
        cleanup = async () => { try { await native.stop(); } catch (e) {} h1.remove(); h2.remove(); };
        const o = Object.assign({ language: LANG, maxResults: 3, partialResults: true, popup: false }, engine.opts);
        if (hint) o.contextualStrings = [target.replace(/[.,!?]/g, '')];
        await native.start(o);
      } else {
        const r = new WebSR(); r.lang = LANG; r.interimResults = true; r.continuous = false; r.maxAlternatives = 3;
        r.onresult = e => got([...e.results].map(x => x[0].transcript).join(' '));
        r.onerror = e => { if (e.error !== 'no-speech' && e.error !== 'aborted') finish(e.error); };
        r.onend = () => finish();
        cleanup = async () => { try { r.stop(); } catch (e) {} };
        r.start();
      }
    } catch (e) { finish((e && (e.code || e.message)) || 'start failed'); }
  });
}

/* ---------- state ---------- */
const KEY = 'speechtest_v1';
let S = { tries: [], i: 0, mode: '', hint: false, silence: 2000 };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const engine = () => ENGINES.find(e => e.id === S.mode) || ENGINES.find(usable) || ENGINES[3];

/* ---------- test screen ---------- */
$('mode').innerHTML = ENGINES.map(e => '<option value="' + e.id + '"' + (usable(e) ? '' : ' disabled') + '>' + e.name + (usable(e) ? '' : ' (only in the iPhone app)') + '</option>').join('');
$('mode').value = engine().id; $('hint').checked = !!S.hint; $('silence').value = String(S.silence);
$('mode').onchange = e => { S.mode = e.target.value; save(); showCard(); };
$('hint').onchange = e => { S.hint = e.target.checked; save(); };
$('silence').onchange = e => { S.silence = +e.target.value; save(); };

let busy = false, tryNo = 0;
function showCard() {
  const e = engine();
  $('modeNote').textContent = e.note;
  $('count').textContent = 'Sentence ' + (S.i % SENTENCES.length + 1) + ' of ' + SENTENCES.length;
  $('target').textContent = SENTENCES[S.i % SENTENCES.length];
  $('heard').textContent = ''; $('verdict').textContent = ''; $('verdict').className = 'verdict';
  $('againBtn').hidden = true; tryNo = 0;
  $('talkBtn').textContent = 'Talk'; $('talkBtn').classList.remove('on');
}
$('hearBtn').onclick = () => {
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance($('target').textContent); u.lang = LANG; u.rate = 0.9; speechSynthesis.speak(u); } catch (e) {}
};
$('talkBtn').onclick = async () => {
  if (busy) { stopNow && stopNow(); return; }
  try { speechSynthesis.cancel(); } catch (e) {}
  busy = true; tryNo++;
  const e = engine(), target = $('target').textContent;
  $('talkBtn').textContent = 'Done'; $('talkBtn').classList.add('on');
  $('heard').textContent = 'Listening…'; $('verdict').textContent = '';
  const r = await listen(e, target, S.hint, S.silence, t => { $('heard').textContent = t || 'Listening…'; });
  busy = false; $('talkBtn').textContent = 'Talk'; $('talkBtn').classList.remove('on');
  const score = r.text ? matchScore(r.text, target) : 0, ok = score >= PASS;
  $('heard').textContent = r.text ? '“' + r.text + '”' : (r.error ? 'Error: ' + r.error : 'Nothing heard');
  $('verdict').textContent = ok ? 'Heard it ✓' : 'Not matched (' + Math.round(score * 100) + '%)';
  $('verdict').className = 'verdict ' + (ok ? 'ok' : 'no');
  $('againBtn').hidden = false;
  S.tries.push({ at: new Date().toLocaleString(), mode: e.id, hint: S.hint, silence: S.silence, target, heard: r.text, score: Math.round(score * 100), ok, firstMs: r.firstMs, totalMs: r.totalMs, error: r.error, tryNo });
  save();
};
$('againBtn').onclick = () => $('talkBtn').click();
$('nextBtn').onclick = () => { if (busy) return; S.i = (S.i + 1) % SENTENCES.length; save(); showCard(); };

/* ---------- results ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function results() {
  const firsts = S.tries.filter(t => t.tryNo === 1);
  $('summary').innerHTML = '<div class="sum">' + (ENGINES.map(e => {
    const ts = firsts.filter(t => t.mode === e.id); if (!ts.length) return '';
    const ok = ts.filter(t => t.ok).length, none = ts.filter(t => !t.heard).length;
    const fw = ts.filter(t => t.firstMs).map(t => t.firstMs), avg = fw.length ? (fw.reduce((a, b) => a + b, 0) / fw.length / 1000).toFixed(1) + ' s' : '–';
    const pct = Math.round(ok / ts.length * 100);
    return '<div><b>' + esc(e.name) + '</b><br>' + ok + ' of ' + ts.length + ' heard right on the first try (' + pct + '%) · nothing heard ' + none + ' · first word after ' + avg +
      '<div class="bar"><i style="width:' + pct + '%"></i></div></div>';
  }).join('') || '<div>No tries yet.</div>') + '</div>';
  $('tries').innerHTML = '<tr><th>Time</th><th>Engine</th><th>Try</th><th>Sentence</th><th>Heard</th><th>Score</th><th>First word</th></tr>' +
    S.tries.slice().reverse().map(t => '<tr><td>' + esc(t.at) + '</td><td>' + esc(t.mode) + (t.hint ? ' +hint' : '') + '</td><td>' + t.tryNo + '</td><td>' + esc(t.target) + '</td><td>' + esc(t.heard || t.error || '—') + '</td><td>' + (t.ok ? '✓ ' : '') + t.score + '%</td><td>' + (t.firstMs ? (t.firstMs / 1000).toFixed(1) + ' s' : '–') + '</td></tr>').join('');
}
function csv() {
  const cols = ['at', 'mode', 'hint', 'silence', 'tryNo', 'target', 'heard', 'score', 'ok', 'firstMs', 'totalMs', 'error'];
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  return [cols.join(',')].concat(S.tries.map(t => cols.map(c => q(t[c])).join(','))).concat(['', q('device: ' + navigator.userAgent)]).join('\n');
}
$('copyBtn').onclick = async () => {
  try { await navigator.clipboard.writeText(csv()); $('copyMsg').textContent = 'Copied. Paste it into a message to Claude.'; }
  catch (e) { $('copyMsg').textContent = 'Copy was blocked. Take a screenshot of this page instead.'; }
};
$('clearBtn').onclick = () => { if (!S.tries.length) return; if ($('clearBtn').dataset.sure) { S.tries = []; save(); results(); $('clearBtn').textContent = 'Clear results'; delete $('clearBtn').dataset.sure; } else { $('clearBtn').dataset.sure = 1; $('clearBtn').textContent = 'Tap again to clear'; } };

const tab = t => { $('vTest').hidden = t !== 'test'; $('vRes').hidden = t !== 'res'; $('tabTest').classList.toggle('on', t === 'test'); $('tabRes').classList.toggle('on', t === 'res'); if (t === 'res') results(); };
$('tabTest').onclick = () => tab('test'); $('tabRes').onclick = () => tab('res');
showCard();
}
