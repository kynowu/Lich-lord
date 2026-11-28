# Lich Lord: Idle Undead

A dark pixel-art idle game. Raise undead, cast spells, merge your army through ten grades, rebirth for souls, and push the Crimson Order back forever.

## Getting the APK

Every push to `main` builds a new APK on GitHub's servers.

1. Open **Releases** on this repo (or **Actions** to watch a build).
2. Download `LichLord.apk` from the newest release on your Android phone and open it.
3. If asked, allow your browser or file manager to "install unknown apps".

New builds install over the old one and keep your save, because every build is signed with the same key (`android/app/lichlord.keystore`).
Before publishing to Google Play, create a separate private upload key and keep it out of the repo.

## Project layout

- `src/`: game source (sprites, data, engine, UI)
- `build.py`: bundles `src/` plus fonts into `www/index.html` (needs `npm i` for the fonts)
- `www/index.html`: the built game, one file, works offline
- `android/`: Capacitor Android project
- `.github/workflows/build-apk.yml`: automatic APK build
