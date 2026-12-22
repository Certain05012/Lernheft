# Lernheft

Persönliche Lern-App mit Handschrift: **Skripte (PDF) beschriften, Notizbücher und Whiteboards**, am Windows-PC und auf dem iPad.
Läuft lokal und offline. Der Datenordner darf in Dropbox, OneDrive, Google Drive oder iCloud liegen; schreiben PC und iPad auf
derselben Seite, führt das Lernheft beide Fassungen zusammen.

## Herunterladen

| Gerät | Datei | So geht's |
|---|---|---|
| **iPad (App)** | [Lernheft.ipa](https://github.com/Certain05012/Lernheft/raw/main/Apple/Lernheft.ipa) | [Mit Sideloadly installieren](Apple/README.md), ohne Mac. Mit Gesten am Apple Pencil |
| **iPad (Web-App)** | [im Browser öffnen](https://certain05012.github.io/Lernheft/) | [In Safari zum Home-Bildschirm](Apple/Web-App.md), läuft nicht ab |
| **Windows** | [neueste Version](../../releases/latest) (`…-Windows.zip`) | Zip entpacken, `Lernheft.exe` starten |

**Windows:** Beim ersten Start legt das Lernheft die Ordner `Bibliothek` und `Daten` neben dem Programm an oder in einem frei
wählbaren Speicherort (Menü › Speicherort). Meldet Windows „Unbekannter Herausgeber“: *Weitere Informationen › Trotzdem ausführen*
(das Programm ist nicht signiert).

## Funktionen

**Schreiben**
- **Ein Stift, drei Arten**: Füllfederhalter (Druck gibt die Breite, schnelle Züge werden feiner), Kugelschreiber (gleich breit), Pinselstift (setzt fein an, läuft spitz aus), durchgezogen, gestrichelt oder gepunktet; meldet der Stift seine Drehung, dreht sich die Feder des Füllers mit
- Druck wie beim Apple Pencil: fliessende Strichbreite, die Druckkurve stellt sich selbst auf den Stift ein (eigene Kurve möglich); Neigung, Strich-Stabilisierung, Stiftbreite in Millimetern
- **Apple Pencil**: doppelt tippen = Radierer, zusammendrücken = Palette (iPad-App)
- **Vorschau beim Schweben**: der Apple Pencil über dem Blatt zeigt, wo und wie breit der Strich ansetzt
- Werkzeuge: Stift, Marker, Radierer, Lasso, Haftnotiz, Text, Laserpointer (leuchtet nur, solange Stift oder Taste gedrückt sind)
- **Text**: tippen und schreiben, Grösse (pt) und Farbe in der Werkzeugleiste, antippen bearbeitet, ziehen verschiebt
- Satte Tinte und eine Linie, die direkt unter der Pencil-Spitze entsteht (vorhergesagte Punkte), auch in der Web-App
- **Halten**: Stift am Strichende ruhig halten → gerade Linie; bei geschlossenen Strichen Dreieck, Viereck, Rechteck, Vieleck, Kreis oder Ellipse
- **Überkritzeln** löscht Geschriebenes (ein-/ausschaltbar)
- **Einkreisen und antippen** wählt aus, ohne zum Lasso zu wechseln
- **Palette am Stift**: Werkzeuge, Farben und Grössen dort, wo man schreibt (Apple Pencil Pro zusammendrücken, Menü der Seite oder eine eigene Geste)

**Dokumente**
- **Startseite** im Regal-Stil: Seitenleiste (Dokumente, Favoriten, Skripte, Notizbücher, Whiteboards, Papierkorb), Cover mit Stern, Name und Datum, Suche, „Neu“-Menü, Sortierung
- **Bibliothek** mit Ordnern, Skripten (PDF), Notizbüchern (A4/A3) und Whiteboards
- **Seitenleiste für PDFs**: alle Seiten als Bilder, Inhalt (Kapitel aus dem PDF oder erkannte Überschriften), Lesezeichen, Suche im Text (Strg+F)
- **Zurück nach einem Sprung**: nach dem Sprung zu einem Lesezeichen führt „Zurück zu Seite X“ genau zurück und wieder hin (Aufgaben ↔ Lösungen)
- **Papierkorb** in der App: wiederherstellen oder endgültig löschen
- **Whiteboard**: unendliche Fläche, frei zoom- und verschiebbar; als Seiten-Dokument kopieren und umgekehrt
- **Neue Seite** durch Wischen über das Seitenende
- **Tabs** oben auf Startseite und in Dokumenten (rund, waagrecht scrollbar, Dropdown für Tabs ausserhalb des Bilds), zwei Dokumente nebeneinander, eigenes Fenster, Vollbild
- **Schieber** rechts zum schnellen Blättern, nur beim Scrollen sichtbar
- Ein Farbsatz für alles: Hell, Dunkelgrau oder Dunkelblau

**Daten**
- **Autosave**: ein Dokument = ein Ordner mit versioniertem Format, atomares Schreiben, Sicherungskopie der vorigen Fassung
- **Cloud-Abgleich** mit Zusammenführen von Konfliktkopien
- **Export** als PDF und PNG an einen frei gewählten Ort („Speichern unter“); PDF mit Notizen auf dem Skript oder mit allen Notizen; alles in einer Datei sichern (`*.lernheft`)

## Selbst bauen

Voraussetzung: Windows, [Node.js](https://nodejs.org) 20 oder neuer.

```bash
git clone https://github.com/certain05012/lernheft.git
cd lernheft/Programm/Quellcode/app
npm install
npm run verteilen      # baut die App und erzeugt Lernheft.exe im Hauptordner
```

Die Oberfläche (`Programm/Quellcode/webseite`) ist reines HTML/CSS/JS ohne Build-Schritt. Tests und Hinweise stehen in
[CLAUDE.md](CLAUDE.md), zum Beispiel `node Programm/Quellcode/app/test/formen.js`.

## Aufbau des Projekts

```
Apple/                      iPad: Lernheft.ipa und alle Anleitungen
Programm/Quellcode/
  webseite/                 Oberfläche (HTML/CSS/JS), dieselbe auf allen Geräten
  app/                      Windows-App (Electron), Ablage auf der Festplatte, Tests
  ipad/                     iPad-App (Capacitor) und Web-App, Abgleich mit Dropbox/OneDrive
  FORMAT.md                 Beschreibung des Dateiformats
docs/Versionen/             Notizen zu jeder Version
.github/workflows/          baut Windows-App, iPad-App und Web-App
CLAUDE.md                   Technik im Detail, Tests
```

Nicht im Repository: `Bibliothek/` und `Daten/` (deine Dokumente), `Programm/App/` und `Lernheft.exe` (gebaute Windows-App).

## Neue Version veröffentlichen

1. Version in `Programm/Quellcode/app/package.json` und `Programm/Quellcode/ipad/package.json` erhöhen.
2. Notizen in `docs/Versionen/<Version>.md` schreiben.
3. Nach `main` bringen. Den Rest macht GitHub: Windows-Zip und IPA bauen, Release `v<Version>` anlegen, `Apple/Lernheft.ipa`
   erneuern (`release.yml`) und die Web-App veröffentlichen (`pages.yml`).

Danach lokal `git pull`, weil GitHub die neue IPA auf `main` ablegt.

## Datenschutz

Alle Daten bleiben auf deinem Gerät bzw. in deinem eigenen Cloud-Ordner. `Bibliothek/` und `Daten/` sind per `.gitignore`
ausgeschlossen und gehören nie ins Repository.

## Lizenz

MIT, siehe [LICENSE](LICENSE).
