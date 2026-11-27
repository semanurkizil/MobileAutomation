# MobileAutomation

Android mobile test automation with WebdriverIO, Appium (UiAutomator2) and TypeScript: login, catalog, cart and checkout tests on Sauce Labs My Demo App, using the Page Object Model.

## Prerequisites

- **Node.js** 20 or later (`node -v`)
- **Java JDK** 17 (`java -version`)
- **Android Studio**, for the Android SDK and an emulator (AVD)
- Environment variables (add to `~/.zshrc`, then reopen the terminal):

  ```bash
  export ANDROID_HOME="$HOME/Library/Android/sdk"
  export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
  export JAVA_HOME="$(/usr/libexec/java_home -v 17)"
  ```

## Setup

1. **Clone the repo and install dependencies.** Appium and the UiAutomator2 driver are installed as dev dependencies, so no global install is needed.

   ```bash
   git clone https://github.com/semanurkizil/MobileAutomation.git
   cd MobileAutomation
   npm install
   ```

2. **Download the app under test.** APK files are not committed because of their size.

   ```bash
   mkdir -p apps
   curl -L -o apps/my-demo-app.apk \
     https://github.com/saucelabs/my-demo-app-android/releases/download/2.3.0/mda-2.3.0-27.apk
   ```

   The file must be named exactly `apps/my-demo-app.apk`; `wdio.conf.ts` loads the app from that path.

3. **Start an emulator.** Open one from Android Studio → Device Manager, then check that it is listed:

   ```bash
   adb devices
   # emulator-5554   device
   ```

4. **Verify the setup (optional):**

   ```bash
   npx appium driver doctor uiautomator2
   ```

## Running the tests

```bash
npm test                 # run all specs
npm run test:record      # run all specs and record each test to its own video
```

WebdriverIO starts and stops the Appium server itself, so there is no need to run Appium in a separate terminal. Appium logs are written to `logs/`.

**Recording mode:** `npm run test:record` saves videos under `videos/`, grouped by scenario (`1-giris`, `2-katalog`, `3-sepet`, `4-odeme`). Failed tests get a `-BASARISIZ` suffix. Touches are shown on screen, and every click/type is followed by an 800 ms pause so viewers can follow along. To change the pause:

```bash
DEMO_DELAY=400 npm run test:record
```

## Project structure

```
test/
├── specs/          # Test scenarios: login, catalog, cart, checkout
├── pages/          # Page Objects (checkout steps under checkout/)
├── data/           # Test data: user, address, card
├── utils/          # Shared helpers (selectors, app reset, formatting)
└── legacy/         # Old WebdriverIO demo app test (not part of the default run)
wdio.conf.ts        # Device, app, Appium and recording settings
```

Test data lives in `test/data/testData.ts`. Login uses the demo app's built-in account (`bod@example.com` / `10203040`) and a standard test card number (`4111 1111 1111 1111`); none of these are real credentials.

### Legacy test

`test/legacy/wdio-demo-login.spec.ts` targets the WebdriverIO native demo app and is not run by `npm test`. To try it, download the APK from [webdriverio/native-demo-app](https://github.com/webdriverio/native-demo-app/releases), save it as `apps/wdio-demo.apk`, and point `specs`, `appium:app` and `appium:appPackage` in `wdio.conf.ts` at that app.

## Troubleshooting

| Error | Fix |
|---|---|
| `ANDROID_HOME is not set` / `adb: command not found` | Add the environment variables from Prerequisites and reopen the terminal. |
| `Could not find a connected Android device` | Make sure the emulator is running (`adb devices`). |
| `The application at '.../apps/my-demo-app.apk' does not exist` | Do step 2 of Setup and check the file name. |
| First run is very slow or times out | The UiAutomator2 server is installed on the emulator on first launch. Run the tests again. |
