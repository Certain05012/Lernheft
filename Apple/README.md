# Lernheft auf dem iPad installieren

Die iPad-App liegt fertig gebaut in diesem Ordner. Du installierst sie am **Windows-PC** mit dem Programm **Sideloadly**.
Einen Mac oder ein bezahltes Entwicklerkonto brauchst du nicht.

### [⬇ Lernheft.ipa herunterladen](https://github.com/Certain05012/Lernheft/raw/main/Apple/Lernheft.ipa)

| | |
|---|---|
| **Geräte** | iPad mit iPadOS 15 oder neuer (nicht fürs iPhone) |
| **Dauer** | beim ersten Mal etwa 20 Minuten, danach 2 Minuten |
| **Gültigkeit** | 7 Tage mit kostenloser Apple-ID, danach [erneuern](#4-alle-7-tage-erneuern) (geht automatisch) |

---

## 1. PC vorbereiten (einmalig)

1. **Sideloadly** von der offiziellen Seite <https://sideloadly.io> herunterladen und installieren.
   Achtung: Es gibt nachgemachte Seiten mit ähnlichem Namen. Nimm nur `sideloadly.io`.
2. **iTunes** und **iCloud** in der Version **direkt von Apple** installieren, nicht aus dem Microsoft Store. Mit den
   Store-Versionen findet Sideloadly das iPad nicht. Die Links stehen auf `sideloadly.io`. Hast du schon die Store-Versionen, zuerst
   deinstallieren.
3. PC neu starten.

> **Apple-ID:** Sideloadly meldet sich damit bei Apple an, um die App für dein iPad zu signieren. Es ist ein fremdes Programm.
> Nimm deshalb am besten eine **zweite, kostenlose Apple-ID** nur dafür (<https://account.apple.com>), nicht die mit deinen
> Fotos und Käufen. Auf dem iPad bleibt deine normale Apple-ID angemeldet.

## 2. App installieren

1. [**Lernheft.ipa**](https://github.com/Certain05012/Lernheft/raw/main/Apple/Lernheft.ipa) am PC herunterladen.
2. iPad mit dem **Kabel** anschliessen, entsperren und **Diesem Computer vertrauen** tippen.
3. **Sideloadly** starten:
   - Bei **iDevice** dein iPad wählen.
   - `Lernheft.ipa` auf das grosse IPA-Symbol links ziehen.
   - Bei **Apple account** die Apple-ID eintragen.
   - **Start** klicken, Passwort und den Code der Zwei-Faktor-Anmeldung eingeben.
4. Warten, bis unten **Done** steht.

An den übrigen Einstellungen musst du nichts ändern.

## 3. Auf dem iPad freischalten (einmalig)

1. **Vertrauen:** Einstellungen › Allgemein › **VPN und Geräteverwaltung** › deine Apple-ID › **Vertrauen**. Dafür braucht das iPad
   Internet.
2. **Entwicklermodus** (ab iPadOS 16): Einstellungen › Datenschutz & Sicherheit › ganz unten **Entwicklermodus** einschalten. Das iPad
   startet neu, danach nochmal bestätigen. Der Schalter erscheint erst, nachdem die App installiert wurde.
3. **Lernheft** öffnen und die Cloud wählen: [Lernheft einrichten](Einrichten.md) (mit Bildern). „Ohne Cloud nutzen“ geht auch.

## 4. Alle 7 Tage erneuern

Mit einer kostenlosen Apple-ID gilt die Signatur 7 Tage. Danach öffnet sich die App nicht mehr, bis du sie erneuerst.

- **Automatisch:** Sideloadly erneuert im Hintergrund, wenn der PC an ist und das iPad per Kabel oder im selben WLAN erreichbar ist.
  Fürs WLAN in iTunes beim iPad einmal **Mit diesem iPad über WLAN synchronisieren** einschalten.
- **Von Hand:** Schritt 2 wiederholen, mit derselben IPA und **derselben Apple-ID**.

Deine Notizen bleiben beim Erneuern erhalten. **Lösche die App nicht**, auch wenn sie abgelaufen ist: Dann sind Notizen weg, die noch nicht in der
Cloud oder in einer Sicherung sind.

## 5. Neue Version installieren

Bei jeder neuen Lernheft-Version baut GitHub die Datei `Lernheft.ipa` in diesem Ordner neu. Herunterladen und wie in Schritt 2 mit derselben
Apple-ID **über die alte App** installieren, ohne sie vorher zu löschen. Welche Version läuft, steht in der App unter ⋯ › Dropbox, OneDrive bzw. Speicher.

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
| Fehler wegen zu vieler Apps | Eine kostenlose Apple-ID erlaubt nur 3 so installierte Apps gleichzeitig. Eine andere entfernen (nicht das Lernheft). |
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
