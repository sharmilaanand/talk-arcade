# Speech Mantra for iPhone, iPad and Android

The website at the root of this repo, packed into a [Capacitor](https://capacitorjs.com) app. There is no second copy of the
code: `npm run sync` copies the site into `www/`, then into the Xcode project in `ios/`; `npm run sync:android` does the same for `android/`. App ID on both: `in.speechmantra.app`.
(The folder is called `ios-app` because the iPhone app came first.)

What's different inside the app:

| Part | In the app |
| --- | --- |
| Firebase and fonts | Packed in, not loaded from Google's servers (`scripts/build-www.js`). The `firebase` version here must match `V` in `js/firebase.js` |
| Sign-in | Sign in with Apple, and Google in Apple's sign-in sheet (`ios/App/App/ParentSignInPlugin.swift`). No Google or Facebook code in the app |
| Listening | Safari's engine, as on the website, or Apple's own recognizer: Parent corner › Settings › How the phone listens. If the phone blocks Safari's engine in the app, it switches by itself |
| Daily reminder | Booked on the phone with `@capacitor/local-notifications` (Parent corner › Settings › Daily reminder), 30 days ahead, rebooked on every visit. No server, works without an account. The website uses web push instead |
| Privacy | `privacy.html` at the root of the repo, also on the website; `PrivacyInfo.xcprivacy` is Apple's machine-readable version. Keep both true when the app starts to save something new |

`js/native.js` holds the app-only code. The website doesn't load it.

On Android:

| Part | In the Android app |
| --- | --- |
| Voices | The web view has none, so `KidVoicePlugin.java` uses the phone's own, behind the browser's `speechSynthesis` |
| Listening | Android's speech recognizer (usually the Google app), with the same plugin as Apple's |
| Sign-in | Google only, through Android's account sheet (`ParentSignInPlugin.java`), after asking for a birth year: Google Play lets a children's app offer it only to grown-ups. Playing without an account always works |
| Daily reminder | The same as on iPhone. It asks for notification permission (Android 13 and later) and may arrive a few minutes off the chosen time: the app doesn't ask for exact alarms, which Google Play allows only for alarm and calendar apps |
| Privacy | No advertising ID, and no copy of the app's data in Google's phone backup |

## Send a new version to TestFlight

GitHub › Actions › **iPhone app** › **Run workflow**, on `main`. A Mac at GitHub builds, signs and uploads it. The build number goes up by itself.
When a version has been released on the App Store, raise `MARKETING_VERSION` in `ios/App/App.xcodeproj/project.pbxproj`.

It needs these repository secrets (Settings › Secrets and variables › Actions):

| Secret | Where it comes from |
| --- | --- |
| `APPLE_TEAM_ID` | developer.apple.com/account › Membership details › Team ID |
| `ASC_ISSUER_ID` | App Store Connect › Users and Access › Integrations › App Store Connect API › Issuer ID |
| `ASC_KEY_ID` | Same page, the key's Key ID. The key needs **Admin** access: Apple only signs in the cloud for Admin keys |
| `ASC_KEY_P8` | The whole text of the `.p8` file downloaded with the key |

## Google Play

GitHub › Actions › **Android app** › **Run workflow**, on `main`. The version number goes up by itself; the version name is the iPhone app's `MARKETING_VERSION`.
The signed app is always there to download, and it is sent to Google Play once the third secret below is set. `internal` is the internal test, `alpha` the closed test.

Setup, once, all possible on a phone:

1. Add the secret `ANDROID_KEYSTORE_PASSWORD`: a new strong password (16 characters or more), also kept in your password manager.
2. Actions › **Android signing key (once)** › Run workflow. Download `signing-key`, and copy all the text in it into the secret `ANDROID_KEYSTORE`.
   The text is locked with that password. If either is ever lost, Play Console › App integrity can reset the upload key.
3. Run **Android app**, download `speech-mantra-android`, and upload the `.aab` inside it in Play Console. Google takes the first version only by hand.
4. Google sign-in: Play Console › App integrity › App signing shows the **SHA-1** of the *app signing key*. Firebase console › Project settings › Add app › Android,
   package `in.speechmantra.app`, with that SHA-1. Until then Google sign-in fails in the Android app, and playing without an account works. No `google-services.json` is needed.
5. Later versions without uploading by hand: in Google Cloud console (project `speech-mantra`), turn on the *Google Play Android Developer API*, make a service account
   with no roles, and a JSON key for it. In Play Console › Users and permissions, invite its email with only "Release apps to testing tracks" for this app.
   Put the whole JSON file into the secret `PLAY_SERVICE_ACCOUNT_JSON`.

## Google sign-in on iPhone

Firebase console › Project settings › Add app › Apple, with bundle ID `in.speechmantra.app`. Put the `CLIENT_ID` from its
`GoogleService-Info.plist` into `GOOGLE_IOS_CLIENT_ID` in `js/native.js`. Until then only Sign in with Apple shows. Sign in with Apple
needs that same Firebase app, and Apple turned on under Authentication › Sign-in method.

## Before the App Store (not needed for TestFlight)

- Deleting an account also ends its Sign in with Apple link (`revokeApple` in `js/firebase.js`), which Apple requires. It works only when
  Firebase console › Authentication › Sign-in method › Apple has the **Services ID**, **Apple Team ID**, **key ID** and **private key**
  filled in. Until then the account is still deleted, and the parent is told how to end the link on their iPhone.

## On this computer

Needs Node 24. `npm install`, then `npm run serve` shows the app's copy of the site at http://localhost:8091, without the iPhone parts.
Every pull request that touches the app is built and opened on a simulated iPhone (`.github/workflows/ios.yml`) and a simulated Android phone (`android.yml`).
