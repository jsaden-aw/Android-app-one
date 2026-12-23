#!/bin/bash
# Builds and signs dist/RollingBones.apk with the system Android tools (no Gradle needed).
set -eo pipefail; : "${KS:?set KS to your private signing key (.keystore)}"; KS=$(realpath "$KS"); unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS; cd "$(dirname "$0")/.."; B=build/apk; rm -rf $B; mkdir -p $B/classes $B/assets dist; JAR=/usr/lib/android-sdk/platforms/android-23/android.jar; FW=${FRAMEWORK:-$JAR}
cp -r www $B/assets/www
javac -nowarn -source 8 -target 8 -bootclasspath $JAR -d $B/classes android/src/app/rollingbones/*.java 2>&1 | grep -v "^warning\|^Note\|warnings$" || true
(cd $B/classes && dalvik-exchange --dex --min-sdk-version=24 --output=../classes.dex .)
aapt package -f -M android/AndroidManifest.xml -S android/res -A $B/assets -I $FW -0 webp -0 png -0 woff2 -F $B/raw.apk
(cd $B && aapt add raw.apk classes.dex >/dev/null)
zipalign -f -p 4 $B/raw.apk $B/aligned.apk
apksigner sign --ks "$KS" --ks-pass "pass:${KSPASS:-carillon}" --min-sdk-version 24 --out dist/RollingBones.apk $B/aligned.apk
apksigner verify --verbose --min-sdk-version 24 dist/RollingBones.apk | head -5; aapt dump badging dist/RollingBones.apk | grep -E "^package|sdkVersion|targetSdk|launchable|application:|uses-perm"; ls -la dist/RollingBones.apk
