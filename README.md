# Tagwerk

Persönliches Dashboard für Handy und iPad: Finanzen, Kalender, Aufgaben, Gewohnheiten und Notizen an einem Ort.

## Konten mit Einmal-Codes

Wie bei Tintenheft und LernPilot: Jede Person meldet sich mit Name und Code an, jeder Code gilt nur auf einem Gerät.
Die Codes liegen im Supabase-Projekt von Tintenheft (eigene Tabellen mit `tw_` am Anfang).

**Einmalig einrichten:** In Supabase „SQL Editor“ → „New query“ öffnen, den Inhalt von
[`supabase/tagwerk.sql`](supabase/tagwerk.sql) einfügen und „Run“ drücken. Der Admin-Code von Tintenheft und LernPilot
gilt automatisch (er wird aus der LernPilot-Tabelle übernommen), du musst ihn nicht eintragen.

Danach in Tagwerk mit deinem Namen und dem Admin-Code anmelden. Unter Einstellungen → „Codes verwalten“ erstellst
du Codes für andere, siehst ihre Aktivität und Vorschläge und kannst einen Code für ein neues Gerät freigeben.

## Daten

Alles wird auf dem Gerät gespeichert und zusätzlich verschlüsselt in der Cloud gesichert (Schlüssel aus Code und Name,
nur auf dem Gerät bekannt). Niemand sonst kann die Inhalte lesen. Der Betreiber sieht nur Zahlen (wann zuletzt benutzt,
Version, Anzahl der Einträge).

## Auf Handy und iPad als App

Seite in Safari öffnen → Teilen → „Zum Home-Bildschirm“. Tagwerk startet dann mit eigenem Icon im Vollbild
und funktioniert auch ohne Internet.

## Google Kalender

**Exportieren** geht sofort ohne Einrichtung: Im Kalender auf „Google Kalender“ tippen und alle Termine als Datei
speichern, oder einen Termin öffnen und „Zu Google“ tippen (Google öffnet ein fertig ausgefülltes Formular).

**Verbinden** (Google-Termine in Tagwerk sehen und Termine direkt eintragen) braucht einmal eine Google-Client-ID:

1. [console.cloud.google.com](https://console.cloud.google.com) öffnen und ein neues Projekt „Tagwerk“ anlegen.
2. „APIs & Dienste“ → „Bibliothek“ → **Google Calendar API** suchen und aktivieren.
3. „OAuth-Zustimmungsbildschirm“: Typ **Extern**, App-Name „Tagwerk“, deine E-Mail eintragen.
   Unter „Bereiche“ `.../auth/calendar.events` hinzufügen. Solange die App im Status „Test“ ist,
   können sich nur eingetragene **Testnutzer** (bis 100) verbinden, also dich und deine Kunden dort eintragen.
4. „Anmeldedaten“ → „Anmeldedaten erstellen“ → **OAuth-Client-ID** → Typ „Webanwendung“.
   Bei „Autorisierte JavaScript-Quellen“ `https://splansch.github.io` eintragen und speichern.
5. Die angezeigte Client-ID (endet auf `.apps.googleusercontent.com`) in `index.html` bei
   `const GOOGLE_CLIENT_ID = ''` eintragen. Sie ist nicht geheim.

Google-Termine werden nur auf dem Gerät angezeigt und nicht in Tagwerk gespeichert oder hochgeladen.
Für sehr viele Kunden muss die App bei Google überprüft werden, sonst zeigt Google den Hinweis „App nicht überprüft“.

## Weniger eintragen

- **Kontoauszug importieren:** Finanzen → „Kontoauszug“. CSV aus dem Online-Banking (Sparkasse, Volksbank, ING, DKB,
  Commerzbank, N26, comdirect, PayPal …). Kategorien werden automatisch erkannt, doppelte Buchungen übersprungen.
  Ändert man eine Kategorie, merkt sich Tagwerk das für diesen Händler.
- **Schnelleingabe:** Auf + tippen und z. B. „Bäcker 4,50“, „Zahnarzt morgen 15 Uhr“ oder „Milch kaufen“ schreiben.
- **Apple Kurzbefehle / Apple Pay:** Einstellungen → Anbindungen. Links wie
  `https://splansch.github.io/Tagwerk/?neu=ausgabe&betrag=4,50&text=Bäcker` tragen direkt ein
  (`neu` = ausgabe, einnahme, termin, aufgabe, notiz; optional `kat`, `datum`, `zeit`, `bis`, `ort`, `liste`).
- **Abos und Verträge** werden aus den Buchungen erkannt, **Sparziele** mit Einzahlungen.
