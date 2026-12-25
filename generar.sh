#!/bin/sh
set -eu
cd "$(dirname "$0")"
sh gradlew --no-daemon assembleDebug
cp app/build/outputs/apk/debug/app-debug.apk Fuerza-Personal.apk
echo "APK creado en $PWD/Fuerza-Personal.apk"
