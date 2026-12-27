// Only for the simulator check in .github/workflows/ios.yml, never in a build for people. The page reports what works
// inside the real app: the iPhone plugins, both listening engines, Firebase and the fonts.
// "--inject" adds the check to the synced copy; "--read <log>" reads the report back from the app's console log.
const fs = require('fs'), path = require('path');
const pub = path.join(__dirname, '..', 'ios', 'App', 'App', 'public');
const [mode, log] = process.argv.slice(2);
if (mode === '--inject') {
  const check = async () => {
    const out = { errors: [] };
    addEventListener('error', e => out.errors.push(String(e.message)));
    addEventListener('unhandledrejection', e => out.errors.push(String(e.reason)));
    await new Promise(r => setTimeout(r, 6000));
    const P = Capacitor.Plugins;
    out.native = Capacitor.isNativePlatform();
    out.signIn = !!(P.ParentSignIn && P.ParentSignIn.apple && P.ParentSignIn.google);
    out.appleSpeech = !!P.SpeechRecognition;
    out.purchases = !!(P.Purchases && window.NATIVE && NATIVE.pro);
    out.webSpeech = !!window.webkitSpeechRecognition;
    out.engine = window.NATIVE && NATIVE.engine();
    out.firebase = !!window.FBX;
    out.welcome = !!document.getElementById('aplIn');
    await document.fonts.load('800 20px "Baloo 2"'); await document.fonts.load('700 20px Nunito');
    out.fonts = document.fonts.check('800 20px "Baloo 2"') && [...document.fonts].filter(f => f.status === 'loaded').length;
    // the page must sit between the notch and the home bar, start at the top and fit the width
    const h = document.querySelector('header').getBoundingClientRect();
    out.layout = { screen: [screen.width, screen.height], page: [innerWidth, innerHeight], headerTop: h.top, headerWidth: h.width, wide: document.documentElement.scrollWidth };
    out.fits = innerHeight < screen.height - 40 && Math.abs(h.top) < 1 && Math.abs(h.width - screen.width) < 1 && out.layout.wide <= innerWidth;
    out.googleGuard = await P.ParentSignIn.google({ clientId: '' }).then(() => 'resolved', e => e.code);
    console.log('SMCHECK' + JSON.stringify(out) + 'SMEND');
  };
  fs.writeFileSync(path.join(pub, 'ci-check.js'), '(' + check + ')()');
  const f = path.join(pub, 'index.html');
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('</body>', '<script defer src="ci-check.js"></script></body>'));
} else {
  const m = fs.readFileSync(log, 'utf8').match(/SMCHECK(\{.*?\})SMEND/);
  if (!m) { console.error('The app never reported back. Its log:\n' + fs.readFileSync(log, 'utf8').slice(-6000)); process.exit(1); }
  const r = JSON.parse(m[1]);
  console.log(JSON.stringify(r, null, 2));
  const bad = ['native', 'signIn', 'appleSpeech', 'purchases', 'firebase', 'welcome', 'fonts', 'fits'].filter(k => !r[k]);
  if (r.googleGuard !== 'not-configured') bad.push('googleGuard');
  if (r.errors.length) bad.push('errors');
  if (bad.length) { console.error('Failed: ' + bad.join(', ')); process.exit(1); }
}
