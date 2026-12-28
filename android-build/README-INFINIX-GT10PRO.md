# Vela Launcher — Infinix GT 10 Pro Setup & APK Build Guide

## Device Optimizations Included
- **Display geometry:** 20:9 aspect ratio (1080 × 2400 FHD+) with centered punch-hole safe-area padding (`viewport-fit=cover`).
- **AMOLED battery saving:** Pure OLED Black mode (`#000000`) inside **Screen 25 (Display Mode)**.
- **120Hz motion:** GPU-composited `transform`/`opacity` animations with selectable `60 / 90 / 120Hz` tuning inside **Screen 27 (Animations & 120Hz)**.
- **All 46 live screens:** Every screen (Core 1–9, Widgets & Personalization 10–20, Customization 21–29, Settings 30–38, Onboarding 39–43, Empty States 44–46) is interactive and saved locally.

## Option 1 — Instant Install (No PC Required, PWA)
1. Open the shared app URL in Chrome on your **Infinix GT 10 Pro**.
2. Tap **Install App** (or Chrome `⋮ Menu → Add to Home screen / Install app`).
3. Vela runs fullscreen offline at 120Hz with zero browser chrome.

## Option 2 — Compile Native Android APK
Because the cloud workspace does not include JDK 17 / Android SDK / Gradle, compile the binary `.apk` on any PC (or CI runner) with Android Studio:

```bash
bash android-build/build-apk.sh
```

Output file:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

Copy `app-debug.apk` to your Infinix GT 10 Pro and tap to install.

### Set as Default Launcher on Infinix GT 10 Pro (Android 13 / XOS 13 for GT)
1. Merge `android-build/AndroidManifest-launcher-snippet.xml` into `android/app/src/main/AndroidManifest.xml` before running `./gradlew assembleDebug`.
2. On the phone, open **Settings → App management → Default apps → Home app**.
3. Select **Vela Launcher**.
