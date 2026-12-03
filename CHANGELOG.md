# Changelog

## [1.2.0] – 2026-12-03

- Removed: Home Assistant as data source. It was a leftover of the HomeApp Generic app; the adapter always uses ioBroker. The connection mode “Live (Home Assistant)”, its settings (`homeassistant.*`) and the `HOMEASSISTANT_*` environment variables are gone. A stored Home Assistant connection is removed on start, and the app falls back to the local ioBroker.

## [1.1.1] – 2026-12-03

- Fix: web 9.7 crashed (`handleUpgrade() was called more than once`) as soon as a browser opened the HomeApp live connection, because web's own socket server takes every WebSocket upgrade. HomeApp now takes the upgrades of `/homeapp/ws` before web's socket server sees them.
- Fix: inside web, HomeApp connects to ioBroker with the plain WebSocket protocol; web 9.7 refused the former socket.io connection (“No sid found from 127.0.0.1”), so no states arrived.

## [1.1.0] – 2026-12-03

- Adapter renamed from `homeapp-gui` to `homeapp` (npm package `iobroker.homeapp`, instance `homeapp.0`, URL `/homeapp/`), matching the project name ioBroker HomeApp. ioBroker installs it as a new adapter; a new instance copies the data of the old `homeapp-gui` instance on its first start. Bookmarks, kiosk URLs, webhooks and the Spotify redirect URI must be changed to `/homeapp/`.
- Versioning: `npm run release` turns `[Unreleased]` into the new version, sets it in all package files and `io-package.json` (with news), commits and tags it; `npm run check:version` checks that everything matches. The release tooling also builds the ioBroker repository file `homeapp-repository.json`, so Admin can show updates and js-controller can upgrade automatically.
- Docs: installation from the HomeApp repository, updates and automatic updates. Repository links point to `sebheider/ioBroker-HomeApp`.
- Adapter: new icon, translated description and release notes, “Open HomeApp” link in the instance list, a tile image on web's start page and the required versions (web 9.4.0+, Admin 7+, js-controller 6.0.11+).
- Admin: the instance settings explain the setup and have a **Help** tab with getting started, security and troubleshooting notes. The `admin` folder is now part of the package, so the settings page is also present after an npm or GitHub installation.
- Docs: user guide in German and English (`docs/de`, `docs/en`) and a **Help** area in the app settings.
- Fix: the app is now mounted below `/homeapp` inside ioBroker.web. Before, it was mounted at the root, so API calls under `/homeapp/api/…` got the SPA page and its fallback answered unrelated web paths.
- Security: web's public (pre-login) routes now reach only the token-protected endpoints (camera webhook, kiosk agent report/events/radar, health check). The wall-display list `GET /api/kiosk` again requires the web login.
- Fix: the Spotify login redirect URI includes the base path, matching the URI shown in the settings. Demo covers also load under the base path.
- Server robustness: config saves are written to disk before they take effect, history drops stale series, state writes time out after 10 s, a WebSocket error no longer crashes the server, timer and request races in Synology, waste, ventilation, Bambu camera and Spotify are fixed, and ICS recurrence edge cases are handled.
- Client robustness: no duplicate live connection, safe reconnect after a server restart, no rollback of newer optimistic values, timers and pending requests are cleaned up on unmount, the service worker caches only valid same-origin responses, and list keys are stable.
- Kiosk agent: clearer errors, a hardened sensor, display and touch handling, and an atomic config write in `install.sh`.
- Refactoring: shared helpers for settings forms and integration shutdown, plus extensive English code documentation throughout.

## [1.0.0] – 2026-12-03

- First standalone ioBroker.web extension release.
- Serve the responsive HomeApp UI and integration API below the web-adapter URL.
- Preserve the HomeApp Generic dashboards, device controls, discovery, integrations, kiosk support and external modules.
- Build and API asset paths use `/homeapp-gui/`; websocket access uses short-lived, single-use tickets.
