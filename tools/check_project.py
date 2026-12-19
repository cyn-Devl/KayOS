#!/usr/bin/env python3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = ["www/index.html", "www/styles.css", "www/app.js", "www/manifest.webmanifest", "capacitor.config.json", "package.json"]
missing = [p for p in REQUIRED if not (ROOT / p).is_file()]
if missing:
    print("Missing project files:")
    for item in missing:
        print(" -", item)
    raise SystemExit(1)
html = (ROOT / "www/index.html").read_text(encoding="utf-8")
js = (ROOT / "www/app.js").read_text(encoding="utf-8")
if "viewport" not in html or "data-open" not in html:
    raise SystemExit("HTML viewport or app launch controls are missing")
if "function openApp" not in js:
    raise SystemExit("App navigation logic is missing")
print("KayOS project structure OK")
print("Note: this checks file presence and basic wiring, not a full Android build.")
