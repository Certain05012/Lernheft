#!/bin/bash
# Baut die iPad-App als unsignierte IPA (nur auf einem Mac mit Xcode; auf GitHub macht das release.yml).
# Signiert wird sie erst beim Installieren mit Sideloadly und der eigenen Apple-ID, Anleitung: Apple/README.md
#   bash baue-ipa.sh [ziel.ipa]
set -euo pipefail
cd "$(dirname "$0")"
ziel="${1:-$PWD/Lernheft.ipa}"
case "$ziel" in /*) ;; *) ziel="$PWD/$ziel" ;; esac
version="$(node -p "require('./package.json').version")"
bau="$PWD/ios/App/build"
rm -rf "$bau"; mkdir -p "$bau"

npm run ios
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release -sdk iphoneos \
  -destination 'generic/platform=iOS' -derivedDataPath "$bau" \
  MARKETING_VERSION="$version" CURRENT_PROJECT_VERSION="${GITHUB_RUN_NUMBER:-1}" \
  CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO CODE_SIGN_IDENTITY="" build 2>&1 | tee "$bau/xcodebuild.log" | grep -E "error:|warning: .*(App/App/|[Pp]encil)|BUILD" || true
grep -q "BUILD SUCCEEDED" "$bau/xcodebuild.log" || { tail -60 "$bau/xcodebuild.log"; echo "Der Bau ist fehlgeschlagen."; exit 1; }
# Swift warnt nur, wenn eine Pencil-Methode knapp neben der von UIKit liegt; sie würde dann nie aufgerufen
if grep -E "nearly matches" "$bau/xcodebuild.log"; then echo "Eine Methode des Apple Pencil passt nicht zu UIKit."; exit 1; fi

app="$bau/Build/Products/Release-iphoneos/App.app"
# Prüfen, was in der App liegt, bevor sie jemand installiert
wert() { /usr/libexec/PlistBuddy -c "Print :$1" "$app/Info.plist"; }
[ "$(wert CFBundleShortVersionString)" = "$version" ] || { echo "Falsche Version in der App"; exit 1; }
[ "$(wert CFBundleURLTypes:0:CFBundleURLSchemes:0)" = "ch.lernheft.app" ] || { echo "Adresse für die Anmeldung fehlt"; exit 1; }
lipo -archs "$app/App" | grep -q arm64
for d in public/index.html public/ipad/bruecke.js public/ipad/ablage.js public/leinwand.js public/vendor/pdf.min.js capacitor.config.json; do [ -f "$app/$d" ] || { echo "Fehlt in der App: $d"; exit 1; }; done
[ -d "$app/Frameworks/Capacitor.framework" ] || { echo "Capacitor fehlt in der App"; exit 1; }
strings -a "$app/App" > "$bau/namen.txt"
for s in pencilInteractionDidTap: pencilInteraction:didReceiveTap: pencilInteraction:didReceiveSqueeze:; do
  grep -qxF "$s" "$bau/namen.txt" || { echo "Pencil-Geste fehlt in der App: $s"; exit 1; }
done

lager="$(mktemp -d)"
mkdir "$lager/Payload"; cp -R "$app" "$lager/Payload/"
rm -f "$ziel"
(cd "$lager" && zip -qry "$ziel" Payload)
rm -rf "$lager"
echo "IPA: $ziel ($(du -h "$ziel" | cut -f1)), Version $version, ab iPadOS $(wert MinimumOSVersion)"
