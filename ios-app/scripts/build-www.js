// Copies the website into www/ for the iPhone app, with everything it needs inside the app:
// Firebase and the fonts come from npm instead of Google's servers (Apple wants an app to be self-contained,
// and a children's app shouldn't contact servers it doesn't need), and js/native.js is loaded first.
const fs = require('fs'), path = require('path');
const app = path.join(__dirname, '..'), site = path.join(app, '..'), out = path.join(app, 'www');
const npm = (...p) => path.join(app, 'node_modules', ...p);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'vendor', 'fonts'), { recursive: true });
for (const f of ['css', 'js', 'privacy.html']) fs.cpSync(path.join(site, f), path.join(out, f), { recursive: true });

// replace text that must be there exactly once, so a change to the website can't quietly break the app
function swap(text, from, to, where) {
  const n = text.split(from).length - 1;
  if (n !== 1) throw new Error(`${where}: expected 1 of "${from}", found ${n}. Update ios-app/scripts/build-www.js.`);
  return text.replace(from, () => to);
}

// Firebase: same version as the website, from npm
const fbFile = path.join(out, 'js', 'firebase.js');
let fb = fs.readFileSync(fbFile, 'utf8');
const want = (fb.match(/const V='([\d.]+)'/) || [])[1];
const have = JSON.parse(fs.readFileSync(npm('firebase', 'package.json'), 'utf8')).version;
if (want !== have) throw new Error(`js/firebase.js uses Firebase ${want}, but ios-app/package.json installs ${have}. Make them match.`);
fb = swap(fb, "B='https://www.gstatic.com/firebasejs/'+V+'/'", "B='../vendor/'", 'js/firebase.js');
fs.writeFileSync(fbFile, fb);
for (const f of ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js']) {
  const js = fs.readFileSync(npm('firebase', f), 'utf8').replaceAll(`https://www.gstatic.com/firebasejs/${have}/`, './');
  fs.writeFileSync(path.join(out, 'vendor', f), js.replace(/\n\/\/# sourceMappingURL=.*\s*$/, '\n'));
}

// Fonts: the weights index.html asks Google for
let css = '';
const RANGE = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02AF,U+1E00-1EFF,U+20A0-20AB,U+20AD-20CF',
};
for (const [pkg, family, weights] of [['baloo-2', 'Baloo 2', [600, 800]], ['nunito', 'Nunito', [400, 700, 800]]]) {
  for (const w of weights) for (const set of ['latin-ext', 'latin']) {
    const f = `${pkg}-${set}-${w}-normal.woff2`;
    fs.copyFileSync(npm('@fontsource', pkg, 'files', f), path.join(out, 'vendor', 'fonts', f));
    css += `@font-face{font-family:'${family}';font-weight:${w};font-display:swap;src:url(fonts/${f}) format('woff2');unicode-range:${RANGE[set]}}\n`;
  }
}
fs.writeFileSync(path.join(out, 'vendor', 'fonts.css'), css);

let html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
html = swap(html, '<link rel="preconnect" href="https://fonts.googleapis.com">\n', '', 'index.html');
const gf = (html.match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/) || ['(Google Fonts link)'])[0];
html = swap(html, gf, '<link rel="stylesheet" href="vendor/fonts.css">', 'index.html');
html = swap(html, '<script defer src="js/core/base.js', '<script defer src="js/native.js"></script>\n<script defer src="js/core/base.js', 'index.html');
fs.writeFileSync(path.join(out, 'index.html'), html);

// nothing may load code, styles or fonts from Google's servers
const files = fs.readdirSync(out, { recursive: true }).filter(f => /\.(html|js|css)$/.test(f));
for (const f of files) {
  const m = fs.readFileSync(path.join(out, f), 'utf8').match(/https:\/\/(www\.gstatic\.com\/firebasejs\/[\d']|fonts\.(googleapis|gstatic)\.com)/);
  if (m) throw new Error(`${f} still loads from ${m[0]}`);
}
console.log(`www/ is ready (${files.length} files, Firebase ${have})`);
