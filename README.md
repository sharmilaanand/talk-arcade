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
| `js/parent/` | Parent corner, PIN and photo cropper, the Sentence editor (`scripts-admin.js`) and Feedback (`feedback.js`) |
| `js/core/scripts.js` | The list of every editable sentence and how a therapist's changes are applied |
| `js/firebase.js` | Firebase sign-in and cloud save (an ES module) |
| `ios-app/` | The iPhone and Android apps: this site packed with Capacitor, and how to send them to TestFlight and Google Play ([README](ios-app/README.md)). Its app-only code is `js/native.js` |
| `tests/` | Playwright smoke tests with a fake microphone and voice |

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

App versions from before these limits can't add a child or send feedback once the rules are published, but keep saving progress. Publish the rules after the website and the TestFlight build with this change are out.

## Changing sentences without code (Sentence editor)

Parent corner › **Sentences** › **Open the sentence editor**. A speech therapist or admin can review and change any sentence, question, choice hint or reply, in every theme and at every length (2 to 5 words), and download them all as a CSV. Each save asks for a reason and adds one change-log entry per sentence (who, when, before, after, why); any entry can be undone.

- The code keeps the original sentences. Changes are stored separately as `{ fieldId: newText }` and laid on top when the app starts, so code updates and therapist changes don't overwrite each other.
- Signed in: changes are saved in Firestore `config/scripts` and shared with every device; the log is `scriptLog`. Every signed-in family can read the sentences, but only **admins** can save.
- Not signed in (guest): changes and the log are kept on that device only.

**Make someone an admin:** they open the editor once while signed in, which shows their editor ID. In Firebase console › Firestore, add a collection `admins` with a document whose ID is that editor ID (any field, for example `name: "Ms Rao"`). Remove the document to take access away.

## Daily practice reminders (push notifications)

Once Speech Mantra is installed on a phone, a signed-in parent can turn on one reminder a day in Parent corner › **Settings** › **Daily reminder**, and pick the time. The installed app also shows a "want a daily reminder?" invite on the home screen until the parent sets it up or taps Not now (it asks again after a week). If the app was already opened that day, the reminder is skipped.

- **Installing:** iPhone and iPad: Safari › Share › Add to Home Screen (needs iOS 16.4 or later; iPhone only allows web notifications for Home Screen apps). Android and computers: the browser's Install app option, or the button in the reminder panel. `manifest.webmanifest`, `icons/` and `sw.js` make the site installable. `sw.js` only shows notifications; it caches nothing.
- **In the iPhone app:** no server and no account needed. `js/native.js` books the next 30 days of reminders on the phone with `@capacitor/local-notifications`, and every visit books them again, skipping today. The setup below is only for the website.
- **How it's sent:** each phone saves a push token in `users/{uid}/devices/{id}`. `.github/workflows/reminders.yml` runs every 30 minutes and `scripts/reminders/send.mjs` sends through Firebase Cloud Messaging to each phone whose time has come (at most 3 hours late, once a day). All free: FCM and the Firestore reads fit the Spark plan, and Actions are free for a public repository.

**One-time setup** (until then the panel says "Reminders are coming soon"):

1. Firebase console › Project settings › **Cloud Messaging** › Web configuration › Web Push certificates › **Generate key pair**. Copy the key into `VAPID` at the top of `js/firebase.js`.
2. Firebase console › Project settings › **Service accounts** › **Generate new private key**. In GitHub › Settings › Secrets and variables › Actions, add a secret `FIREBASE_SERVICE_ACCOUNT` with the whole JSON file as its value. Don't commit the file.
3. Deploy the database rules (see above), so phones can save their reminder setting.
4. Test: turn the reminder on, then GitHub › Actions › Daily practice reminders › **Run workflow**. `npm run test:reminders` tests the timing rules.

## Feedback from families

Parent corner › **Feedback**. A signed-in parent picks what it's about (something their child loves is missing, nice to have, complaint, or bug), types a message, and can let us email them back. The app version, theme, word level and device go with it to help find bugs, never the child's name. Guests are asked to sign in first.

- Saved in Firestore `feedback`. Anyone signed in can send one as themselves, up to 5 a day; nobody else can read it.
- **Admins** (the same `admins` list as the Sentence editor) see "Feedback from families" under the form, newest first, can filter by type and mark each one done. You can also read it in Firebase console › Firestore › `feedback`.
