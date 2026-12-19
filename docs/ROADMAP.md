# KayOS architecture and roadmap

## Phase 1 — responsive app shell
- Web UI: HTML, CSS, JavaScript in `www/`
- PWA manifest and offline shell
- Capacitor wrapper to package the interface as an Android APK
- No pretend system-level powers: phone calls, camera capture, notification access, system settings, and file access require Android APIs and user permissions.

## Phase 2 — Android-native integration
- Java/Kotlin Android host for lifecycle, immersive mode, system back, status/navigation bars, permissions, share sheet, vibration, and app preferences.
- Capacitor plugins for camera/gallery, local notifications, file picker, haptics, and device information.

## Optional native languages
- C++: NDK/JNI modules for selected performance-heavy code or graphics/audio processing.
- C: low-level library code when a stable C ABI is useful; not for ordinary UI.
- Rust: safe native core/library; expose through JNI or a C ABI only when needed.
- Go: separate API/cloud service, not bundled into the UI unless a concrete backend feature requires it.
- Python: developer scripts, build helpers, asset processing, and test automation; not a typical Android production runtime.
- Objective-C: iOS-only native adapter if an iOS build is added; Android does not need it.

## Phase 3 — real phone-like features
1. Native lock-screen-like in-app experience (cannot replace Android's actual lock screen without privileged/system build access).
2. Native app drawer and settings/preferences.
3. Camera/gallery/file permissions and integrations.
4. User themes, icon packs, wallpapers, widgets, and persisted preferences.
5. Optional cloud sync / KayCloud API.

## Important distinction
KayOS currently runs as a user app/PWA. Becoming a true operating system or default system launcher requires additional Android platform/launcher permissions and, for a custom OS image, device-specific firmware/build work.
