#!/usr/bin/env bash
set -euo pipefail

# Build the production web bundle first
npm install
npm run build

# Add Capacitor Android wrapper if not yet initialized
npm install --no-save @capacitor/core @capacitor/cli @capacitor/android
if [ ! -d "android" ]; then
  npx cap add android
fi

# Sync web assets (dist/) into the Android project
npx cap sync android

echo ""
echo "Next manual step before compiling:"
echo "  Merge android-build/AndroidManifest-launcher-snippet.xml into android/app/src/main/AndroidManifest.xml"
echo "  so Vela appears in Settings -> App management -> Default apps -> Home app on Infinix GT 10 Pro."
echo ""

# Compile debug APK (requires JDK 17 + Android SDK / ANDROID_HOME)
cd android
./gradlew assembleDebug

echo ""
echo "APK built at: android/app/build/outputs/apk/debug/app-debug.apk"
