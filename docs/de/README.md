![Logo](../../admin/homeapp-gui.png)

# ioBroker HomeApp – Hilfe

ioBroker HomeApp ist eine integrierte Smart-Home-App für Wandtablets, Handys und PCs. Sie läuft als Erweiterung im ioBroker-Adapter **web** – es wird kein eigener Port, Container oder Server benötigt.

![Übersicht](../screenshots/overview.png)

## Inhalt

- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Einrichtung](#einrichtung)
- [Bedienung](#bedienung)
- [Wandtablet und Kiosk](#wandtablet-und-kiosk)
- [Sicherheit](#sicherheit)
- [Daten und Backup](#daten-und-backup)
- [Fehlerbehebung](#fehlerbehebung)

## Voraussetzungen

| Komponente | Version |
| --- | --- |
| js-controller | ≥ 6.0.11 |
| Admin | ≥ 7.0.0 |
| web | ≥ 9.4.0 |
| Node.js | 20.19+ oder 22.12+ |

## Installation

### Über die Admin-Oberfläche

1. In Admin oben den **Expertenmodus** einschalten.
2. **Adapter** öffnen, auf das **GitHub-Symbol** („Adapter aus eigener URL installieren“) klicken und den Reiter **Benutzerdefiniert** wählen.
3. `https://github.com/sebheider/homeapp-gui` eintragen und **Installieren** klicken. Die Oberfläche wird dabei gebaut – das kann einige Minuten dauern.
4. Eine Instanz von **ioBroker HomeApp** anlegen.

### Über die Kommandozeile

```bash
cd /opt/iobroker
npm install https://github.com/sebheider/homeapp-gui.git
iobroker add homeapp-gui
```

## Einrichtung

1. In den Instanzeinstellungen die **Web-Adapter-Instanz** wählen (Standard `web.0`) und speichern. web lädt HomeApp automatisch.
2. HomeApp im Browser öffnen: `http(s)://<ioBroker-Host>:<web-Port>/homeapp-gui/` – oder über den Link **HomeApp öffnen** in der Instanzübersicht bzw. die Kachel auf der Startseite von web.
3. Ohne Verbindung startet die App im **Demo-Modus** mit Beispieldaten.
4. In der App unter **Einstellungen → Verbindungen & Zugriff** Benutzer und Passwort eines ioBroker-Benutzers eintragen. Läuft web ohne Anmeldung, bleiben die Felder leer.
5. Unter **Einstellungen → Geräte** Geräte automatisch suchen lassen, Datenpunkte zuordnen und Räume vergeben.

Alle weiteren Funktionen (Kameras, Wetter, Energie, Spotify, 3D-Drucker, Mähroboter, Müllabfuhr, Lüftung, Pushover, Module) werden ebenfalls in der App unter **Einstellungen** eingerichtet. Eine Kurzhilfe gibt es in der App unter **Einstellungen → Hilfe**.

## Bedienung

- **Übersicht**: Uhrzeit, Wetter, Systemstatus und Hinweise auf einen Blick.
- **Räume, Licht, Klima, Energie**: Geräte nach Raum oder Typ steuern, Verläufe als Diagramm.
- **Szenen**: mehrere Aktionen mit einem Tipp auslösen.
- **Eigene Dashboards**: Widgets frei anordnen.
- **Module**: externe Module erweitern die App, siehe [MODULES.md](../MODULES.md).

## Wandtablet und Kiosk

Jedes Gerät mit Browser kann als Wanddisplay dienen. Unter **Einstellungen → Anzeige & Bedienung** lassen sich Kioskmodus, Nachtabdunkelung und Bildschirmschoner einstellen. Über HTTPS kann HomeApp als App (PWA) installiert werden.

Optional steuert der [Kiosk-Agent](../../kiosk-agent/README.md) auf einem Raspberry Pi Display, Präsenzradar (LD2410), Licht- und CO₂-Sensor.

## Sicherheit

- HomeApp verwendet die Anmeldung, Benutzerrechte und HTTPS-Einstellungen von web. Für Zugriff von außen HTTPS und Authentifizierung in web aktivieren.
- Der in der App hinterlegte Benutzer sollte nur die Datenpunkte lesen und schreiben dürfen, die das Dashboard benötigt.
- Ohne Anmeldung erreichbar sind nur Kamera-Webhook, Kiosk-Agent-Schnittstellen und Statusprüfung – jeweils durch ein eigenes Token geschützt.

## Daten und Backup

Einstellungen, Verlauf und installierte Module liegen im Datenordner der Instanz (`iobroker-data/homeapp-gui.0`) und werden vom ioBroker-Backup erfasst.

## Fehlerbehebung

| Problem | Lösung |
| --- | --- |
| Seite nicht gefunden (404) | Richtige web-Instanz gewählt? Läuft sie? Der Datenpunkt `homeapp-gui.0.info.extension` zeigt, ob HomeApp geladen wurde. |
| Keine Meldungen im HomeApp-Log | HomeApp läuft im Prozess von web – Meldungen stehen im Log der web-Instanz. |
| „Frontend nicht gebaut“ im Log | Installation wurde abgebrochen. Adapter erneut installieren oder im Adapterordner `npm run build` ausführen. |
| Keine Live-Werte | Benutzer, Passwort und Rechte unter **Einstellungen → Verbindungen & Zugriff** prüfen. |
| Installation bricht auf dem Raspberry Pi ab | Beim Bauen der Oberfläche wird viel Speicher benötigt; ggf. Swap vergrößern und erneut installieren. |

Probleme und Wünsche bitte als [Issue auf GitHub](https://github.com/sebheider/homeapp-gui/issues) melden.
