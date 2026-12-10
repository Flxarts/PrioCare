# PrioCare – Die intelligente Patientenklingel

> Die richtige Hilfe, zur richtigen Zeit, durch die richtige Person.

Interaktiver Demonstrationsprototyp (Schulprojekt). **Nicht für den klinischen Einsatz freigegeben.** Alle Daten sind fiktiv.

## Veröffentlichen mit GitHub Pages
1. `index.html` in das Repository hochladen (liegt bereits im Hauptverzeichnis).
2. Auf GitHub: **Settings → Pages → Source: „Deploy from a branch“**, Branch wählen, Ordner `/ (root)`, speichern.
3. Nach ca. 1 Minute ist die App unter `https://<benutzername>.github.io/<repository>/` erreichbar.

Die App ist eine einzelne HTML-Datei ohne Build-Schritt und lässt sich auch lokal per Doppelklick öffnen.

## Demonstration
- **Gleiches Gerät:** Patientenansicht und Pflegeansicht in zwei Tabs/Fenstern öffnen – Änderungen synchronisieren sich automatisch (lokaler Modus).
- **Mehrere Geräte (experimentell):** Profil → „Neuen Raum erstellen“ und den Raum-Code auf den anderen Geräten eingeben. Die Übertragung läuft über den öffentlichen Dienst ntfy.sh – nur fiktive Daten verwenden.
- Direktlinks: `#/patient`, `#/fachkraft`, `#/hilfskraft`
- Zurücksetzen: Profil → „Demonstrationsdaten zurücksetzen“
