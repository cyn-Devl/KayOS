# iDroid-inspired KayOS direction

Reference project: https://github.com/tiann/iDroid

## What iDroid actually demonstrates
iDroid runs an unmodified iOS userspace inside an Android app. It is not just an iOS-looking launcher or a WebView. Its architecture includes:
- An Android Java host app for setup, lifecycle, device input/output, and displaying the guest screen.
- A native C++20 arm64 ikernel that implements/intercepts the guest iOS kernel interface.
- Real guest processes hosted as Linux child processes and shared kernel state.
- Go firmware preparation utilities (with cgo for selected native libraries).
- Python developer/build tools.
- Optional Rust-based GPU host components and Vulkan translation for Metal rendering.
- Android SDK/NDK, CMake, Ninja, JDK, Go, Python, and Rust toolchains in its documented build setup.

## KayOS target: original user-space phone environment
KayOS should borrow the architectural lesson—clear native host, runtime/services, graphics/input bridge, and UI layers—not copy Apple's OS, firmware, assets, or iDroid source without understanding license obligations.

The near-term goal is a KayOS user-space environment that runs as an Android app and can grow toward a launcher-like experience. It cannot silently replace Android's kernel, system UI, lock screen, or privileged services from an ordinary app.

## Proposed layers
1. Android host (Java/Kotlin): activity lifecycle, immersive display, touch/gesture routing, Android Back handling, storage, media, notifications, permissions, app sandbox and device capabilities.
2. KayOS shell (HTML/CSS/JavaScript): home screen, app drawer, widgets, Control Center, theme system, settings UI, navigation, and responsive visual design. Keep web UI accessible and testable.
3. KayOS runtime/services (C++ or Rust, only when needed): native message bus, app lifecycle abstractions, rendering/input helpers, persistence and performance-critical services. Start with ordinary Android APIs before building a custom kernel-like layer.
4. Compatibility/bridge: Capacitor or a custom WebView bridge for UI-to-native APIs. Use typed, permission-aware commands; never expose arbitrary native execution to the web UI.
5. Tools (Python/Go): asset conversion, project validation, packaging, update metadata, optional cloud/service tooling.
6. iOS support (Objective-C/Swift): only if a separate iOS companion or port is pursued; it does not help the Android build itself.

## Staged development
- Stage A: responsive KayOS web UI with working app navigation, settings persistence, gestures, and PWA fallback.
- Stage B: Capacitor Android app, native fullscreen/edge-to-edge behavior, Back/keyboard handling, permissions, camera/gallery/file picker/haptics.
- Stage C: Java/Kotlin native launcher-like features and system app integrations that Android permits.
- Stage D: native C++/Rust runtime modules for concrete needs; benchmark before adding complexity.
- Stage E: optional independent KayOS service layer or custom Android-based ROM only after a stable app prototype and device-specific engineering plan.

## Reality check
iDroid is an advanced compatibility/runtime engineering project and is a work in progress. Its README currently lists arm64 processor/kernel requirements, 8 GB RAM recommended, and about 50 GB free storage for its iOS firmware workflow. Those requirements are specific to iDroid, not KayOS.

An ordinary KayOS app can deliver a polished phone-like experience but cannot become a true replacement OS or run arbitrary iOS apps just by adding C++, Rust, or other languages. Running iOS userspace would require a separate compatibility project, extensive OS/kernel ABI work, hardware support, firmware compatibility, and careful legal review.

## License and clean-room note
iDroid is GPL-3.0. If KayOS ever incorporates or modifies its code, review GPL obligations and keep required notices/source availability. For now, this document uses it as an architectural reference only; KayOS should use original code and assets.
