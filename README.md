# KayOS

Kaypon's modern phone-interface project: a responsive Glass home screen packaged as an Android app, with a native bridge for selected device actions.

## Implemented layers
- HTML/CSS/JavaScript — home screen, widgets, app launcher, Control Center, local notes, safe arithmetic calculator, image/file selection, share drafts, wallpaper and appearance.
- Capacitor — packages the web UI into an Android WebView app.
- Kotlin — Android Activity and registered KayOS bridge: device information, haptics, Android toast, clipboard, external intents/share sheet, and per-app window brightness.
- Java — Android device-info compatibility utility.
- C++17 — JNI utility source and CMake module (optional; not linked into the APK build yet).
- Rust — reusable tested utility crate (not linked into APK yet).
- Python — source sanity checker.
- Go — optional companion-service health endpoint.
- Objective-C — iOS share/platform helper (iOS target not configured yet).

## Honest feature status
KayOS is an Android app/user-space phone interface, not a replacement OS, launcher, firmware, or iOS runtime. Phone and Messages create drafts/open system apps; they do not silently place calls or send SMS. Weather and KayStore are demo screens. Camera/photos use Android WebView capture/file pickers where supported; full native camera/gallery APIs and system-level controls are future work. Only the Kotlin bridge is currently installed by the Android APK workflow.

## Run in browser
Open www/index.html or serve the www directory with a static server. Some browser/native functions require the packaged Android build.

## Build APK with GitHub Actions
1. Open https://github.com/cyn-Devl/KayOS/actions/workflows/android-apk.yml
2. Choose Run workflow (or push a change to main).
3. Wait for the workflow to finish successfully.
4. Open that run and download the KayOS-debug-apk artifact.

The generated Android project is built in CI and is not checked into the repository. A successful workflow run is required before claiming the APK build is verified.
