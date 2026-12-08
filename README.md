# Naruto: Akatsuki Chronicles – Testversionen

[Spielseite mit Download, Roadmap und Bugreport](https://akatsuki-chronicles.de/)

## Android · Basis R16 mit Spielupdate R20

**[AkatsukiChronicles.apk herunterladen](https://akatsuki-download.smxn-vs-lobby.workers.dev/nac-android-r16-content-20261127/AkatsukiChronicles.apk)** · **72,74 MB** (72.742.147 Bytes), Android 7 oder neuer und ARM64.

1. Lade die APK vollständig herunter. Tippe sie in „Dateien/Downloads“ an und installiere sie; falls nötig, erlaube die Installation aus dieser Quelle. Eine vorhandene App nicht vorher deinstallieren, einfach drüber installieren.
2. Öffne die App. Beim ersten Start lädt sie automatisch **5,78 GB Spieldaten** (5.782.550.808 Bytes). Verwende dafür möglichst WLAN. Der Download lässt sich pausieren und fortsetzen.
3. Danach lädst du im Hauptmenü mit „Update laden“ das neueste Spielupdate und startest das Spiel einmal neu.

SHA-256 der APK: `892d098b0b9741973d225c2dee52de5f8c4eadcd64952e0d69f350f5ae05d9e5`.

## PC · Basis R16 mit Spielupdate R20

**[Vollständige Windows-Fassung herunterladen](https://akatsuki-download.smxn-vs-lobby.workers.dev/nac-pc-20261127-151538/AkatsukiChronicles_PC.zip)** · **5,83 GB** (5.826.970.433 Bytes), Windows 10/11 mit 64 Bit.

Entpacke die ZIP vollständig in einen neuen Ordner und starte `AkatsukiChronicles.exe`. Lass die enthaltenen Dateien zusammen. Die vollständigen R16-Spieldaten liegen bei. Das neueste Spielupdate lädst du im Hauptmenü mit „Update laden“.

[PC-Installationshinweise auf der Website](https://akatsuki-chronicles.de/?platform=pc#pc-installation)

SHA-256 der ZIP: `18700b44d257309d6eb10ec5364e5c64ca84d72388f9b19dd4d5e65670b4086d`.

## Spielupdate R20 für die R16-Basis

Aktuell ist das kumulative Spielupdate **R20** (336,7 MB, [Versionshinweise](https://github.com/grandelbart-oss/akatsuki-chronicles-updates/releases/tag/nac-android-r16-content-20261127-r20)). Android und PC mit derselben R16-Basis verwenden denselben Patch. Er wird im Hauptmenü mit „Update laden“ geladen; danach das Spiel vollständig schließen und neu starten.

Frühere Basis-Downloads bleiben erreichbar: Android [R12](https://akatsuki-download.smxn-vs-lobby.workers.dev/nac-android-r12-content-20261123/AkatsukiChronicles.apk), [10.11.2026](https://akatsuki-download.smxn-vs-lobby.workers.dev/nac-android-20261110-204351/AkatsukiChronicles.apk); PC [R12](https://akatsuki-download.smxn-vs-lobby.workers.dev/nac-pc-20261124-083548/AkatsukiChronicles_PC.zip), [10.11.2026](https://akatsuki-download.smxn-vs-lobby.workers.dev/nac-pc-20261110-204351/AkatsukiChronicles_PC.zip). Ein GitHub-Konto ist für den Download nicht erforderlich.

Bei einer Fehlermeldung bitte die Plattform, den Stand aus dem Hauptmenü und den Ablauf im [Bugreport](https://akatsuki-chronicles.de/#bugreport) nennen.

## Website-Daten

`docs/apk_extern.json` führt die festen Android- und PC-Basisdownloads sowie den automatischen Inhaltsdownload. `tools/website_daten.py` erhält deren Revisionen, Adressen, Größen und Prüfsummen unverändert. Zusätzlich liest es GitHub Latest: Nur ein öffentliches, zur jeweiligen Basis passendes kumulatives Update wird als getrenntes `gameplayUpdate` ausgegeben. Ein Release für eine andere Basis ändert die Installer nicht und wird ihnen nicht als Update zugeordnet.

Der Generator prüft Release-Tag, Basis, Engine, Schema, Asset-Adresse, Größe und SHA-256-Felder auf Konsistenz. Die kryptografische Manifestprüfung erfolgt im Freigabeschritt und in den Spielen. Fehlende oder widersprüchliche Metadaten eines passenden Updates stoppen den Website-Neubau.

Lokale Prüfungen ohne Veröffentlichung:

```text
python tools/test_website_daten.py
node tools/test_website_ui.cjs
node --check docs/ui.js
git diff --check
```

Website-Daten aus tatsächlich veröffentlichten Releases erzeugen:

```text
python tools/website_daten.py --roadmap docs/roadmap.json --output docs/data.js
```

Der Workflow für Release-Ereignisse fordert weiterhin ausschließlich einen separaten Website-Lauf auf `main` an; er stellt keine Website aus einem Release-Tag bereit.

[Alle bisherigen Veröffentlichungen](https://github.com/grandelbart-oss/akatsuki-chronicles-updates/releases)
