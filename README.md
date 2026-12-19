# Speech Mantra

A sensory-friendly speech practice app for older kids: building sentences, describing, stories and conversation, with hands-free listening.

Live: https://sharmilaanand.github.io/talk-arcade/

## How the code is laid out

There is no build step. `index.html` loads one style file and a list of plain script files, in order, and GitHub Pages serves them as they are. All scripts share one global scope, so a later file can use anything an earlier file defines.

| Folder | What is in it |
| --- | --- |
| `css/app.css` | All styles |
| `js/core/` | Shared app code: helpers and pictures, word lists, state and saving, speech in and out, sounds, sessions, home screen, play, sign-in and start-up |
| `js/themes/<theme>/` | One folder per theme: `content.js` (stories, chats, worlds) and `builds.js` (the build-it world). My Little Chef keeps everything in `chef.js` |
| `js/parent/` | Parent corner, PIN and photo cropper |
| `js/firebase.js` | Firebase sign-in and cloud save (an ES module) |
| `tests/` | Playwright smoke tests with a fake microphone and voice |

### Adding a theme

1. Add `js/themes/<name>/content.js` with its worlds list (and `builds.js` if it has a build-it world).
2. Add a `<script defer src=...>` line for each new file in `index.html`, before `js/core/themes.js`.
3. Register the theme in `THEMES` and `ALLW` in `js/core/themes.js`, and its build scene in `js/core/builds.js`. New picture words go in `IT` in `js/core/words.js`, and 2-to-5-word versions of new lines in `js/core/lengths.js` (the 1-word level models the 2-word line).
4. Add the theme's key to `THEMES` in `tests/smoke.spec.js`, then run the tests.

## Running and testing

```
npm install
npm run serve     # http://localhost:8080
npm test          # every world in every theme plays to the end, a spoken answer is scored
npm run test:rules  # database rules, in the Firestore emulator (needs Java)
npm run bump      # before merging: new ?v= stamp so phones load the new files together
```

Tests also run on every pull request (GitHub Actions).

## Database rules

`firestore.rules` is the source of truth for who can read and write the database: a signed-in parent reaches only their own record and their own children, with only known fields and a size cap. After a change, deploy it with `npx firebase login` then `npx firebase deploy --only firestore:rules`, or paste the file into Firebase console > Firestore > Rules.
