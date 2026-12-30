# Speech Mantra

A sensory-friendly speech practice app for older kids: building sentences, describing, stories and conversation, with hands-free listening.

The game is a phone app. The public website, https://sharmilaanand.github.io/talk-arcade/, is an info page with support and the privacy policy.

## How the code is laid out

The game has no build step. `index.html` loads one style file and a list of plain script files, in order, and the phone app packs them as they are. All scripts share one global scope, so a later file can use anything an earlier file defines.

| Folder | What is in it |
| --- | --- |
| `css/app.css` | All styles |
| `js/core/` | Shared app code: helpers and pictures, word lists, state and saving, speech in and out, sounds, sessions, home screen, play, sign-in and start-up |
| `js/themes/<theme>/` | One folder per theme: `content.js` (stories, chats, worlds) and `builds.js` (the build-it world). My Little Chef keeps everything in `chef.js` |
| `js/parent/` | Parent corner, PIN and photo cropper, the Sentence editor (`scripts-admin.js`) and Feedback (`feedback.js`) |
| `js/core/scripts.js` | The list of every editable sentence and how a therapist's changes are applied |
| `js/firebase.js` | Firebase sign-in and cloud save (an ES module) |
| `website/` | The public info and support pages (see below) |
| `privacy.html` | The privacy policy, used by both the website and the app |
| `ios-app/` | The iPhone and Android apps: the game packed with Capacitor, and how to send them to TestFlight and Google Play ([README](ios-app/README.md)). Its app-only code is `js/native.js` |
| `tests/` | Playwright smoke tests with a fake microphone and voice |

### The public website

GitHub Pages builds it with Jekyll on every merge to `main`. `_config.yml` lists what is published: only `website/` and `privacy.html`, so the game files stay off the web.

- **Store links:** when the app is live, paste its store addresses into `app_store_url` and `play_store_url` in `_config.yml`. Until then the buttons say "Coming soon".
- **Links to give the stores:** privacy policy `/privacy.html`, support `/support.html`, account deletion `/support.html#delete`.
- **When the app changes what it saves:** update `privacy.html`.

### Adding a theme

1. Add `js/themes/<name>/content.js` with its worlds list (and `builds.js` if it has a build-it world).
2. Add a `<script defer src=...>` line for each new file in `index.html`, before `js/core/themes.js`.
3. Register the theme in `THEMES` and `ALLW` in `js/core/themes.js`, and its build scene in `js/core/builds.js`. Its place on the home screen is set by `THEME_ROWS` in the same file as `THEMES`. New picture words go in `IT` in `js/core/words.js`, and 2-to-5-word versions of new lines in `js/core/lengths.js` (the 1-word level models the 2-word line).
4. New worlds are Pro (👑) unless you add their ids to `FREE_WORLDS` in `js/core/pro.js`. Ocean Explorer, Train Explorer and Hero Academy have no free worlds; School Day has two (Pack My Bag and Design a Classroom) and so does My Town (Grocery Store and Shoe Shop) and Feelings (Feelings Chart and Name the Feeling).
   Picture clues are in `js/core/cues.js`. A build-it world needs one clue per step in `WHY` (app pictures, emoji or `=short text`), which shows the reason and not the answer. All other worlds make their clue from the words of the sentence; add new words to `SAYSRC` there. `js/core/play.js` says how the clues play.
5. Add the theme's key to `THEMES` in `tests/smoke.spec.js` and `tests/oneword.spec.js`, then run the tests.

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

`firestore.rules` is the source of truth for who can read and write the database: a signed-in parent reaches only their own record and their own children, with only known fields. After a change, deploy it with `npx firebase login` then `npx firebase deploy --only firestore:rules`, or paste the file into Firebase console > Firestore > Rules.

Limits the database keeps, so one account can't use up the free quota: 10 children an account (each new child takes a place in `users/{uid}/slots/1` to `10`), about 150 KB a child, and 5 feedback messages a day (the message id holds the day and a number). The app itself allows 1 child, or 4 with Pro.

App versions from before these limits can't add a child or send feedback once the rules are published, but keep saving progress. Publish the rules after the TestFlight build with this change is out.

## Changing sentences without code (Sentence editor)

Parent corner › **Sentences** › **Open the sentence editor**. A speech therapist or admin can review and change any sentence, question, choice hint or reply, in every theme and at every length (2 to 5 words), and download them all as a CSV. Each save asks for a reason and adds one change-log entry per sentence (who, when, before, after, why); any entry can be undone.

- The code keeps the original sentences. Changes are stored separately as `{ fieldId: newText }` and laid on top when the app starts, so code updates and therapist changes don't overwrite each other.
- Signed in: changes are saved in Firestore `config/scripts` and shared with every device; the log is `scriptLog`. Every signed-in family can read the sentences, but only **admins** can save.
- Not signed in (guest): changes and the log are kept on that device only.

**Make someone an admin:** they open the editor once while signed in, which shows their editor ID. In Firebase console › Firestore, add a collection `admins` with a document whose ID is that editor ID (any field, for example `name: "Ms Rao"`). Remove the document to take access away.

## Feedback from families

Parent corner › **Feedback**. A signed-in parent picks what it's about (something their child loves is missing, nice to have, complaint, or bug), types a message, and can let us email them back. The app version, theme, word level and device go with it to help find bugs, never the child's name. Guests are asked to sign in first.

- Saved in Firestore `feedback`. Anyone signed in can send one as themselves, up to 5 a day; nobody else can read it.
- **Admins** (the same `admins` list as the Sentence editor) see "Feedback from families" under the form, newest first, can filter by type and mark each one done. You can also read it in Firebase console › Firestore › `feedback`.
