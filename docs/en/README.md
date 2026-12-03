![Logo](../../admin/homeapp-gui.png)

# ioBroker HomeApp – Help

ioBroker HomeApp is an integrated smart-home app for wall tablets, phones and desktops. It runs as an extension inside the ioBroker **web** adapter – no extra port, container or server is needed.

![Overview](../screenshots/overview.png)

## Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Setup](#setup)
- [Usage](#usage)
- [Wall tablet and kiosk](#wall-tablet-and-kiosk)
- [Security](#security)
- [Data and backup](#data-and-backup)
- [Troubleshooting](#troubleshooting)

## Requirements

| Component | Version |
| --- | --- |
| js-controller | ≥ 6.0.11 |
| Admin | ≥ 7.0.0 |
| web | ≥ 9.4.0 |
| Node.js | 20.19+ or 22.12+ |

## Installation

### From the Admin interface

1. Enable **expert mode** at the top of Admin.
2. Open **Adapters**, click the **GitHub icon** (“Install from custom URL”) and choose the **Custom** tab.
3. Enter `https://github.com/sebheider/homeapp-gui` and click **Install**. The interface is built during installation, which can take a few minutes.
4. Add an instance of **ioBroker HomeApp**.

### From the command line

```bash
cd /opt/iobroker
npm install https://github.com/sebheider/homeapp-gui.git
iobroker add homeapp-gui
```

## Setup

1. In the instance settings select the **web adapter instance** (default `web.0`) and save. web loads HomeApp automatically.
2. Open HomeApp at `http(s)://<ioBroker host>:<web port>/homeapp-gui/` – or use the **Open HomeApp** link in the instance list or the tile on web's start page.
3. Without a connection the app starts in **demo mode** with sample data.
4. In the app, enter user and password of an ioBroker user under **Settings → Connections & access**. If web runs without authentication, leave the fields empty.
5. Use **Settings → Devices** to discover devices, map states and assign rooms.

All other features (cameras, weather, energy, Spotify, 3D printers, mower, waste collection, ventilation, Pushover, modules) are also set up in the app under **Settings**. A short help is available in the app under **Settings → Help**.

## Usage

- **Overview**: time, weather, system status and notices at a glance.
- **Rooms, lights, climate, energy**: control devices by room or type, history charts.
- **Scenes**: trigger several actions with one tap.
- **Custom dashboards**: arrange widgets freely.
- **Modules**: external modules extend the app, see [MODULES.md](../MODULES.md).

## Wall tablet and kiosk

Any device with a browser can serve as a wall display. Kiosk mode, night dimming and screensaver are set under **Settings → Display & controls**. Over HTTPS, HomeApp can be installed as an app (PWA).
Choose German or English in **Settings → Display & controls → Interface language**. The choice is saved only in the current browser on the current device.

Optionally, the [kiosk agent](../../kiosk-agent/README.md) controls display, presence radar (LD2410), light and CO₂ sensors on a Raspberry Pi.

## Security

- HomeApp uses web's login, user permissions and HTTPS settings. Enable HTTPS and authentication in web for access from outside your home network.
- The user configured in the app should only be allowed to read and write the states the dashboard needs.
- Only the camera webhook, the kiosk agent endpoints and the health check are reachable without login – each protected by its own token.

## Data and backup

Settings, history and installed modules are stored in the instance data folder (`iobroker-data/homeapp-gui.0`) and are included in the ioBroker backup.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| Page not found (404) | Is the right web instance selected and running? The state `homeapp-gui.0.info.extension` shows whether HomeApp has been loaded. |
| No messages in the HomeApp log | HomeApp runs inside the web process – its messages appear in the log of the web instance. |
| “Frontend nicht gebaut” (“frontend not built”) in the log | The installation was interrupted. Reinstall the adapter or run `npm run build` in the adapter folder. |
| No live values | Check user, password and permissions under **Settings → Connections & access**. |
| Installation fails on a Raspberry Pi | Building the interface needs a lot of memory; increase swap and install again. |

Please report problems and requests as an [issue on GitHub](https://github.com/sebheider/homeapp-gui/issues).
