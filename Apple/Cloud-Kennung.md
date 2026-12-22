# Kennung für Dropbox oder OneDrive holen

Damit sich das Lernheft auf dem iPad mit deinem Konto anmelden darf, braucht es eine kostenlose Kennung. Das machst du **einmal**,
und nur für die Cloud, die du nutzt: [1b Dropbox](#schritt-1b-app-bei-dropbox-eintragen-nur-für-dropbox-einmalig-etwa-5-minuten-am-pc) (einfacher) oder [1a OneDrive](#schritt-1a-app-bei-microsoft-eintragen-nur-für-onedrive-einmalig-etwa-5-minuten-am-pc).

**Nutzt du schon die Web-App mit Dropbox?** Dann nimm denselben App key und trage bei deiner Dropbox-App unter
*Settings › Redirect URIs* nur zusätzlich `ch.lernheft.app://auth` ein. So arbeiten App, Web-App und PC mit demselben Ordner.

---

## Schritt 1a: App bei Microsoft eintragen (nur für OneDrive; einmalig, etwa 5 Minuten, am PC)

Damit sich die App mit deinem Microsoft-Konto anmelden darf, braucht sie eine Kennung von Microsoft. Kostenlos.

1. Öffne <https://entra.microsoft.com> und melde dich mit **deinem Microsoft-Konto** an (dasselbe wie für OneDrive).
   Falls Microsoft fragt, ob ein Verzeichnis angelegt werden soll: ja (kostenlos).
2. Links: **Anwendungen › App-Registrierungen** (englisch: *Applications › App registrations*) › **Neue Registrierung**.
3. Ausfüllen:
   - Name: `Lernheft`
   - Unterstützte Kontotypen: **Nur persönliche Microsoft-Konten** (*Personal Microsoft accounts only*)
   - Umleitungs-URI: leer lassen
   - **Registrieren**
4. Auf der Übersichtsseite steht die **Anwendungs-ID (Client-ID)**, z. B. `1a2b3c4d-…`. Kopieren und beim ersten Start
   auf dem iPad unter **Erweitert** eintragen. Sie ist kein Geheimnis.
5. Links **Authentifizierung** › **Plattform hinzufügen** › **Mobilgerät- und Desktopanwendungen**
   (*Mobile and desktop applications*) › bei „Benutzerdefinierte Umleitungs-URIs“ eintragen:
   ```
   ch.lernheft.app://auth
   ```
   › **Konfigurieren**.
6. Nur wenn du die App auch am PC im Browser ausprobieren willst: nochmal **Plattform hinzufügen** › **Single-Page-Anwendung** ›
   `http://localhost:47830/` › **Konfigurieren**.
7. Links **API-Berechtigungen** › **Berechtigung hinzufügen** › **Microsoft Graph** › **Delegierte Berechtigungen** ›
   `Files.ReadWrite` und `offline_access` anhaken › **Berechtigungen hinzufügen**. (Eine Zustimmung durch einen
   Administrator ist bei persönlichen Konten nicht nötig; du bestätigst beim ersten Anmelden selbst.)

Die App darf damit nur auf deine Dateien in OneDrive zugreifen, und nur, nachdem du dich auf dem iPad angemeldet hast.

---

## Schritt 1b: App bei Dropbox eintragen (nur für Dropbox; einmalig, etwa 5 Minuten, am PC)

Damit sich die App mit deinem Dropbox-Konto anmelden darf, braucht sie einen App-Schlüssel von Dropbox. Kostenlos.

1. Öffne <https://www.dropbox.com/developers/apps> und melde dich mit **deinem Dropbox-Konto** an.
2. **Create app**:
   - *Choose an API*: **Scoped access**
   - *Choose the type of access*: **App folder** (die App sieht nur ihren eigenen Ordner `Dropbox\Apps\<Name der App>`, sonst nichts in deiner Dropbox; am PC liegt der Speicherort dann in `Dropbox\Apps\<Name der App>\Lernheft`, Reihenfolge siehe [docs/iPad-Web-App.md](Web-App.md#2-reihenfolge-damit-nichts-durcheinanderkommt))
   - *Name your app*: z. B. `Lernheft-deinname` (der Name muss bei Dropbox einmalig sein)
   - **Create app**
3. Reiter **Permissions**: `files.metadata.read`, `files.content.read` und `files.content.write` anhaken › unten
   **Submit**. (Mehr braucht die App nicht. `account_info.read` ist schon an, damit zeigt sie deinen Namen.)
4. Reiter **Settings**:
   - **App key** kopieren und beim ersten Start auf dem iPad unter **Erweitert** eintragen. Er ist kein
     Geheimnis. Das **App secret** brauchst du nicht, gib es nicht weiter.
   - Bei **OAuth 2 › Redirect URIs** eintragen und **Add**:
     ```
     ch.lernheft.app://auth
     ```
     Nur wenn du die App auch am PC im Browser ausprobieren willst, zusätzlich `http://localhost:47830/`.
   - **Allow public clients (Implicit Grant & PKCE)**: muss auf **Allow** stehen (Standard).
5. Fertig. Die App bleibt im Status *Development*. Das reicht für dich (bis 50 Konten), eine Freigabe durch Dropbox ist
   nicht nötig.

Die App darf damit nur auf deine Dateien in Dropbox zugreifen, und nur, nachdem du dich auf dem iPad angemeldet hast.
Die Anmeldung läuft ohne Geheimnis (PKCE). Dropbox lässt eine Adresse wie `ch.lernheft.app://auth` nur mit diesem
Verfahren zu. Meldet Dropbox trotzdem „Invalid redirect_uri“, prüfe, ob sie unter Redirect URIs genau so eingetragen ist.

---

Für Entwickler: beide Kennungen lassen sich auch fest in `Programm/Quellcode/ipad/web/konfig.js` eintragen (`dropboxAppKey`, `clientId`).
