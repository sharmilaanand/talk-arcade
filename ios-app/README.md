# Speech Mantra for iPhone and iPad

The website at the root of this repo, packed into a [Capacitor](https://capacitorjs.com) app. There is no second copy of the
code: `npm run sync` copies the site into `www/`, then into the Xcode project in `ios/`. App ID: `in.speechmantra.app`.

What's different inside the app:

| Part | In the app |
| --- | --- |
| Firebase and fonts | Packed in, not loaded from Google's servers (`scripts/build-www.js`). The `firebase` version here must match `V` in `js/firebase.js` |
| Sign-in | Sign in with Apple, and Google in Apple's sign-in sheet (`ios/App/App/ParentSignInPlugin.swift`). No Google or Facebook code in the app |
| Listening | Safari's engine, as on the website, or Apple's own recognizer: Parent corner › Settings › How the phone listens. If the phone blocks Safari's engine in the app, it switches by itself |
| Daily reminder | Booked on the phone with `@capacitor/local-notifications` (Parent corner › Settings › Daily reminder), 30 days ahead, rebooked on every visit. No server, works without an account. The website uses web push instead |
| Privacy | `privacy.html` at the root of the repo, also on the website; `PrivacyInfo.xcprivacy` is Apple's machine-readable version. Keep both true when the app starts to save something new |

`js/native.js` holds the app-only code. The website doesn't load it.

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

## Google sign-in

Firebase console › Project settings › Add app › Apple, with bundle ID `in.speechmantra.app`. Put the `CLIENT_ID` from its
`GoogleService-Info.plist` into `GOOGLE_IOS_CLIENT_ID` in `js/native.js`. Until then only Sign in with Apple shows. Sign in with Apple
needs that same Firebase app, and Apple turned on under Authentication › Sign-in method.

## Before the App Store (not needed for TestFlight)

- Deleting an account also ends its Sign in with Apple link (`revokeApple` in `js/firebase.js`), which Apple requires. It works only when
  Firebase console › Authentication › Sign-in method › Apple has the **Services ID**, **Apple Team ID**, **key ID** and **private key**
  filled in. Until then the account is still deleted, and the parent is told how to end the link on their iPhone.

## On this computer

Needs Node 24. `npm install`, then `npm run serve` shows the app's copy of the site at http://localhost:8091, without the iPhone parts.
Every pull request that touches the app is built and opened on a simulated iPhone (`.github/workflows/ios.yml`).
