# Glow & Grow — mobile app (Android & iPhone)

Native app built with **Expo SDK 58 / React Native**, using the same API and the same
French / Arabic / English translations as the website (`UserFront`).

## Screens

| Tab / screen | What it does |
|---|---|
| **Home** | Hero ("KEEP TRAINING" behind Tahani's photo), counters, services, quick actions, EN / FR / ع switch |
| **Programs** | Categories → packs → pack details (plans, prices, promotions) → courses → lessons (video player) |
| **Healthy** | Healthy packages with monthly / quarterly prices and promotions → package details & features |
| **My Account** | Login / sign up / forgot password, profile, active subscriptions, change name or password, logout |
| **More** | Language, About Us (with the commercial registration), Appointment, BMI calculator, Contact, WhatsApp, website |

Arabic mirrors the whole layout (right-to-left) instantly, without restarting the app.
The login token is stored in the phone's secure storage (Keychain / Keystore).

## Run it on your phone (development)

1. Install **Expo Go** from Google Play or the App Store.
2. On the computer, in this folder:
   ```
   npm install
   npx expo start
   ```
3. Phone and computer on the same Wi-Fi: scan the QR code shown in the terminal
   (Android: with Expo Go; iPhone: with the Camera app).

## Build the real app (to install or publish)

Builds run in Expo's cloud (EAS), so no Mac is needed for the iPhone version.

```
npm install -g eas-cli
eas login                      # free Expo account
eas build:configure
eas build -p android --profile preview      # .apk you can install directly on Android phones
eas build -p android --profile production   # .aab for Google Play
eas build -p ios --profile production       # iPhone build (needs an Apple Developer account, $99/year)
eas submit -p android / eas submit -p ios   # upload to the stores
```

App identifiers (in `app.json`): Android `com.glowgrowbytahani.app`, iOS `com.glowgrowbytahani.app`.

## ⚠️ Decide before publishing

1. **Payments.** Apple (App Store rule 3.1.1) and Google Play require their own in-app billing
   for digital content bought inside an app (course packs, subscriptions). For now the app opens
   the **website checkout** in the browser (`src/lib/checkout.js`). Before submitting, choose:
   - add in-app purchases (Apple / Google billing), or
   - keep purchases on the website only and follow each store's rules about linking to it.
2. **Lesson videos are public in the API.** `GET /api/courses/:id/lessons` returns video URLs
   without checking login or subscription (backend `routes/courses.js`). The app checks the
   subscription first, but anyone calling the API directly can get the videos. This should be
   fixed in the backend (website too).

## Translations

- Website strings are copied from `UserFront/src/translations/index.js` (website repository
  [Glow-Grow-By-Tahani](https://github.com/Dhiabenhassine/Glow-Grow-By-Tahani)) into `src/i18n/web.js`.
  After changing the website translations run: `npm run sync:translations`
  (the script expects this app folder next to `UserFront`, as in the website repository).
- App-only strings are in `src/i18n/app.js`.
- Check nothing is missing: `node scripts/check-translations.mjs`

## Project layout

```
src/app/            screens (Expo Router: every file is a route)
  (tabs)/           bottom tabs: index (Home), programs, healthy, account, more
  category/[id].js  packs of a category
  pack/[id].js      pack details, plans, access check, courses
  course/[id].js    lessons of a course
  lesson.js         video player
  healthy/[id].js   healthy package details
  login.js about.js contact.js appointment.js bmi.js
src/components/     shared UI (text, buttons, cards, inputs, language switch)
src/context/        LanguageContext (FR/AR/EN + RTL), AuthContext (login, secure token)
src/lib/            api.js (fetch + token), useApi.js, checkout.js
src/i18n/           translations
src/config.js       API / website URLs, contact details
```
