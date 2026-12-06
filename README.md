# PokéBonk Offline

Unofficial offline PokéBonk for **macOS, Windows, Linux, and Android**. Normal progression and local saves—no account required or automatic unlocks.

**App v1.6.0 · Bundled game v0.11.7 · Season 5**

[Download the latest release](https://github.com/Nicartjay/pokebonk-offline-standard/releases/latest) · [Report a bug](https://github.com/Nicartjay/pokebonk-offline-standard/issues)

## Features

- Classic, Endless, Relay, Practice, and Daily Mutation.
- Hoenn starters and Pokémon, new maps, daily rewards, the earned Season Pass and Day Care.
- Friendly Versus with bans, blind picks, Tactics and native peer rooms—no ranked ladder or prizes.
- Archived Boss Rush, Lavender Tower and Expedition events stay open with earned passes and missions.
- Great Expedition with local loot, extraction, inventory, shop, earned pass rewards and 2–4-player teams.
- Co-op: LAN, STUN-only Internet connections, or direct-first TURN fallback. Choose maps, difficulty and modes; browse rooms or join by code. Temporary connection interruptions have a 90-second recovery window while apps remain open. See the [co-op guide](standard/docs/internet-coop.md).
- Pokédex+, 1,684 bundled rental builds for 213 Pokémon, Personal Records and JSON save backups.
- Download progress and explicit installation in the game-styled updater; improved graphics quality, 30-FPS Battery Saver and Android readability.
- Optional cross-platform cloud saves with Google sign-in, manual sync, backup history and conflict review. No Google Drive access.

LAN and solo play need no Internet. Optional cloud saves and Internet co-op use separate services; official accounts, leaderboards and competitive prizes are excluded.

## Install

| Platform | Download | Installation |
| --- | --- | --- |
| macOS 13+ | DMG / ZIP; `arm64` for Apple Silicon, `x64` for Intel | Drag the app into Applications. |
| Windows x64 | Setup EXE or portable EXE / ZIP | Run setup or unpack the portable version. |
| Linux x64 | AppImage / DEB | Make the AppImage executable or install the DEB. |
| Android 8+ | APK | Install over the existing app; do not uninstall first. |

macOS builds are not notarized, and Windows builds are unsigned, so OS security warnings may appear.

## Saves and updates

Use **Player & saves** to export/import backups or check for updates. Progress is stored outside the installed app. **Back up your save before updating**, especially on Android.

Complete unfinished runs in the previous version before upgrading; their checkpoints are preserved, but older-engine runs cannot resume in this version.

The app automatically checks signed GitHub releases; downloads and installation require your confirmation. Gameplay works offline. Website updates are adapted separately before being included in an app release.

Cloud saves are optional and capacity-limited. Only completed progress syncs; device settings stay local. On Mac, cloud sign-in stays in memory—reconnect after fully quitting, without Keychain access. Android uses a **Return to game** tap in Chrome. See the [cloud-save guide](standard/docs/cloud-saves.md) and service [privacy policy](https://pokebonk-offline-cloud.nicartjay.workers.dev/privacy).

## Develop

Requires **Node 26** and **pnpm 10.33.2**. Android builds also need **JDK 21** and **Android SDK 36**.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

See the [maintenance guide](standard/docs/maintenance.md) for builds, signing, and releases. Successful full builds automatically remove older Actions artifacts while preserving published releases.

The optional [co-op gateway](services/coop-gateway/README.md) keeps permanent TURN credentials server-side.

## Credits

Original game: **Charcher** · Shell tooling: **VdustR** · Offline adaptation: **Nicartjay**

The [AGPL-3.0 license](LICENSE) covers the shell, not third-party game assets. Pokémon and other game assets remain their owners’ property. See [credits and asset notices](NOTICE.md).
