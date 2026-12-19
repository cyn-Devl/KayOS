#!/usr/bin/env python3
"""Quick sanity checks for KayOS source files and Android bridge."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = [
    "www/index.html", "www/styles.css", "www/app.js",
    "package.json", "capacitor.config.json",
    "native/android/app/src/main/java/com/kaypon/kayos/KayOSPlugin.kt",
    "native/android/app/src/main/java/com/kaypon/kayos/MainActivity.kt",
    "native/cpp/kayos_native.cpp",
]

missing = [name for name in REQUIRED if not (ROOT / name).is_file()]
if missing:
    print("KayOS validation failed. Missing files:")
    print("\n".join(f" - {name}" for name in missing))
    raise SystemExit(1)

html = (ROOT / "www/index.html").read_text(encoding="utf-8")
js = (ROOT / "www/app.js").read_text(encoding="utf-8")
if 'id="app-grid"' not in html or "function openApp" not in js:
    raise SystemExit("KayOS home/app launch structure not found")
print("KayOS source checks passed. Android build still needs CI/Gradle verification.")
