# Lernheft auf dem iPad installieren

Die iPad-App liegt fertig gebaut in diesem Ordner. Du installierst sie am **Windows-PC** mit dem Programm **Sideloadly**.
Einen Mac oder ein bezahltes Entwicklerkonto brauchst du nicht.

### [⬇ Lernheft.ipa herunterladen](https://github.com/Certain05012/Lernheft/raw/main/Apple/Lernheft.ipa)

| | |
|---|---|
| **Geräte** | iPad mit iPadOS 15 oder neuer (nicht fürs iPhone) |
| **Dauer** | beim ersten Mal etwa 20 Minuten, danach 2 Minuten |
| **Gültigkeit** | 7 Tage mit kostenloser Apple-ID, danach [erneuern](#4-alle-7-tage-erneuern) (geht auch automatisch) |

---

## 1. PC vorbereiten (einmalig)

1. Hast du **iTunes** oder **iCloud** aus dem **Microsoft Store**? Dann zuerst deinstallieren. Mit diesen Versionen findet
   Sideloadly das iPad nicht.
2. Diese drei Programme installieren:
   - **iTunes** direkt von Apple: [64-Bit](https://www.apple.com/itunes/download/win64) (normal) oder [32-Bit](https://www.apple.com/itunes/download/win32)
   - **iCloud** direkt von Apple: auf <https://sideloadly.io> unter *Download* der Link **Web iCloud**
   - **Sideloadly** von <https://sideloadly.io>. Es gibt nachgemachte Seiten mit ähnlichem Namen, nimm nur diese.
3. PC neu starten.

> **Apple-ID:** Sideloadly meldet sich damit bei Apple an, um die App für dein iPad zu signieren. Laut Hersteller gehen Apple-ID und
> Passwort nur an Apple. Es bleibt aber ein fremdes Programm.
> Nimm deshalb am besten eine **zweite, kostenlose Apple-ID** nur dafür (<https://account.apple.com>), nicht die mit deinen
> Fotos und Käufen. Auf dem iPad bleibt deine normale Apple-ID angemeldet.

## 2. App installieren

1. [**Lernheft.ipa**](https://github.com/Certain05012/Lernheft/raw/main/Apple/Lernheft.ipa) am PC herunterladen.
2. iPad mit dem **Kabel** anschliessen, entsperren und **Diesem Computer vertrauen** tippen.
3. **iTunes** öffnen, einmal warten, bis das iPad dort erscheint.
4. **Sideloadly** starten:
   - oben dein iPad wählen,
   - `Lernheft.ipa` in das Fenster ziehen,
   - deine Apple-ID eintragen,
   - die Option zum **automatischen Erneuern** (*automatic app refresh*) einschalten,
   - **Start** klicken, dann Passwort und den Code der Zwei-Faktor-Anmeldung eingeben.
5. Warten, bis Sideloadly fertig meldet. Auf dem iPad erscheint das Symbol **Lernheft**. Fehlt es, das iPad einmal neu starten.

Die übrigen Einstellungen lässt du, wie sie sind, vor allem die *Bundle ID*: Nur mit derselben Kennung bleiben deine Notizen beim Erneuern erhalten.

## 3. Auf dem iPad freischalten (einmalig)

1. **Vertrauen:** Einstellungen › Allgemein › **VPN und Geräteverwaltung** › deine Apple-ID › **Vertrauen**. Dafür braucht das iPad
   Internet.
2. **Entwicklermodus** (ab iPadOS 16): Einstellungen › Datenschutz & Sicherheit › ganz unten **Entwicklermodus** einschalten. Das iPad
   startet neu, danach nochmal bestätigen. Der Schalter erscheint erst, nachdem die App installiert wurde.
3. **Lernheft** öffnen und die Cloud wählen: [Lernheft einrichten](Einrichten.md) (mit Bildern). „Ohne Cloud nutzen“ geht auch.

## 4. Alle 7 Tage erneuern

Mit einer kostenlosen Apple-ID gilt die Signatur 7 Tage. Danach öffnet sich die App nicht mehr, bis du sie erneuerst.

- **Automatisch:** War die Option in Schritt 2 eingeschaltet, erneuert ein Hintergrundprogramm (*Sideloadly Daemon*) die App kurz vor Ablauf.
  Dafür muss der PC laufen und das iPad per Kabel oder über WLAN erreichbar sein.
- **WLAN einrichten (einmalig):** iPad mit Kabel anschliessen, in iTunes auf das iPad klicken › *Übersicht* › *Optionen* › **Mit diesem iPad über
  WLAN synchronisieren** › *Synchronisieren*. Danach reicht es, wenn PC und iPad im selben WLAN sind und der Bildschirm des iPads an ist.
- **Von Hand:** Schritt 2 wiederholen, mit derselben IPA und **derselben Apple-ID**.

Deine Notizen bleiben beim Erneuern erhalten. **Lösche die App nicht**, auch wenn sie abgelaufen ist: Dann sind Notizen weg, die noch nicht in der
Cloud oder in einer Sicherung sind.

## 5. Neue Version installieren

Bei jeder neuen Lernheft-Version baut GitHub die Datei `Lernheft.ipa` in diesem Ordner neu. Herunterladen und wie in Schritt 2 mit derselben
Apple-ID **über die alte App** installieren (automatisches Erneuern wieder einschalten), ohne sie vorher zu löschen. Welche Version läuft, steht in der App unter ⋯ › Dropbox, OneDrive bzw. Speicher.

---

## Gesten mit dem Apple Pencil

| Geste | Was passiert | Welcher Pencil |
|---|---|---|
| **Doppelt tippen** (flache Seite unten am Stift) | Radierer ein, nochmal: zurück zum vorigen Werkzeug | Pencil 2, Pencil Pro |
| **Zusammendrücken** | Palette mit Werkzeugen, Farben und Grössen beim Stift | Pencil Pro |
| Zwei Finger tippen | Rückgängig | |
| Drei Finger tippen | Wiederholen | |
| Zwei Finger halten | Menü der Seite | |

Was sie tun, stellst du im Lernheft unter **Einstellungen › Gesten** um. Der Pencil 1 und der Pencil mit USB-C kennen kein Doppeltippen.

**Geste prüfen:** Einstellungen › Gesten öffnen und am Pencil doppelt tippen. Unter „Apple Pencil“ steht dann „Erkannt … doppelt getippt ✓“.
Steht dort nichts, prüfe auf dem iPad **Einstellungen › Apple Pencil**: Doppeltippen darf nicht ausgeschaltet sein.

---

## Wenn etwas nicht klappt

| Was du siehst | Was hilft |
|---|---|
| Sideloadly zeigt kein iPad | iPad entsperren, „Vertrauen“ tippen, anderes Kabel. iTunes und iCloud müssen direkt von Apple sein, nicht aus dem Microsoft Store. |
| „Nicht vertrauenswürdiger Entwickler“ | Schritt 3.1 |
| „Entwicklermodus erforderlich“ | Schritt 3.2 |
| „App nicht mehr verfügbar“ oder sie schliesst sich sofort | Die 7 Tage sind um: [erneuern](#4-alle-7-tage-erneuern) |
| „maximum App ID limit has been reached“ | Apple erlaubt kostenlos 10 neue App-Kennungen in 7 Tagen. Ein paar Tage warten. |
| WLAN: iPad erscheint nicht | iPad-Bildschirm einschalten und iTunes öffnen. Hilft das nicht, Kabel nehmen. |
| „maximum number of installed apps“ | Eine kostenlose Apple-ID erlaubt nur 3 so installierte Apps gleichzeitig. Eine andere entfernen (nicht das Lernheft). |
| Dropbox: „Invalid redirect_uri“ | [Kennung für die Cloud](Cloud-Kennung.md): `ch.lernheft.app://auth` eintragen |

## Alles in diesem Ordner

| Datei | Wofür |
|---|---|
| **Lernheft.ipa** | die iPad-App, von GitHub gebaut |
| [Einrichten.md](Einrichten.md) | erster Start, Abgleich mit dem PC, Sicherung in iCloud, mit Bildern |
| [Cloud-Kennung.md](Cloud-Kennung.md) | Kennung für Dropbox oder OneDrive holen (einmalig) |
| [Web-App.md](Web-App.md) | die Alternative ohne Installation: Lernheft in Safari. Läuft nicht ab, aber ohne Gesten am Pencil |
| [Mac-mit-Xcode.md](Mac-mit-Xcode.md) | selbst bauen, nur für Entwickler |

**Schon die Web-App benutzt?** App und Web-App haben getrennte Speicher. Mit Dropbox oder OneDrive kommen deine Notizen von selbst in die App. Ohne
Cloud: in der Web-App *Sicherung › Als Datei sichern*, in der App *Sicherung importieren*.

Angaben zu Sideloadly nach der [offiziellen Seite](https://sideloadly.io) und ihren [Fragen und Antworten](https://sideloadly.io/faq.html), Stand Dezember 2026.
