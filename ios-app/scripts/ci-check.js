// Only for the simulated phones in .github/workflows/ios.yml and android.yml, never in a build for people. The page reports what works
// inside the real app: the phone's plugins, the listening engines, Firebase and the fonts.
// Add "--android" for the Android app. "--inject" adds the check to the synced copy; "--read <log>" reads the report back from the app's console log.
const fs = require('fs'), path = require('path');
const ANDROID = process.argv.includes('--android');
const [mode, log] = process.argv.slice(2).filter(a => a !== '--android');
const assets = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'assets');
const pub = ANDROID ? path.join(assets, 'public') : path.join(__dirname, '..', 'ios', 'App', 'App', 'public');
if (mode === '--inject') {
  const check = async () => {
    const out = { errors: [] };
    addEventListener('error', e => out.errors.push(String(e.message)));
    addEventListener('unhandledrejection', e => out.errors.push(String(e.reason)));
    await new Promise(r => setTimeout(r, 6000));
    const P = Capacitor.Plugins;
    out.native = Capacitor.isNativePlatform();
    const android = Capacitor.getPlatform() === 'android';
    out.signIn = !!(P.ParentSignIn && (android || P.ParentSignIn.apple) && P.ParentSignIn.google);
    out.phoneSpeech = !!P.SpeechRecognition;
    out.purchases = !!(P.Purchases && window.NATIVE && NATIVE.pro);
    out.webSpeech = !!window.webkitSpeechRecognition;
    out.engine = window.NATIVE && NATIVE.engine();
    // Firebase is the last and biggest file, and a busy simulated phone can need far more than those 6 seconds
    for (let i = 0; i < 120 && !window.FBX; i++) await new Promise(r => setTimeout(r, 500));
    out.firebase = !!window.FBX;
    out.pageSeconds = Math.round(performance.now() / 1000);
    out.welcome = !!document.getElementById(android ? 'gIn' : 'aplIn');
    if (android) {
      // the kids' voices: the phone's own, behind the browser's speechSynthesis
      out.voices = await P.KidVoice.voices().then(v => ({ ready: v.ready, count: v.voices.length, names: v.voices.slice(0, 12).map(x => x.name) }));
      // the first line can be slow on a simulated phone that has only just started, so it gets a minute, but it must finish
      const from = performance.now();
      out.spoke = await Promise.race([P.KidVoice.speak({ text: 'Hello', lang: 'en-US' }).then(r => r.done), new Promise(r => setTimeout(() => r('timeout'), 60000))]);
      out.spokeSeconds = Math.round((performance.now() - from) / 1000);
      out.kidVoice = 'speechSynthesis' in window && out.spoke !== 'timeout';
      out.share = !!P.ParentTools;
    }
    await document.fonts.load('800 20px "Baloo 2"'); await document.fonts.load('700 20px Nunito');
    out.fonts = document.fonts.check('800 20px "Baloo 2"') && [...document.fonts].filter(f => f.status === 'loaded').length;
    // the page must sit between the notch and the home bar, start at the top and fit the width
    const h = document.querySelector('header').getBoundingClientRect();
    out.layout = { screen: [screen.width, screen.height], page: [innerWidth, innerHeight], headerTop: h.top, headerWidth: h.width, wide: document.documentElement.scrollWidth };
    out.fits = innerHeight < screen.height - (android ? 20 : 40) && Math.abs(h.top) < 1 && Math.abs(h.width - screen.width) < 1 && out.layout.wide <= innerWidth;
    out.googleGuard = await P.ParentSignIn.google({ clientId: '' }).then(() => 'resolved', e => e.code);
    console.log('SMCHECK' + JSON.stringify(out) + 'SMEND');
  };
  fs.writeFileSync(path.join(pub, 'ci-check.js'), '(' + check + ')()');
  if (ANDROID) { // the real, shrunk build keeps quiet unless told to log
    const c = path.join(assets, 'capacitor.config.json');
    fs.writeFileSync(c, JSON.stringify({ ...JSON.parse(fs.readFileSync(c, 'utf8')), loggingBehavior: 'production' }));
  }
  const f = path.join(pub, 'index.html');
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('</body>', '<script defer src="ci-check.js"></script></body>'));
} else {
  const text = fs.readFileSync(log, 'utf8'), m = text.match(/SMCHECK(\{.*?\})SMEND/);
  if (!m) { console.error('The app never reported back. Its log:\n' + fs.readFileSync(log, 'utf8').slice(-6000)); process.exit(1); }
  const r = JSON.parse(m[1]);
  console.log(JSON.stringify(r, null, 2));
  const bad = ['native', 'signIn', 'phoneSpeech', 'purchases', 'firebase', 'welcome', 'fonts', 'fits', ...(ANDROID ? ['kidVoice', 'share'] : [])].filter(k => !r[k]);
  if (r.googleGuard !== 'not-configured') bad.push('googleGuard');
  if (r.errors.length) bad.push('errors');
  // what the phone's voice engine and sound said, so a silent phone can be explained from the build's own log
  if (bad.includes('kidVoice')) console.error(text.split('\n').filter(l => /tts|texttospeech|audiotrack|audioflinger|audio_hw|ANR in/i.test(l) && !l.includes('SMCHECK')).slice(-120).join('\n'));
  if (bad.length) { console.error('Failed: ' + bad.join(', ')); process.exit(1); }
}
