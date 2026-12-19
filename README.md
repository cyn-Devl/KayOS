# KayOS

Kaypon's responsive phone-interface prototype and Android app foundation.

## Current stack
- HTML/CSS/JavaScript: responsive kayOS interface and interactions
- Capacitor: package the web interface as an Android app
- Java/Kotlin: Android native shell and platform integrations
- C/C++ / Rust: optional native modules for performance or low-level features
- Python: developer tooling, validation, and asset utilities
- Go: optional future service/API layer
- Objective-C: optional iOS-specific native integration

The project is a user-space app/prototype, not a replacement for Android's operating system or firmware.

## Run the web prototype
Open `www/index.html` in a browser, or serve the `www` folder locally.

## Android app setup
1. Install Node.js and Android Studio on a computer.
2. Run `npm install`.
3. Run `npm run android:add` once to generate the Android platform project.
4. Run `npm run android:sync` to copy the web app into Android.
5. Open the generated `android/` folder in Android Studio and build/run the APK.

See `docs/ROADMAP.md` for planned native and multi-language components.
