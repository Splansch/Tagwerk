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
