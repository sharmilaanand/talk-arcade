# Speech Test (iPhone)

A small test app to check how well the iPhone hears him before building the full iPhone app.
It shows 20 practice sentences from Speech Mantra. He taps **Talk** and says each one, and
the app scores what was heard with Speech Mantra's own matching (`www/score.js`, copied from
`js/core/` by `npm run score`).

Engines to compare (pick one at the top):

| Engine | What it is |
| --- | --- |
| Apple recognizer (standard) | `SFSpeechRecognizer`, may use Apple's servers |
| Apple recognizer, on the phone only | Same, with on-device recognition required |
| Apple's new dictation (iOS 26) | `SpeechAnalyzer` with the dictation transcriber, on the phone |
| Web speech | The browser recognizer the website uses today |

Options: how long to wait after he stops (1.5 to 3.5 s), and whether to tell the engine the
expected sentence (contextual strings). **Results** shows each engine's first-try score and
a table of every try; **Copy results** copies it as CSV.

Speech engine plugin: [@capgo/capacitor-speech-recognition](https://github.com/Cap-go/capacitor-speech-recognition).
(The community plugin uses the same native name, so only one can be in the app; Capgo's adds on-device modes.)

The same page also runs in Safari from the website at `/talk-arcade/speech-test/www/` (web speech only).

## Build

There is no Mac: `codemagic.yaml` at the repo root builds the app in the cloud and sends it to TestFlight.
Capacitor 9 needs Node 24. Locally: `npm install`, `npm run serve` to try the page, `npm run sync` to update `ios/`.
