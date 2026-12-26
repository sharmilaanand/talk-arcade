// Browser fakes injected before the app loads: no real mic, voice, network or waiting.
// - speechSynthesis finishes each line at once; every spoken line is kept in window.__spoken
// - SpeechRecognition is a fake the test can "speak" into with window.__say('text')
// - timers run `speed` times faster (default 10x) so a whole world plays in seconds
// - Pro is on, unless opts.pro is false
module.exports = function installFakes(opts) {
  const speed = (opts && opts.speed) || 10;
  // Pro is on in tests unless a test asks for the free version with { pro: false } (see tests/pro.spec.js)
  window.__proForce = !(opts && opts.pro === false);
  const st = window.setTimeout, si = window.setInterval;
  if (speed !== 1) {
    window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) / speed, ...a);
    window.setInterval = (f, ms, ...a) => si(f, Math.max(5, (ms || 0) / speed), ...a);
  }

  class FakeUtter { constructor(t) { this.text = t; } }
  const synth = {
    speaking: false, pending: false, paused: false,
    getVoices: () => [{ name: 'Test Voice', lang: 'en-IN', default: true, localService: true, voiceURI: 'test' }],
    speak(u) { (window.__spoken = window.__spoken || []).push(u.text); st(() => { u.onstart && u.onstart({}); st(() => u.onend && u.onend({}), 5); }, 1); },
    cancel() {}, pause() {}, resume() {},
    addEventListener() {}, removeEventListener() {},
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = FakeUtter;

  class FakeRec {
    constructor() { this.lang = ''; this.continuous = false; this.interimResults = false; this.maxAlternatives = 1; }
    start() { window.__rec = this; st(() => { this.onstart && this.onstart({}); this.onaudiostart && this.onaudiostart({}); }, 1); }
    stop() { if (window.__rec === this) window.__rec = null; st(() => this.onend && this.onend({}), 1); }
    abort() { this.stop(); }
    addEventListener(n, f) { this['on' + n] = f; }
  }
  window.SpeechRecognition = window.webkitSpeechRecognition = FakeRec;
  window.__say = (text) => {
    const r = window.__rec; if (!r || !r.onresult) return false;
    const alt = { transcript: text, confidence: 0.9 };
    const res = [alt]; res.isFinal = true; res.length = 1;
    const results = [res]; results.length = 1;
    r.onresult({ resultIndex: 0, results });
    return true;
  };
  if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = async () => ({ getTracks: () => [{ stop() {} }] });
};
