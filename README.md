# PrioCare – Die intelligente Patientenklingel

> Die richtige Hilfe, zur richtigen Zeit, durch die richtige Person.

Interaktiver Demonstrationsprototyp (Schulprojekt). **Nicht für den klinischen Einsatz freigegeben.** Alle Daten sind fiktiv.

## Passwortschutz
`index.html` ist eine Passwortmaske. Die eigentliche App ist darin mit **AES-256-GCM** verschlüsselt (Schlüssel per PBKDF2-SHA-256, 600 000 Runden).
Erst nach Eingabe des richtigen Passworts wird sie im Browser entschlüsselt. Ohne Passwort ist der Inhalt auch im Quelltext nicht lesbar.

- „Auf diesem Gerät angemeldet bleiben“ merkt sich den Zugang. Abmelden: Startseite, Profil oder Patienten-Einstellungen → **Abmelden**.
- **Passwort ändern / neue Version verschlüsseln:** `tools/verschluesseln.html` öffnen (z. B. `https://<name>.github.io/<repo>/tools/verschluesseln.html`). Das läuft komplett lokal im Browser.
- Alternativ per Kommandozeile: `PRIOCARE_PASSWORD='…' node tools/encrypt.mjs src/priocare-app.html index.html`
- Die lesbare App-Datei (`src/priocare-app.html`) **nie** ins Repository hochladen. Der Ordner `src/` ist per `.gitignore` ausgeschlossen.

## Veröffentlichen mit GitHub Pages
1. Auf GitHub: **Settings → Pages → Source: „Deploy from a branch“**, Branch wählen, Ordner `/ (root)`, speichern.
2. Nach ca. 1 Minute ist die App unter `https://<benutzername>.github.io/<repository>/` erreichbar.

## Demonstration
- Patienten- und Pflegeansicht in zwei Tabs oder Fenstern nebeneinander öffnen. Änderungen synchronisieren sich automatisch.
- Alle Daten bleiben im Browser des jeweiligen Geräts, es werden keine Daten an einen Server gesendet.
- Direktlinks (nach der Anmeldung): `#/patient`, `#/fachkraft`, `#/hilfskraft`
