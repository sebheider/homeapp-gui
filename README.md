![Logo](admin/homeapp-gui.png)

# HomeApp GUI for ioBroker

HomeApp is a responsive smart-home interface delivered as an **ioBroker.web extension**. The complete React interface and its API run below the web adapter, so the browser uses the normal ioBroker web login and no separate Docker container or HTTP port is needed.

The project is based on [HomeApp Generic](https://github.com/sebheider/homeapp-generic) and keeps its integrated backend for device control, discovery, history, alerts, cameras, weather, Spotify, printers, mower, kiosk sensors and external modules. The web extension connects to the configured ioBroker `web` instance over its local Socket.IO endpoint. All other integrations remain optional.

## Features

- Responsive overview, rooms, lights, climate, energy and custom dashboards
- Live datapoint updates, scenes, device discovery, history charts and state-permission checks
- Optional Surveillance Station cameras and motion pop-ups
- Optional weather forecast and radar, waste collection calendar, ventilation advice and Pushover
- Optional OctoPrint/Bambu Lab, Spotify Connect and Navimow pages
- Kiosk display controls and the Raspberry Pi sensor agent
- Installable external modules, themes, animations and kiosk layout

The UI is served at `http(s)://<ioBroker-host>:<web-port>/homeapp-gui/`. A wall tablet or kiosk can be any device with a browser; ioBroker stays on its normal host. A Raspberry Pi is optional and is only needed for the separate sensor/display-control agent.

## Install

Requirements: js-controller 6.0.11+, Admin 7+, web 9.4.0+.

1. Install and start the ioBroker **web** adapter. This extension targets `web.0` by default.
2. Install this repository as an adapter. In Admin, enable expert mode, open **Adapters**, click the GitHub icon, choose **Custom**, enter `https://github.com/sebheider/homeapp-gui` and click **Install**. Or on the ioBroker host:

   ```bash
   cd /opt/iobroker
   npm install https://github.com/sebheider/homeapp-gui.git
   iobroker add homeapp-gui
   ```

3. In the instance settings, set **Web adapter instance** to the web instance serving the page (default `web.0`) and save; web loads the extension without a restart. The extension is mounted at `/homeapp-gui/`.
4. Open the URL above. On first start, use **Settings → Connections** to enter an ioBroker user and password for the local web adapter connection. Give that account only the state access the dashboard needs. If web authentication is disabled, leave the credentials empty.

The user guide with setup, kiosk, security and troubleshooting notes is available in [German](docs/de/README.md) and [English](docs/en/README.md). Short help is also shown on the **Help** tab of the instance settings and in the app under **Settings → Help**.

The adapter instance's data directory stores the app settings, history and installed modules. Use the web adapter's HTTPS and access-control settings for browser access; the app API and webhook tokens are served under the adapter path.

## Development

Requirements: Node.js 20.19+ (20.x) or 22.12+.

```bash
npm install
npm test
npm run build
```

The frontend is built with base path `/homeapp-gui/`; this matches the ioBroker web-extension route. Server unit tests run under `server/`, client tests under `client/`, and the kiosk agent tests under `kiosk-agent/`.

For frontend work, run the HomeApp server with `PORT=8099 node server/src/index.js` and the Vite dev server with `npm --prefix client run dev`. The production build must use `npm run build` at the repository root so asset and API URLs target the adapter mount.

## Project layout

- `client/` — React/TypeScript interface
- `server/` — API and integrations hosted by the web extension
- `lib/web.js` — ioBroker.web extension entry point
- `io-package.json` — adapter metadata and web-extension configuration
- `kiosk-agent/` — optional Raspberry Pi wall-display agent
- `admin/` — adapter icon (`homeapp-gui.svg` is the source) and instance settings page
- `docs/de/`, `docs/en/` — user guide
- `docs/MODULES.md` — external module format and SDK

## License and origin

MIT. The UI and backend originate from [HomeApp Generic](https://github.com/sebheider/homeapp-generic); this repository packages that app as a native ioBroker web extension.
