# TODO – Fokus Pomodoro-Timer

Abgearbeitet vom Agenten-Team in `.claude/agents/` (Planer → Entwickler → Pruefer → Doku).
Bei durchgefallener Pruefung geht es zurueck an den Entwickler. Kein Rundenlimit:
nach 3 erfolglosen Runden wird der Loesungsweg gewechselt. "Blockiert" nur, wenn
etwas ohne Namir nicht geht (Konto, Zertifikat, Geld, persoenliche Angaben).
Ein Commit pro erledigter Aufgabe auf dem Arbeits-Branch, Push erst nach OK.

## Pflicht vor dem Release
- [x] 1. Konto in der App loeschen (App-Store-Pflicht): Button in den Kontoeinstellungen, Bestaetigungsdialog, Loeschen von Konto und Cloud-Daten ueber Supabase (RPC/Edge Function als SQL in `supabase/`), lokale Daten optional behalten
- [x] 2. Datenschutzerklaerung und Impressum (DSGVO / Schweizer DSG): eigene Seite, in allen 5 Sprachen verlinkt, persoenliche Angaben als `[BITTE AUSFUELLEN]`
- [ ] 3. Windows-Auto-Update mit electron-updater ueber GitHub Releases (Konfiguration und Code; Veroeffentlichen eines Releases nur nach OK)
- [ ] 4. Barrierefreiheit pruefen und verbessern: Labels, Tastaturbedienung, Fokus-Rahmen, Kontrast, Screenreader-Ansagen

## Funktionen
- [ ] 5. Dark Mode, der dem System folgt (`prefers-color-scheme`), fuer beide Designs, mit Umschalter Hell / Dunkel / System
- [ ] 6. Schalter "Naechste Phase automatisch starten"
- [ ] 7. Hintergrundgeraeusche (z. B. Regen, Rauschen, Cafe) mit Lautstaerke, nur freie bzw. selbst erzeugte Klaenge
- [ ] 8. Wochenziel und Erfolge (Abzeichen)
- [ ] 9. Onboarding-Screens beim ersten Start
- [ ] 10. CSV-Import (Gegenstueck zum bestehenden CSV-Export)
