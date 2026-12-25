// The speech recognition plugin sets the iPhone's sound up for measuring: it turns the app's own sound down while the
// mic is on, and leaves it that way afterwards, so the kids on screen are very quiet. This changes it to normal,
// full-volume sound through the speaker. Run by "npm run sync", before every build.
const fs = require('fs'), path = require('path');
const file = process.argv[2] || path.join(__dirname, '..', 'node_modules', '@capgo', 'capacitor-speech-recognition', 'ios', 'Sources', 'SpeechRecognitionPlugin', 'SpeechRecognitionPlugin.swift');
const MARK = '// Speech Mantra: full-volume sound';
const swaps = [
  // mic on: don't turn other sound down, and don't use the quiet "measurement" mode
  [`        try session.setCategory(.playAndRecord, options: [.defaultToSpeaker, .duckOthers])
        try session.setMode(.measurement)
`, `        ${MARK}
        try session.setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker, .mixWithOthers])
`],
  // mic off: back to playing sound only
  [`            // Ignore deactivation failures during cleanup.
        }
`, `            // Ignore deactivation failures during cleanup.
        }
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [.mixWithOthers])
`],
];
let text = fs.readFileSync(file, 'utf8');
if (text.includes(MARK)) { console.log('Speech plugin: sound already fixed'); process.exit(0); }
for (const [from, to] of swaps) {
  const n = text.split(from).length - 1;
  if (n !== 1) throw new Error(`The speech plugin changed: expected 1 of "${from.trim()}", found ${n}. Update ios-app/scripts/patch-speech.js.`);
  text = text.replace(from, () => to);
}
fs.writeFileSync(file, text);
console.log('Speech plugin: sound fixed');
