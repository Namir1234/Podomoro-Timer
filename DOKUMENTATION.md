# Projektdokumentation – Fokus Pomodoro-Timer

Stand: 25. Dezember 2026 · Repository: https://github.com/Namir1234/Podomoro-Timer · Branch `main`

Diese Dokumentation fasst das ganze Projekt zusammen: was die App kann, wie sie
aufgebaut ist und wie sie sich vom ersten Commit bis heute entwickelt hat.
Die Chronik weiter unten ist aus der Git-Historie erstellt (174 Commits,
6. Oktober bis 25. Dezember 2026) und wird bei jedem Commit und Push nachgeführt.

---

## 1. Überblick

**Fokus** ist ein Pomodoro-Timer mit Statistik und To-dos. Derselbe Web-Code läuft auf drei Arten.
Online unter **https://namir1234.github.io/Podomoro-Timer/** (GitHub Pages, Branch `main`):

| Plattform | Technik | Start |
| --- | --- | --- |
| Web / PWA | HTML, CSS, JavaScript, Service Worker | `pages/index.html` öffnen |
| Windows | Electron (eigenes `app://`-Protokoll) | `npm start`, Installer mit `npm run dist:win`, Release mit `npm run release:win` |
| iOS | Capacitor + Xcode | `npm run ios:sync`, dann `npm run ios:open` (Mac nötig) |

Daten liegen lokal im `localStorage` (Keys `pomo_*`). Optional meldet man sich
an und gleicht sie über **Supabase** zwischen Geräten ab.

### Funktionen (aktueller Stand)

- Pomodoro-Timer mit Fokus-, Kurz- und Langpause, Vorlagen, Plus/Minus-Steppern,
  tippbaren Zeiten, optionalem Sekunden-Modus (dann auch Phasen unter einer
  Minute) und Ton-Schalter
- Popup „Zeit ist um!“ am Ende einer Pomodoro-Phase oder eines Timers; ist die
  App nicht im Vordergrund (minimiert, anderes Programm), zusätzlich als
  System-Mitteilung – abschaltbar unter „Mitteilung im Hintergrund“. Die
  Windows-App holt ihr Fenster dann selbst nach vorne, im Browser blinkt der
  Tab-Titel, auf dem Handy vibriert es. Schliesst man die Windows-App, während
  ein Timer läuft, bleibt sie im Infobereich der Taskleiste und meldet den Ablauf
- Überzeit: Nach Ablauf zählt der Pomodoro-Timer mit „+“ weiter (max. 60 min),
  bis man die nächste Phase startet – „Mehr gearbeitet“ bzw. „Pause überzogen“
- Oberfläche färbt sich gegen Ende der Phase rot
- Übersicht „Heute“: Fortschritt mit Tagesziel, Statistik
- Statistik „Pausen & Überzeit“: Pausenminuten (heute/Woche), überzogene Pause
  und mehr gearbeitete Zeit (Woche) sowie Gesamtwerte
- Nur-Timer-Ansicht (Timer gross, alles andere ausgeblendet) – für den
  Pomodoro und für jeden eigenen Timer und jede Stoppuhr (Knopf ⤢ oben rechts
  in der Uhr, oder „Nur Timer“ auf dem Reiter Timer/Stoppuhr)
- Analoge Anzeige („Analog“ oben, Taste A): Zifferblatt statt Ziffern für
  Pomodoro, Timer und Stoppuhr; bei Countdowns zeigt ein Keil die
  Restminuten, bei der Stoppuhr Minuten- und Sekundenzeiger; die Zeit steht
  klein darunter. Pro Gerät gespeichert. Seit Phase 40 ist das Zifferblatt der Standard
- Einstellungen als eigene Seite (Seitenmenü unten, oder „Zeiten ändern“ unter der Uhr):
  Zeiten, Ablauf, Mitteilungen, Darstellung (Sprache, Design, Hell/Dunkel), Weiteres
- Umschalter oben auf der Timer-Seite: **Pomodoro**, **Timer**, **Stoppuhr** –
  beliebig viele eigene Timer und Stoppuhren (mit Runden), laufen auch nach
  dem Neuladen weiter
- Felder auf allen Seiten (Timer, To-do, Statistik)
  frei verschieben und in der Grösse ändern, Inhalt skaliert mit; Timer- und
  Statistik-Seite passen immer auf einen Bildschirm, die untersten Felder
  reichen bis zum unteren Rand; beim Anordnen zeigt eine gestrichelte Linie,
  wo der Bildschirm endet (untere Feldkanten rasten dort ein); die Leiste
  „Layout bearbeiten“ lässt sich verschieben. Esc bricht ein laufendes Ziehen ab. Auf
  schmalen Bildschirmen (bis 720 px) stehen die Felder fest untereinander
- To-dos (mit optionaler Deadline); ▶ startet den Timer mit dem To-do als
  Fach, daneben steht die schon investierte Fokuszeit
- Statistik-Verlauf wählbar: 7 Tage (Minuten), 12 Wochen oder 12 Monate
  (Stunden); Export aller Sessions und Pausen als CSV (Excel-tauglich) und
  Import einer solchen CSV (Backup wiederherstellen): Vorschau mit neu / doppelt /
  ungültig vor dem Speichern, Duplikate werden übersprungen, danach Cloud-Sync
- Tastenkürzel auf der Pomodoro-Seite: Leertaste Start/Pause, R Reset,
  N Skip, F Nur Timer, A Analog (F und A auch bei Timer/Stoppuhr; in der
  maximierten Uhr Leertaste Start/Pause und R Reset)
- Startseite mit Screenshots (erzeugt mit `npm run screenshots`) und Link
  zum Quellcode
- Seitenmenü klappt beim Darüberfahren auf, Menüpunkte ein-/ausblenden und sortieren
- Mobile Ansicht mit Hamburger-Menü
- Sprache: Deutsch, Englisch, Französisch, Italienisch, Ungarisch
- Design wählbar: **Original** (Olivgrün) oder **Coral** – das App-Icon wechselt
  mit (Browser-Tab, Windows-Fenster/Taskleiste, iOS-Homescreen). Beide Designs
  haben dieselben Abstände und Schriftgrössen: Beim Wechseln bleiben alle Felder
  gleich gross und an derselben Stelle
- Login und Cloud-Sync über Supabase – inklusive Feldgrössen und Design
  (nur die Menü-Einstellung bleibt pro Gerät); Bestätigungsmail lässt sich
  erneut senden; E-Mail-Adresse und Passwort lassen sich im Konto ändern
- Konto löschen im Konto-Dialog: Passwort nochmals eingeben, Bestätigungsdialog,
  wahlweise „lokale Daten behalten“; löscht Konto und alle Cloud-Daten
  (Supabase-RPC `delete_account`, SQL in `supabase/delete_account.sql`)
- Datenschutzerklärung (DSGVO und Schweizer DSG) und Impressum als eigene Seite
  `pages/datenschutz.html` in allen 5 Sprachen (Deutsch massgeblich), verlinkt im
  Footer der Startseite, in der Seitenleiste und im Konto-Dialog; öffentlich unter
  https://namir1234.github.io/Podomoro-Timer/pages/datenschutz.html
- Automatische Updates der installierten Windows-App (electron-updater über
  GitHub Releases): sucht 10 s nach dem Start und alle 6 h, lädt im Hintergrund
  und fragt dann „Update bereit – Neu starten / Später“ (einmal pro Version);
  läuft ein Timer, wird erst beim Beenden installiert. Die portable `.exe`
  wird nicht aktualisiert; die Store-Version (`npm run dist:store`) aktualisiert der
  Microsoft Store
- Barrierefreiheit: Tastaturbedienung mit sichtbarem Fokusrahmen (auch Original-Design
  und Startseite), Sprunglink „Zum Inhalt“ auf allen Seiten, Uhr-Reiter mit Pfeiltasten,
  Dialoge mit Fokusfalle und Fokus-Rückgabe, Screenreader-Ansagen bei Start/Pause und
  Phasenwechsel, beschriftete Knöpfe und Gruppen, Tagesziel als Fortschrittsbalken,
  besserer Kontrast im Original-Design, weniger Bewegung bei „Bewegung reduzieren“
- Darstellung **Hell / Dunkel / System** für beide Designs (Coral und Original) auf
  Timer-, Start- und Datenschutzseite; „System“ folgt der Einstellung des Geräts
  (`prefers-color-scheme`) auch während die App offen ist. Umschalter in der
  Seitenleiste und auf Start-/Datenschutzseite; pro Gerät gespeichert (`pomo_theme`,
  nicht im Cloud-Sync), ohne Aufblitzen beim Laden; die Windows-App zieht mit
- Nächste Phase automatisch starten: zwei Schalter „Pausen automatisch starten“ und
  „Fokus automatisch starten“ (Standard aus, im Cloud-Sync). Ist ein Schalter an, folgt
  die nächste Phase ohne Popup und ohne Überzeit; im Hintergrund kommt eine
  Mitteilung „Weiter geht’s automatisch.“
- Hintergrundgeräusche während der Fokuszeit: Regen, Café, weisses Rauschen oder
  Ticken, mit Lautstärkeregler und 4 s Vorhören (Einstellungen, Gruppe Ablauf). Rein im
  Browser erzeugt (Web Audio, keine Audiodateien/Lizenzen); still in Pausen und Überzeit;
  Einstellung im Cloud-Sync
- Wochenziel und Abzeichen: Wochenziel (Pomodoros pro Woche, Standard 20, 1–100, Woche
  ab Montag, im Cloud-Sync) mit Fortschrittsbalken unter dem Tagesziel; 9 Abzeichen in der
  Statistik (erste Session, 10/50/100/500 Pomodoros, bester Streak 3/7/30 Tage, Wochenziel
  erreicht), rein lokal aus den Sessions berechnet. Neu freigeschaltete Abzeichen melden
  sich mit kurzer Einblendung und Screenreader-Ansage
- Einführung beim ersten Start: kurzer Dialog in 3 Schritten (Pomodoro-Prinzip, Layout
  anpassen über „Felder anordnen“ im Seitenmenü, Sync und Konto), überspringbar
  (Überspringen, Esc, Klick daneben), mit Pfeiltasten blätterbar, barrierefrei; jederzeit
  erneut über „Einführung“ in der Seitenleiste. Pro Gerät gemerkt (`pomo_onboarded`)
- Live-Sync zwischen Geräten (Supabase Realtime): Eine auf dem Laptop
  gestartete Session läuft auf dem Handy sofort mit und lässt sich dort
  pausieren, überspringen oder zurücksetzen; To-dos, Uhren und Statistik
  aktualisieren sich ohne Neuladen. Der Pomodoro-Timer übersteht auch ein
  Neuladen (`pomo_timer`)
- Timer auf dem Sperrbildschirm (Handy): Phase, Endzeit und Fortschrittsbalken
  als „Wiedergabe“-Karte (Media Session), mit Pause/Weiter, Überspringen und
  Zurücksetzen; hält die Web-App im Hintergrund wach, damit Ton und Mitteilung
  pünktlich kommen. Pro Gerät abschaltbar („Auf dem Sperrbildschirm“), auf
  Handys standardmässig an
- iOS-App: statt der Wiedergabe-Karte eine **Live Activity** – eigene Zeile auf
  dem Sperrbildschirm und in der Dynamic Island mit Countdown und Balken,
  Musik anderer Apps (Spotify usw.) läuft weiter; am Ende eine Mitteilung mit
  Ton. Die `.ipa` baut GitHub Actions bei jedem Push (ohne eigenen Mac)

### Projektstruktur

| Ordner / Datei | Inhalt |
| --- | --- |
| `pages/` | `index.html` (Startseite), `pomodoro.html` (App), `datenschutz.html` (Datenschutzerklärung und Impressum) |
| `js/` | `pomodoro.js` (App-Logik), `i18n.js` (Übersetzungen), `cloud.js` + `cloud-config.js` (Supabase), `design-boot.js` (Design-Wahl), `vendor/supabase.js` |
| `style/` | `tokens.css`, `base.css`, `pomodoro.css`, `pomodoro-original.css`, `start.css`, `start-coral.css`, `lang-menu.css`, Schriften |
| `img/` | Icons, Bilder, App-Icons, `screens/` (Screenshots für Startseite und README), `doku/` (Vorher/Nachher-Bilder für diese Dokumentation) |
| `sw.js`, `manifest.json` | PWA (offlinefähig, installierbar) |
| `electron/` | Windows-Hülle (`main.js`, `preload.js`, `serve-dist.js`) |
| `ios/` | Xcode-Projekt (von Capacitor erzeugt), Targets `App` und `FokusWidget` (Live Activity), `Shared/` für beide |
| `.github/workflows/ios.yml` | Cloud-Build der iPhone-App (`Fokus.ipa`) auf einem Mac von GitHub |
| `supabase/schema.sql`, `supabase/ERD.md` | Tabelle `user_data` mit Row-Level-Security, Datenmodell-Diagramm |
| `tools/` | Build-Script, Icon-Renderer, Smoke-Test, `screenshots.js`, `compare-designs.js` (misst die Felder in beiden Designs) |
| `dist/` | Build-Ausgabe, nicht von Hand bearbeiten |
| `release/` | fertige Windows-Dateien |

Details zum Einrichten (Supabase, Windows, iOS) stehen im [README](README.md).

---

## 2. Arbeitsweise mit Git

- **Hauptbranch:** `main`, gepusht nach `origin` (GitHub).
- **Commit-Nachrichten:** auf Deutsch, kurz und beschreibend („Was wurde
  geändert“), meist ohne Umlaute (`ae`, `oe`, `ue`).
- **Autoren:** Alle Commits stammen von Namir Al Gorani, mit drei
  verschiedenen Git-Namen je nach Gerät/Konfiguration:
  `Namir1234` (6.–8. Okt.), `Namir Al Gorani` (ab 8. Okt.), `Namir` (3. Nov.).
- **Feature-Branches:** Grössere Änderungen wurden auf eigenen Branches
  gemacht und danach in `main` übernommen:

| Branch | Zweck | Stand |
| --- | --- | --- |
| `app-windows-ios` | Electron- und Capacitor-App | in `main` enthalten |
| `feature/login` | Login und Cloud-Sync | in `main` enthalten |
| `hallmark-test` | erster Design-Test (Theme Hedgerow) | in `main` enthalten |
| `hallmark-coral` | Coral-Design, wählbares Design | per Merge-Commit `1a3a846` in `main` |
| `agy-test`, `agy--test`, `worktree-agent-…` | Test-/Hilfsbranches | keine eigenen Commits ausserhalb von `main` |

Alle Nebenbranches haben keine Commits, die nicht schon in `main` sind – sie
könnten gelöscht werden.

---

## 3. Chronik

Format pro Commit: **Uhrzeit · Hash · Nachricht** – danach kurz, was das bedeutet
und wie gross die Änderung war (Dateien / +hinzugefügt / −entfernt).

### Phase 1 – Start und Sperr-Experimente (6. Oktober 2026)

Erster Stand der Web-App mit Startseite und Download. Danach viele schnelle
Versuche mit einer „Gerätesperre“ während der Pause, die später wieder
entfernt wurde.

| Zeit | Hash | Commit | Umfang |
| --- | --- | --- | --- |
| 14:49 | `ae891ae` | Fokus Pomodoro-Timer: Web-App, Startseite und Download | 24 Dateien, +867 |
| 15:31 | `1868295` | Sekunden pro Phase, Gerätesperre mit Autostart und Bild vor der Sperre | 5, +67 / −2 |
| 15:33 | `b2ffff3` | Overlay-Text nur Sperre versprechen, wenn wirklich verbunden | 2, +4 / −1 |
| 15:38 | `b10064b` | Bild nur noch 5 Sek. ohne Text, Status-Anzeige entfernt | 4, +4 / −20 |
| 15:48 | `ee96aad` | Sperre über gehostete Seite: CORS/PNA-Freigabe und zweiter Sende-Weg | 4, +19 / −5 |
| 15:54 | `69a2b07` | Startseiten-Zitate übersetzt, .bat startet lautlos, Sperr- und Bildoption entfernt | 6, +11 / −48 |
| 15:56 | `6cc031b` | Download-Pakete neu gebaut (lautlose Start-Datei) | 2 (binär) |
| 16:06 | `444271c` | Bild nur noch 3 Sekunden sichtbar | 1, +2 / −2 |
| 16:20 | `3b33980` | Vollbild-Sperre in der Seite: Bild 3 Sek., dann Pausen-Countdown | 3, +29 / −10 |
| 16:31 | `e1fad0b` | Neue Seite: Zitate berühmter Revolutionäre | 6, +58 |
| 16:33 | `8128870` | Sperrbild auf neues Bild geändert | 3, +1 / −1 |

### Phase 2 – Neue Seiten, Farbschema und Timer-Bedienung (7. Oktober 2026)

Sperre komplett raus, dafür To-dos, Notizen und Projekte. Danach mehrere
Runden am Farbschema und an der Zeiteinstellung.

| Zeit | Hash | Commit | Umfang |
| --- | --- | --- | --- |
| 12:09 | `a3994a4` | Sperr-Funktion komplett entfernt, neue To-do-Seite als 2. Menüpunkt | 11, +68 / −143 |
| 12:14 | `10ee2c1` | Neue Notizen-Seite: Ordner + Word-ähnlicher Editor mit Bildern | 4, +139 |
| 13:04 | `aa0d799` | Notizen: aktive Formatierung wird an den Knöpfen hervorgehoben | 2, +21 / −1 |
| 13:07 | `361731c` | Neue Projekte-Seite: pro Projekt eigene To-dos und Notizen | 4, +159 |
| 13:13 | `a024924` | Drei Zitat-Menüs zu einem zusammengefasst (Auswahl per Tabs) | 5, +59 / −40 |
| 13:40 | `10916ce` | Seitenmenü klappt beim Darüberfahren auf und wieder ein | 2, +29 / −18 |
| 13:47 | `705da92` | Neues Farbschema: Healing-Herbs-Grün (hell/Salbei) | 2, +44 / −37 |
| 13:49 | `17fb15d` | Farbschema auf dunkles Regenwaldgrün umgestellt | 2, +21 / −22 |
| 13:51 | `654b19b` | Stärkerer Kontrast: dunklerer Hintergrund, hellere Karten | 2, +14 / −13 |
| 13:55 | `83939b1` | Timer-Ring wird gegen Ende röter | 1, +9 / −1 |
| 13:59 | `b53ee41` | Ganze Akzentfarbe färbt sich gegen Ende rot | 1, +9 / −5 |
| 14:02 | `e67aa66` | Gesamte Oberfläche färbt sich gegen Ende rot | 1, +21 / −9 |
| 14:21 | `41f9ac4` | Zeiteinstellung vereinfacht: Vorlagen, Plus/Minus-Stepper, Ton-Schalter | 3, +82 / −37 |
| 14:28 | `18365db` | Zeiten tippbar und optionaler Sekunden-Modus | 3, +54 / −19 |
| 14:36 | `9616bfa` | Design verfeinert: Inter-Schrift, Modus-Umschalter, Fokus-Zustände | 4, +47 / −21 |
| 14:39 | `57d6164` | Weniger futuristisch: wärmeres Olivgrün, weichere Typografie | 3, +32 / −32 |
| 14:43 | `bdf2b14` | Timer-Seite als Übersicht: Heute-Fortschritt mit Tagesziel und Zitat-Karte | 3, +77 / −1 |

### Phase 3 – Zitate, Menü und Felder-Layout (8.–9. Oktober 2026)

Zitate erweitert, Menü anpassbar, Startseite aufgeräumt. Grösster Brocken:
Felder auf der Timer-Seite frei verschieben und skalieren.

| Datum | Zeit | Hash | Commit | Umfang |
| --- | --- | --- | --- | --- |
| 08.10. | 10:57 | `1d91c13` | Eigene Zitate mit Autor hinzufügen und löschen | 3, +55 / −12 |
| 08.10. | 11:29 | `57b611b` | Zitate: Pool erweitert, zufällige Auswahl mit Neue-Auswahl-Knopf | 3, +71 / −6 |
| 08.10. | 11:32 | `de8b66c` | Menü anpassbar: Menüpunkte ein-/ausblenden und Reihenfolge ändern | 3, +97 / −1 |
| 08.10. | 11:34 | `2f82980` | Menü-anpassen-Knopf mit eigenem Stift-Icon | 3, +4 / −2 |
| 08.10. | 14:47 | `246c56c` | Startseite aufgeräumt: kurze Erklärung, Zitat dezent am Rand | 2, +115 / −80 |
| 08.10. | 14:51 | `45e3510` | Startseite: Cache-Fix für CSS und feste Bildgrössen | 1, +6 / −6 |
| 08.10. | 14:54 | `27aa10b` | Nächstes-Zitat als kleiner Button statt Link | 2, +7 / −4 |
| 08.10. | 14:59 | `0a109cb` | Felder verschieben und in der Grösse ändern, To-dos mit optionaler Deadline | 4, +187 / −23 |
| 08.10. | 16:56 | `e52d0e7` | Timer-Seite: Layout-Bearbeitung für Felder (Position, Breite, Höhe) | 4, +672 / −106 |
| 08.10. | 19:38 | `ac6150c` | Felder-Layout: anstossende Felder automatisch verkleinern | 2, +302 / −33 |
| 08.10. | 23:32 | `eebe101` | Felder anpassen gefixt | 3, +850 / −8 |
| 09.10. | 08:33 | `0121df4` | Felder einfacher anpassen | 3, +190 / −84 |
| 09.10. | 08:50 | `dd1e7c6` | Timer-Menü nur ein Fenster gross | 3, +96 / −27 |

### Phase 4 – PWA und Mobile (9. und 21. Oktober 2026)

Die Webseite wird installierbar und offlinefähig, die Handy-Ansicht wird
brauchbar.

| Datum | Zeit | Hash | Commit | Umfang |
| --- | --- | --- | --- | --- |
| 09.10. | 12:47 | `c83cbe7` | PWA-Grundlagen: Manifest, Service Worker und App-Icons | 8, +139 |
| 09.10. | 13:04 | `97fee1f` | Mobile Ansicht: Hamburger-Menü statt Umbruch, normale Feldgrösse | 3, +97 / −10 |
| 21.10. | 08:50 | `a94d3a9` | Zitat von Fidel Castro entfernt | 1, −1 |
| 21.10. | 08:52 | `53679f5` | Service-Worker Cache-Version erhöht, damit Updates ankommen | 1, +1 / −1 |
| 21.10. | 09:03 | `aadd7e7` | Nur-Timer-Ansicht: Timer gross, alles andere ausgeblendet | 5, +172 / −8 |
| 21.10. | 09:13 | `acfb471` | Kopfzeile auf dem Handy: Knöpfe nur als Symbol | 3, +19 / −2 |

### Phase 5 – Native Apps (22. Oktober 2026)

| Datum | Zeit | Hash | Commit | Umfang |
| --- | --- | --- | --- | --- |
| 22.10. | 11:59 | `26003a3` | Pomodoro-Timer als App für Windows und iOS | 33, +5713 / −7 |

Electron-Hülle mit eigenem `app://`-Protokoll (fester Origin, damit der
`localStorage` Updates überlebt), Capacitor-Projekt für iOS, Build-Script nach
`dist/` mit Content-Security-Policy, Smoke-Test und Icon-Renderer. Die
grosse Zeilenzahl kommt vor allem von `package-lock.json` und dem Xcode-Projekt.
(Branch `app-windows-ios`)

### Phase 6 – Login und Cloud-Sync (1.–2. November 2026)

| Datum | Zeit | Hash | Commit | Umfang |
| --- | --- | --- | --- | --- |
| 01.11. | 14:44 | `3a23dca` | Login und Cloud-Sync über Supabase | 11, +441 / −6 |
| 02.11. | 11:15 | `ec48feb` | Statistik bei jedem Abgleich zusammenführen, Layout und Menü pro Gerät, Supabase-Projekt eingetragen | 3, +22 / −7 |

Jeder `pomo_*`-Key wird eine Zeile in der Tabelle `user_data`; Layout und Menü
bleiben pro Gerät. Offline gemerkte Änderungen (`pomo__dirty`) werden später
nachgeholt, die Statistik wird zusammengeführt statt überschrieben.
(Branch `feature/login`)

### Phase 7 – Mehrsprachigkeit (3.–4. November 2026)

| Datum | Zeit | Hash | Commit | Umfang |
| --- | --- | --- | --- | --- |
| 03.11. | 20:46 | `7b44a5d` | Sprache umschaltbar: Deutsch/Englisch für Oberfläche und Zitate | 8, +1007 / −371 |
| 04.11. | 08:25 | `3c0851d` | Sprachmenü mit Deutsch, Englisch, Französisch, Italienisch und Ungarisch | 8, +895 / −106 |

Neue Datei `js/i18n.js` mit allen Texten, eigenes Sprachmenü (`style/lang-menu.css`).

### Phase 8 – Wählbares Design: Original oder Coral (4. November 2026)

Auf den Branches `hallmark-test` / `hallmark-coral` wurde ein neues Design
ausprobiert und dann als zweite Option neben dem bisherigen eingebaut.

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 09:47 | `45c595c` | Ausgangsstand vor Hallmark-Test | hallmark | 4, +179 / −16 |
| 10:01 | `eddd47d` | Hallmark-Test: Timer-Seite im Theme Hedgerow | hallmark | 15, +463 / −376 |
| 10:23 | `3d54ec8` | Hallmark-Test: Timer-Seite in Coral, dunkle Variante | hallmark | 20, +115 / −112 |
| 10:29 | `4bd1dd9` | Design wählbar: Original oder Coral, Seitenleiste wieder animiert | hallmark-coral | 8, +1098 / −22 |
| 10:34 | `6425028` | Felder skalieren mit ihrer Grösse, Timer-Seite passt auf einen Bildschirm | main | 4, +179 / −16 |
| 10:35 | `1a3a846` | **Merge** hallmark-coral: Design wählbar (Original oder Coral) | main | Merge |
| 10:35 | `2944965` | Build und Smoke-Test für wählbare Designs | main | 3, +9 / −4 |
| 10:44 | `2c63c6e` | Startseite auch in Coral, Design auf beiden Seiten gleich | main | 7, +112 / −33 |

Ablauf als Graph:

```
* 2c63c6e Startseite auch in Coral
* 2944965 Build und Smoke-Test
*   1a3a846 Merge hallmark-coral
|\
| * 4bd1dd9 Design waehlbar: Original oder Coral
| * 3d54ec8 Coral, dunkle Variante
| * eddd47d Theme Hedgerow
| * 45c595c Ausgangsstand vor Hallmark-Test
* | 6425028 Felder skalieren mit ihrer Groesse
|/
* 3c0851d Sprachmenue mit 5 Sprachen
```

Neu dazugekommen: `js/design-boot.js` (setzt das gewählte Design vor dem ersten
Rendern), `style/tokens.css`, `style/pomodoro-original.css`,
`style/start-coral.css`, Schriften General Sans und Geist Mono.

### Phase 9 – Freie Felder überall, Sync von Layout und Design (4. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 10:53 | `5db0d94` | Projektdokumentation mit Chronik aller Commits | main | 1, +262 / −0 |
| 10:59 | `f2f4ebc` | Felder auf allen Seiten frei anpassbar wie auf der Timer-Seite | main | 6, +45 / −19 |
| 10:59 | `3283f8c` | Feldgrössen und Design mit dem Konto abgleichen | main | 4, +20 / −6 |
| 11:02 | `1c7c354` | Dokumentation nachgefuehrt, Regel fuer laufende Nachfuehrung | main | 2, +49 / −5 |

- **`5db0d94`** – Diese Datei (`DOKUMENTATION.md`) angelegt.
- **`f2f4ebc`** – To-do, Notizen, Projekte, Statistik und die drei Zitate-Tabs
  liegen jetzt im selben freien Layout (`.free-canvas`) wie die Timer-Seite:
  Felder verschieben, an allen Rändern und Ecken skalieren, Hilfslinien, Auto-Höhe.
  Der Inhalt wächst mit dem Feld (Standardbreite = halbe Breite, ein einzelnes
  Feld = ganze Breite). Eine früher gespeicherte Raster-Anordnung wird übernommen.
  Wächst ein Feld (z. B. neue Aufgaben), rutschen die Felder darunter nach.
  Neuer Übersetzungs-Key `q.current` („Zitat“) in allen fünf Sprachen,
  `CACHE_NAME` auf `fokus-cache-v25`.
- **`3283f8c`** – `pomo_layout` und `pomo_design` sind in `js/cloud.js` nicht mehr
  „nur pro Gerät“ und werden über Supabase auf alle angemeldeten Geräte
  übertragen; nur `pomo_menu` bleibt lokal. Ein Designwechsel auf der Startseite
  (dort läuft `cloud.js` nicht) wird in `pomo__dirty` vorgemerkt und beim
  nächsten Öffnen der Timer-Seite hochgeladen. Gepusht nach `origin/main`.
- **`1c7c354`** – Chronik bis hierher nachgeführt und in `CLAUDE.md` die Regel
  festgehalten, dass jeder Commit und Push hier eingetragen wird.

### Phase 10 – Eigene Timer und Stoppuhren (4. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 11:26 | `1827153` | Eigene Timer und Stoppuhren auf neuer Seite Uhren | main | 7, +273 / −5 |
| 11:28 | `bcf96e2` | Dokumentation nachgefuehrt: Uhren | main | 1, +25 / −4 |
| 11:33 | `e3b38da` | Push vermerkt | main | 1, +6 / −3 |
| 11:40 | `fb04890` | Timer und Stoppuhr als Umschalter auf der Timer-Seite statt eigener Menuepunkt | main | 6, +129 / −40 |
| 11:40 | `cc221b4` | Dokumentation nachgefuehrt: Umschalter | main | 1, +21 / −7 |
| 11:42 | `07301db` | Push vermerkt | main | 1, +6 / −3 |
| 12:18 | `3ffd5a4` | Timer und Stoppuhr im gleichen Design wie der Pomodoro-Timer | main | 6, +85 / −54 |
| 12:18 | `80cd13a` | Dokumentation nachgefuehrt: Uhren-Design | main | 1, +15 / −4 |

- **`1827153`** – Neue Seite **Uhren** (Menüpunkt mit Stoppuhr-Icon
  `img/stopwatch.svg`, im Menü ein-/ausblendbar). Dort lassen sich beliebig viele
  normale Timer (Stunden:Minuten:Sekunden, Fortschrittsbalken, Ton und
  „Abgelaufen“ am Ende) und Stoppuhren (Zehntelsekunden, Runden) hinzufügen,
  umbenennen, starten, pausieren, zurücksetzen und löschen. Gespeichert in
  `pomo_clocks` (wird mit dem Konto abgeglichen). Laufende Uhren merken sich
  nur den Startzeitpunkt und laufen deshalb auch nach dem Neuladen weiter.
  Übersetzungen in allen fünf Sprachen, Styles für Original und Coral,
  `CACHE_NAME` auf `fokus-cache-v26`.
- **`bcf96e2`** – Chronik und Funktionsliste um die Uhren ergänzt.
  Zusammen mit `e3b38da` gepusht nach `origin/main`.
- **`fb04890`** – Auf Wunsch kein eigener Menüpunkt mehr: Die Seite „Uhren“
  ist entfernt. Stattdessen sitzt oben in der Kopfzeile der Timer-Seite ein
  kleiner Umschalter **[Pomodoro] [Timer] [Stoppuhr]** (ersetzt den Text
  „Pomodoro Arbeitsbereich“). Timer und Stoppuhren haben je eine eigene Fläche
  (`clockTimerCanvas`, `clockWatchCanvas`) im freien Layout, lange Listen
  scrollen. Der gewählte Tab wird pro Gerät gemerkt (`fokus_timer_tab`, nicht
  synchronisiert). „Nur Timer“ erscheint nur bei Pomodoro und springt immer
  dorthin. Auf schmalen Bildschirmen wird „Fokus“ neben dem Umschalter
  ausgeblendet. Übersetzungs-Keys `ttab.*`, `clocks.emptyTimer`/`emptyWatch`
  neu, `nav.clocks`, `clocks.title`, `clocks.empty` entfernt.
  `CACHE_NAME` auf `fokus-cache-v27`.
- **`cc221b4`** – Chronik und Funktionsliste zum Umschalter nachgeführt.
  Zusammen mit `07301db` gepusht nach `origin/main`.
- **`3ffd5a4`** – Jeder Timer und jede Stoppuhr ist jetzt eine eigene Karte im
  gleichen Design wie der Pomodoro-Timer: gleicher Ring (`.ring-wrap`), grosse
  Ziffern in der Mitte mit Text darunter, gleiche Knöpfe. Timer: Ring zeigt die
  Restzeit, darunter „von 05:00“ bzw. „Abgelaufen“ in Rot; im Ruhezustand
  werden die Ziffern direkt im Ring eingestellt („Zum Ändern antippen“).
  Stoppuhr: Ring läuft einmal pro Minute voll, darunter die laufende Runde.
  Der Name steht oben in einer Pille wie die Modus-Knöpfe. Das umschliessende
  Feld ist unsichtbar, die Uhren liegen direkt auf der Fläche. Neue Keys
  `clocks.setHint`, `clocks.of`; `CACHE_NAME` auf `fokus-cache-v28`.

### Phase 11 – Aufräumen und Rückmeldungen (5. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:31 | `23d3140` | Datenmodell-Diagramm fuer Supabase | main | 1, +151 / −0 |
| 19:31 | `af80f9b` | Notizen und Projekte entfernt, Popup bei Ablauf, Bestaetigungsmail erneut senden | main | 12, +233 / −618 |
| 19:35 | `5e05bc0` | Dokumentation nachgefuehrt: Notizen und Projekte entfernt | main | 1, +52 / −15 |

- **`23d3140`** – `supabase/ERD.md`: Mermaid-Diagramm zu `schema.sql`. Zeigt die
  eine eigene Tabelle `public.user_data` und ihre Beziehung zu `auth.users`,
  die der Schema-Visualizer von Supabase nicht über die Schema-Grenze zeichnet.
- **`af80f9b`** – Mehrere Änderungen, die zusammen im Arbeitsverzeichnis lagen:
  - **Notizen und Projekte entfernt:** Menüpunkte, Seiten, Editor-Code
    (rund 210 Zeilen in `pomodoro.js`), Styles in beiden Designs, Icons
    `img/notes.svg`/`img/projects.svg` und alle zugehörigen
    Übersetzungs-Keys (`nav.notes`, `nav.projects`, `notes.*`, `folder.*`,
    `proj.*`, `ed.*`, `todo.emptyShort`). Beschreibungen in Manifest,
    `package.json`, Startseite und Konto-Text angepasst. Gespeicherte Daten
    (`pomo_notebooks`, `pomo_projects`) bleiben unangetastet, werden aber
    nicht mehr angezeigt; alte Menü-Einstellungen bleiben gültig.
  - **Popup „Zeit ist um!“** (`#timeUpModal`) nach jeder Pomodoro-Phase und
    wenn Timer ablaufen (mehrere gleichzeitig in einer Liste). Läuft die App
    im Hintergrund, kommt eine System-Mitteilung; die Erlaubnis wird beim
    ersten Start gefragt. Keys `done.*`.
  - **Sekunden-Modus:** heisst jetzt „Sekunden einstellen“, Phasen dürfen
    dann auch unter einer Minute liegen (mindestens 1 Sekunde).
  - **Uhren:** Timer mit Schnellwahl (10 s, 1, 5, 10 min) wie die Modus-Knöpfe,
    Ziffern direkt im Ring tippen (ab einer Stunde h:mm:ss), Namensfeld unten
    wie „Fach / Thema“.
  - **Konto:** Knopf „Bestätigungsmail erneut senden“, erscheint nur, wenn
    eine Bestätigung aussteht (`cloud.resendConfirmation`, Keys `acc.resend*`).
  - `CACHE_NAME` auf `fokus-cache-v31`.
- Doku-Commit: Chronik, Funktionsliste und Zahlen nachgeführt. Zusammen mit
  `3ffd5a4`, `80cd13a`, `23d3140` und `af80f9b` gepusht nach `origin/main`.

### Phase 12 – Überzeit und Pausen-Statistik (6. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 08:35 | `cb938ba` | Ueberzeit nach Ablauf, Pausen-Statistik, zuverlaessigere Mitteilung | main | 9, +279 / −46 |
| 08:36 | `032b957` | Dokumentation nachgefuehrt: Ueberzeit und Pausen-Statistik | main | Doku |
| 11:05 | `10a7121` | App-Icon wechselt mit dem Design (Coral-Icon fuer Web, Windows und iOS) | main | 17, +162 / −20 |
| 11:05 | `64c0822` | Dokumentation nachgefuehrt: App-Icon pro Design | main | 1, +30 / −5 |
| 13:15 | `2ac9618` | Statistik passt auf einen Bildschirm, unterste Felder bis zum Rand | main | 4, +59 / −13 |
| 13:15 | `8cedd2c` | Cache-Version hochgezaehlt (Statistik-Layout) | main | 1, +1 / −1 |
| 13:20 | `50e6eff` | Dokumentation nachgefuehrt: Statistik-Layout | main | 1, +26 / −4 |
| 13:23 | `2a2250b` | Felder anordnen: Linie zeigt das Bildschirmende | main | 6, +104 / −13 |
| 13:25 | `1da7c8e` | Dokumentation nachgefuehrt: Linie am Bildschirmende | main | 1, +24 / −4 |
| 13:27 | `d47d125` | Leiste Layout bearbeiten verschiebbar | main | 6, +72 / −6 |
| 13:30 | `c55eafd` | Dokumentation nachgefuehrt: verschiebbare Leiste | main | 1, +18 / −4 |
| 13:30 | `f76fa77` | Statistik: Felder nie kleiner als ihr Inhalt, ganze Seite gleichmaessig verkleinert | main | 3, +11 / −15 |
| 13:31 | `10d8dc7` | Dokumentation nachgefuehrt: Statistik-Felder | main | 1, +23 / −3 |

- **`cb938ba`** – Wunsch: Mitteilung, wenn die App nicht offen ist, und sehen,
  wie viel man nach Ablauf länger gearbeitet bzw. Pause gemacht hat.
  - **Überzeit:** Nach Ablauf einer Phase wechselt der Pomodoro nicht mehr
    sofort, sondern zeigt `+mm:ss` (rot) mit „Mehr gearbeitet“ bzw. „Pause
    überzogen“. „Pause starten“/„Fokus starten“ beendet die Überzeit und startet
    gleich die nächste Phase, Reset/Skip wechseln nur. Gezählt werden höchstens
    60 min (`OVER_MAX_MIN`); beim Schliessen/Verstecken wird der Stand gespeichert.
  - **Daten:** Fokus-Sessions bekommen das Feld `over` (Minuten). Pausen werden
    neu in `pomo_breaks` gespeichert (`date`, `ts`, `min`, `kind`, `over`).
    Cloud-Sync führt beide Listen über `ts` zusammen; bei doppelten Einträgen
    gewinnt der mit mehr Überzeit. „Alle Daten löschen“ leert beide.
  - **Statistik:** neue Karte „Pausen & Überzeit“, in „Letzte Sessions“ steht
    die Überzeit als `+x`.
  - **Mitteilung:** kommt jetzt auch, wenn das Fenster offen, aber nicht im
    Vordergrund ist; genauer Timeout aufs Ende (auch für eigene Timer), damit
    sie im Hintergrund nicht bis zu einer Minute zu spät kommt; bleibt stehen,
    bis man sie wegklickt; Klick holt die App nach vorne (auch über den
    Service Worker). Neuer Schalter „Mitteilung im Hintergrund“ mit Hinweis,
    wenn blockiert. Electron: eigene App-ID für Windows-Mitteilungen und
    `backgroundThrottling: false`.
  - Neue Keys `done.over`, `over.*`, `btn.toBreak`, `btn.toFocus`,
    `toggle.notify`, `notify.*`, `stats.break*`, `stats.workOver`,
    `stats.overTotal`; `CACHE_NAME` auf `fokus-cache-v32`.
- Doku-Commit: Chronik, Funktionsliste und Zahlen nachgeführt. Zusammen mit
  `cb938ba` gepusht nach `origin/main`.
- **`10a7121`** – Wunsch: Das Icon der App soll sich ändern, wenn man das Design wechselt.
  - Neues Coral-Icon `img/icons/icon-coral-source.svg` (gleiche Form, Farben aus
    `tokens.css`: Hintergrund #181411, Ring Koralle #eb8975, Zeiger Creme).
    `npm run icons` rendert daraus `icon-coral-192/512.png`,
    `apple-touch-icon-coral.png` und das iOS-Icon `AppIconCoral`. Das Skript
    rendert jetzt offscreen mit Skalierung 1 (vorher falsche Grösse bei
    Windows-Zoom) und schafft mehrere Icons nacheinander.
  - `design-boot.js` setzt bei jedem Designwechsel und beim Laden das passende Icon:
    Browser (`<link rel="icon">` neu in beiden Seiten, `apple-touch-icon`),
    Windows über das neue `electron/preload.js` → `win.setIcon()` in `main.js`
    (Fenster und Taskleiste; `.exe`/Verknüpfung bleiben beim Original-Icon),
    iOS über das eigene Capacitor-Plugin `FokusIcon` in `AppDelegate.swift`
    (`setAlternateIconName`, eingebunden über `FokusViewController` in
    `Main.storyboard` und `ASSETCATALOG_COMPILER_ALTERNATE_APPICON_NAMES`).
  - Electron geprüft (Seite meldet Design, Favicon wechselt), `npm test` ok.
    iOS-Teil ist ohne Mac nicht gebaut.
  - `CACHE_NAME` auf `fokus-cache-v33`, Coral-Icons im Service-Worker-Cache.
- Doku-Commit: Chronik, Funktionsliste, Zahlen und offene Punkte nachgeführt.
  Zusammen mit `10a7121` gepusht nach `origin/main`.
- **`2ac9618`** – Rückmeldung: Die Statistik sah im Fenster anders aus als
  maximiert (im Fenster Seiten-Scrollen, maximiert leerer Platz unten), und in
  der Karte „Pausen & Überzeit“ (feste Höhe 255 px) war der Titel weggescrollt.
  - Die Statistik-Seite ist wie die Timer-Seite genau einen Bildschirm hoch
    (`body.page-stats`, CSS in beiden Designs); `freeFitToScreen` und
    `freeCapHeights` gelten für `FREE_FIT_BOXES` (Timer und Statistik).
  - Felder, unter denen nichts liegt, reichen immer bis zum unteren Rand –
    auf beiden Seiten (nur Anzeige, gespeichert bleibt die eigene Höhe).
  - Feste Feldhöhe auf diesen Seiten: Das Feld behält seine Grösse, der Inhalt
    wird so weit verkleinert, bis er ganz hineinpasst (kein innerer Scrollbalken).
    Nach `renderStats` wird der Massstab neu bestimmt.
  - Geprüft in Electron mit der eigenen Anordnung bei 1180×760 und 1600×1000:
    kein Seiten-Scrollen, beide Spalten enden am Rand; `npm test` ok.
- **`8cedd2c`** – `CACHE_NAME` auf `fokus-cache-v34` (im Commit davor fehlte
  der Schritt, weil `10a7121` schon v33 gesetzt hatte).
- Doku-Commit: Chronik, Funktionsliste und Zahlen nachgeführt. Zusammen mit
  `2ac9618` und `8cedd2c` gepusht nach `origin/main`.
- **`2a2250b`** – Wunsch: Beim Verschieben der Felder soll man sehen, wie gross
  ein Bildschirm ist, damit man nicht scrollen muss.
  - Im Bearbeitungsmodus zeigt jedes Raster eine gestrichelte Linie mit Text
    (`.free-screen`, Keys `layout.screenScroll` / `layout.screenFit`): auf To-do
    und Zitaten „darunter muss man scrollen“, auf Timer und Statistik „darunter
    wird alles verkleinert“. Untere Feldkanten rasten beim Ziehen und beim
    Ändern der Höhe an der Linie ein.
  - `freeScreenRoom()` rechnet den Platz bis zum Bildschirmrand so, wie er ohne
    Bearbeiten ist (die 0,8-Verkleinerung der Seite wird herausgerechnet).
    Einpassen und Strecken nutzen das ebenfalls – vorher wurden die untersten
    Statistik-Felder beim Bearbeiten über das spätere Bildschirmende hinaus
    verlängert.
  - Geprüft in Electron (Statistik, To-do, Timer): Linie liegt genau am
    späteren unteren Rand; Einpassen ohne Bearbeiten unverändert; `npm test` ok.
  - `CACHE_NAME` auf `fokus-cache-v35`.
- Doku-Commit: Chronik, Funktionsliste und Zahlen nachgeführt. Zusammen mit
  `2a2250b` gepusht nach `origin/main`.
- **`d47d125`** – Wunsch: Die Leiste „Layout bearbeiten“ (unten in der Mitte)
  verdeckt Felder und soll sich verschieben lassen.
  - Leiste irgendwo anfassen (nicht auf den Knöpfen) und ziehen; Griff-Symbol
    `⋮⋮` links. Der Platz wird pro Gerät gemerkt (`fokus_layoutbar_pos`, Anteil
    des freien Platzes, wird nicht synchronisiert) und passt sich der
    Fenstergrösse an. Doppelklick = zurück an den Standardplatz. Key `layout.barMove`.
  - Geprüft in Electron mit echten Maus-Events: Ziehen, Neuladen (Platz bleibt),
    „Fertig“ klickbar, Doppelklick setzt zurück; `npm test` ok.
  - `CACHE_NAME` auf `fokus-cache-v36`.
- Doku-Commit: Chronik, Funktionsliste und Zahlen nachgeführt. Zusammen mit
  `d47d125` gepusht nach `origin/main`.
- **`f76fa77`** – Rückmeldung: Die Statistik-Felder sahen „komisch“ aus –
  „Nach Fach“ und „Pausen & Überzeit“ mit winziger Schrift und Scrollbalken,
  „Übersicht“ halb leer.
  - Ursache: In der gespeicherten Anordnung überlappten sich „Nach Fach“
    (y 455, Höhe 277) und „Pausen“ (y 458); „Pausen“ wurde darum nach unten
    geschoben. Die Regel aus `2ac9618`, den Inhalt einzeln ins Feld
    einzupassen, hat diese Felder dann bis auf 50 % zusammengedrückt.
  - Neu: Auf der Statistik ist die eigene Feldhöhe eine Mindesthöhe – ein Feld
    wird nie kleiner als sein Inhalt, das unterste reicht bis zum Rand. Passt
    es insgesamt nicht, verkleinert `freeFitToScreen` das ganze Raster
    gleichmässig (wie auf der Timer-Seite). Die Einzel-Verkleinerung in
    `applyCardZoom` ist wieder entfernt; nach `renderStats` wird die Anordnung
    neu berechnet. Timer-Seite unverändert.
  - Geprüft mit der gespeicherten Anordnung bei 1180×760 und 1600×1000:
    einheitliche Schrift, keine Scrollbalken, kein Seiten-Scrollen; `npm test` ok.
  - `CACHE_NAME` auf `fokus-cache-v37`.
- Doku-Commit: Chronik und Zahlen nachgeführt. Zusammen mit `f76fa77`
  gepusht nach `origin/main`.

### Phase 13 – Live-Sync zwischen Geräten (8. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 14:22 | `fdb8902` | Live-Sync zwischen Geraeten, Timer-Stand gespeichert | main | 5, +143 / −29 |
| 14:24 | `c22ad03` | Dokumentation nachgefuehrt: Live-Sync | main | Doku |

- **`fdb8902`** – Wunsch: Eine auf dem Laptop gestartete Session soll man auf
  dem Handy sehen und bearbeiten können.
  - **Timer-Stand:** Der Pomodoro (Modus, Restzeit, Endzeit, Runden, Überzeit)
    wird neu als `pomo_timer` gespeichert – nur absolute Zeitpunkte, jedes Gerät
    rechnet selbst. Er übersteht so auch ein Neuladen. Lief eine Phase ab,
    während die App zu war, zählt sie beim Öffnen; liegt das Ende über 60 min
    zurück, geht es ohne Überzeit gleich zur nächsten Phase. `finish()` zählt
    eine Session nur einmal (gleicher `ts` auf allen Geräten).
  - **Live-Empfang (`js/cloud.js`):** Supabase-Realtime-Kanal auf die eigenen
    Zeilen von `user_data`. Über `cloud.onRemote(key, fn)` zeigt `pomodoro.js`
    Timer, Sessions, Pausen, To-dos, Uhren und Fach sofort an; andere Keys laden
    die Seite wie bisher neu. Echos eigener Uploads werden erkannt (kein
    Zurückspringen bei Start + gleich Pause). Timer-Änderungen gehen nach 150 ms
    statt 1 s hoch. Fallback: Abgleich beim Zurückwechseln in die App und wenn
    sie wieder online ist.
  - Läuft eine Phase auf mehreren offenen Geräten ab, kommen überall Ton und
    Popup; geht ein Gerät weiter, schliesst sich das Popup auf den anderen.
  - `supabase/schema.sql`: `alter publication supabase_realtime add table user_data;`
    (muss einmal im SQL Editor laufen).
  - Geprüft in Electron: Neuladen bei laufendem und pausiertem Timer,
    abgelaufene Phase (eine Session), fremde Stände (Start, Pause, Ablauf,
    Weiterwechseln); `npm test` ok. Realtime mit zwei echten Geräten noch offen.
  - `CACHE_NAME` auf `fokus-cache-v38`.
- Doku-Commit: Chronik, Funktionsliste, Zahlen und offene Punkte nachgeführt.
  Zusammen mit `fdb8902` gepusht nach `origin/main`.

### Phase 14 – Timer auf dem Sperrbildschirm (8. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 15:05 | `3678553` | Timer auf dem Sperrbildschirm (Media Session) | main | 5, +135 / −4 |
| 15:07 | `09a9b40` | Dokumentation nachgefuehrt: Sperrbildschirm | main | Doku |

- **`3678553`** – Wunsch: Auf dem Handy (iPhone, Web-App) soll der Timer wie
  eine Live-Aktivität auf dem Sperrbildschirm stehen, damit man die App nicht
  offen haben muss. Echte Live Activities gibt es nur für native iOS-Apps
  (Swift, Mac nötig); die Web-App nutzt darum die Media Session.
  - **`drawLock()`** (aus `draw()`, ändert nur bei neuem Zustand): Titel =
    Phase bzw. „Mehr gearbeitet“/„Pause überzogen“, Untertitel „Endet um 14:35“,
    „Pausiert – noch 12:00“ oder „Seit 14:35“, App-Icon des Designs als Bild.
    `setPositionState` gibt den Balken vor, den das Handy selbst weiterzählt
    (Überzeit zählt aufwärts bis 60 min).
  - Dafür spielt ein stummes 10-s-WAV in Schleife (als `data:`-URL, die
    App-CSP erlaubt kein `blob:`). Nachteil: andere Musik wird pausiert.
    Vorteil: Die Seite schläft im Hintergrund nicht ein.
  - Knöpfe: Play/Pause = Start/Pause, Vor = Skip, Zurück = Reset; in der
    Überzeit beendet Pause sie. Nach Skip/Reset bleibt die Karte stehen, damit
    man die nächste Phase vom Sperrbildschirm aus startet.
  - Schalter „Auf dem Sperrbildschirm“ unter den Zeiteinstellungen, gespeichert
    pro Gerät (`pomo_lockscreen`, in `cloud.js` bei `DEVICE_ONLY`); Standard an
    bei Touch-Geräten. Texte in allen 5 Sprachen.
  - Ton am Ende: ein gemeinsamer `AudioContext`, beim Tippen auf Start
    freigegeben (`unlockAudio()` in `askNotify()`) – iOS spielt sonst im
    Hintergrund keinen Ton ab.
  - Geprüft in Electron: Start, Pause, Skip, Überzeit, Speichern des Schalters;
    `npm test` ok. Auf einem echten iPhone noch nicht getestet.
  - `CACHE_NAME` auf `fokus-cache-v39`.
- Doku-Commit: Chronik, Funktionsliste, Zahlen und offene Punkte nachgeführt.
  Zusammen mit `3678553` gepusht nach `origin/main`.

### Phase 15 – Ausbau, Aufräumen und Schaufenster (8. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 21:14 | `9192098` | Autorname vereinheitlicht (.mailmap) | claude/app-website-next-steps | 1, +3 / −0 |
| 21:14 | `6591a98` | Verlauf ueber Wochen/Monate, CSV-Export, Zeit pro To-do, Tastenkuerzel, Startseite mit Screenshots | claude/app-website-next-steps | 15, +447 / −45 |
| 21:20 | `e382d13` | Dokumentation nachgefuehrt: Ausbau und Schaufenster | claude/app-website-next-steps | Doku |
| 21:35 | `87efdb3` | Dokumentation nachgefuehrt: Realtime geprueft | claude/app-website-next-steps | Doku |

Auftrag: Nach der Frage „Was kann ich jetzt mit App und Webseite machen?“
alle vorgeschlagenen Schritte umsetzen (online stellen, offene Punkte,
aufräumen, vorzeigbar machen, ausbauen).

- **Online:** GitHub Pages war schon aktiv und auf dem neusten Stand
  (`fokus-cache-v39` live). Adresse jetzt in README und Doku.
- **`9192098`** – `.mailmap`: `Namir1234`, `Namir` und `Namir Al Gorani`
  erscheinen in `git log`/`shortlog` einheitlich als „Namir Al Gorani“.
  Die Historie bleibt unverändert (kein Umschreiben, kein Force-Push).
- **`6591a98`** – Ausbau und Schaufenster:
  - **Verlauf:** Umschalter 7 Tage / 12 Wochen / 12 Monate über dem Diagramm
    (`renderChart()`, `chartBuckets()`); Wochen beginnen am Montag, Wochen
    und Monate in Stunden. Wahl pro Gerät (`pomo_chart_range`, nicht synchronisiert).
  - **CSV-Export** („Als CSV exportieren“ unter den letzten Sessions):
    Semikolon + BOM, Zahlen im Format der Sprache, Formel-Zeichen am
    Zellanfang werden entschärft. Auf Handys über „Teilen“, sonst Download.
  - **Zeit pro To-do:** ▶ setzt das To-do (max. 30 Zeichen) als Fach und
    wechselt zum Timer; die Fokuszeit aller Sessions mit diesem Fach steht
    als Schild am To-do (ab 60 min in Stunden). Aktualisiert sich nach jeder
    Session und beim Live-Sync.
  - **Tastenkürzel:** Leertaste, R, N, F – nur auf der Pomodoro-Seite, nicht
    beim Tippen, nicht bei offenen Dialogen oder im Layout-Modus. Hinweis
    unter den Zeiteinstellungen (auf Touch-Geräten ausgeblendet).
  - **Handy-Kopfzeile:** Bis 480 px steht der Umschalter Pomodoro/Timer/
    Stoppuhr in einer eigenen Zeile – vorher überlappte „Stoppuhr“ den
    Vollbild-Knopf.
  - **Startseite:** fünf Funktionen statt drei, Hinweis zu Konto/Sync
    korrigiert („ohne Anmeldung“ stimmte nicht mehr), Bereich „So sieht
    Fokus aus“ mit Statistik- und Handy-Screenshot, Link zum Quellcode.
  - **`tools/screenshots.js`** (`npm run screenshots`): Electron offscreen
    mit eigenem Profil und Beispieldaten → `img/screens/*.png`.
  - **README:** Live-Link, Screenshots, Funktionsliste.
  - Texte in allen 5 Sprachen. Geprüft im Browser (Desktop und 375 px, beide
    Designs) und mit `npm test` (ok). `CACHE_NAME` auf `fokus-cache-v40`.
- Nicht gemacht: Fokus-Blocklisten (eine Webseite kann andere Seiten nicht
  sperren, das ginge nur als Browser-Erweiterung); Branches löschen (von der
  Sicherheitsprüfung blockiert, Befehle unter „Offene Punkte“).
- Supabase: Im SQL Editor geprüft – `user_data` war schon für Realtime
  freigegeben, der `alter publication`-Befehl war nicht mehr nötig.
- Doku-Commit: Chronik, Funktionsliste, Projektstruktur, Zahlen und offene
  Punkte nachgeführt. Zusammen mit `9192098` und `6591a98` gepusht nach
  `origin/main` (Fast-Forward vom Branch `claude/app-website-next-steps`).

### Phase 16 – Popup bei Ablauf und Infobereich (am 6. November auf einem Nebenbranch entwickelt, am 9. November gemergt)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 11:05 | `2a38279` | Popup bei Ablauf nicht mehr verpassen: Fenster nach vorne, Titel blinkt | worktree-popup-ablauf | 5, +66 / −7 |
| 11:10 | `e9693ac` | Dokumentation nachgefuehrt: Popup bei Ablauf | worktree-popup-ablauf | Doku |
| 11:14 | `cc74893` | Windows-App laeuft beim Schliessen im Infobereich weiter, solange ein Timer laeuft | worktree-popup-ablauf | 5, +64 / −8 |
| 11:16 | `c7a4170` | Dokumentation nachgefuehrt: Infobereich | worktree-popup-ablauf | Doku |
| 9.11. 10:06 | `ea4f518` | Merge worktree-popup-ablauf: Popup bei Ablauf und Infobereich | claude/app-website-next-steps | 6, +163 / −13 |
| 9.11. 10:10 | `a60db21` | Dokumentation nachgefuehrt: Merge Popup und Infobereich | claude/app-website-next-steps | Doku |
| 9.11. 10:20 | `01176dd` | Dokumentation nachgefuehrt: Branches aufgeraeumt | claude/app-website-next-steps | Doku |
| 9.11. 10:13 | `7104b6f` | Version 1.1.0 (Windows-App neu gebaut) | claude/app-website-next-steps | 2, +2 / −2 |
| 9.11. 10:15 | `3122b3b` | Dokumentation nachgefuehrt: Version 1.1.0 | claude/app-website-next-steps | Doku |

- **`2a38279`** – Wunsch: Ein Popup soll kommen, wenn die Zeit abgelaufen ist,
  damit man weiss, dass es fertig ist. Das Popup „Zeit ist um!“ gab es schon,
  war aber unsichtbar, wenn die App minimiert oder verdeckt war.
  - **Windows-App:** neues `electron/preload.js` stellt `window.fokusApp.timeUp()`
    bereit. `main.js` holt das Fenster bei Ablauf aus der Taskleiste, legt es
    „immer oben“ und lässt das Taskleisten-Symbol blinken, bis man es anklickt
    (Windows verweigert `focus()` aus dem Hintergrund oft).
  - **Browser:** Der Tab-Titel blinkt „⏰ Zeit ist um!“, bis man zurückkommt
    oder OK drückt; auf dem Handy vibriert es zusätzlich (`navigator.vibrate`).
  - Gilt für Pomodoro und eigene Timer (beide laufen über `showTimeUp`).
    `pomodoro.js?v=35`, `CACHE_NAME` auf `fokus-cache-v33`.
- Doku-Commit `e9693ac`: Chronik, Funktionsliste und Zahlen nachgeführt.
- **`cc74893`** – Rückmeldung: Es kommt keine Mitteilung, wenn die App
  geschlossen ist. Grund: Schliessen beendete die ganze App, danach lief kein
  Code mehr.
  - Läuft der Pomodoro oder ein eigener Timer, versteckt Schliessen das Fenster
    nur; die App bleibt mit Symbol im Infobereich der Taskleiste (Menü
    „Fokus öffnen“ / „Beenden“, Klick öffnet). Beim ersten Mal erklärt eine
    Mitteilung das. Bei Ablauf kommt das Fenster mit Popup zurück.
  - Läuft nichts, beendet Schliessen die App wie bisher; „Beenden“ im Menü
    beendet immer.
  - Die Seite meldet den Zustand alle 0,5 s über `fokusApp.setBusy()`
    (Kanal `fokus-busy`). `pomodoro.js?v=36`, `CACHE_NAME` auf `fokus-cache-v34`.
- Doku-Commit: Chronik und Zahlen nachgeführt. Branch `worktree-popup-ablauf`
  gepusht nach `origin`; noch nicht in `main`.
- **`ea4f518`** – Merge drei Tage später: Der Branch war vollständig, aber nie
  in `main` gelandet.
  - Konflikte: `electron/preload.js` stellt jetzt `setDesign`, `timeUp` und
    `setBusy` bereit; `electron/main.js` vereint Design-Icon und Infobereich.
    Das Symbol im Infobereich und die Hinweis-Mitteilung folgen dem gewählten
    Design (`aktuellesIcon`, `tray.setImage` beim Wechsel).
  - `js/pomodoro.js` liess sich automatisch zusammenführen (Titel blinkt,
    Vibration, `fokusApp.timeUp()`/`setBusy()`).
  - `pomodoro.js?v=41`, `CACHE_NAME` auf `fokus-cache-v41`.
  - Geprüft in der echten Fenster-Huelle mit leerem Profil: 4-s-Timer starten
    → `busy=true`, Fenster schliessen → versteckt statt beendet, nach Ablauf
    wieder sichtbar mit Popup, nach Reset `busy=false`; `npm test` ok.
- Doku-Commit: Abschnitt als Phase 16 eingeordnet, Chronik, Zahlen und offene
  Punkte nachgeführt. Zusammen mit dem Merge gepusht nach `origin/main`.
- **Aufräumen** (nach Prüfung, dass alles in `main` ist): Worktrees
  `.claude/worktrees/agent-a3fd…` und `.claude/worktrees/popup-ablauf`
  entfernt; lokale Branches `agy--test`, `agy-test`, `app-windows-ios`,
  `worktree-agent-a3fd603009cb31500`, `feature/login`,
  `worktree-popup-ablauf` gelöscht; auf GitHub `hallmark-coral` und
  `worktree-popup-ablauf`. Doku-Commit gepusht nach `origin/main`.
- **`7104b6f`** – Version 1.1.0: Die installierte Windows-App war noch 1.0.0
  vom 8. November (ohne Live-Sync, Sperrbildschirm und alles danach).
  `npm run dist:win` → `release/Fokus Setup 1.1.0.exe`, still installiert
  (`/S`, pro Benutzer nach `%LOCALAPPDATA%\Programs\Fokus`) und gestartet.
  Die Daten bleiben erhalten (gleicher `app://`-Origin). README nennt die
  neuen Dateinamen.
- Doku-Commit: Chronik und Zahlen nachgeführt. Gepusht nach `origin/main`.

### Phase 17 – Live Activity für die iOS-App (9. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 10:48 | `5e17dc4` | Live Activity fuer die iOS-App, Mitteilung am Ende, Cloud-Build der .ipa | claude/app-website-next-steps | 13, +682 / −13 |
| 11:00 | `64c1382` | Dokumentation nachgefuehrt: Live Activity | claude/app-website-next-steps | Doku |
| 11:26 | `9211a3f` | Live Activity wie der Timer der Uhr-App: Ring, grosse Zeit, Pause- und Stopp-Knopf | claude/app-website-next-steps | 8, +309 / −124 |
| 11:35 | `ae2acfe` | Dokumentation nachgefuehrt: Live Activity mit Knoepfen | claude/app-website-next-steps | Doku |

- **`5e17dc4`** – Wunsch: Hört man Spotify, verdrängt die Musik die
  „Wiedergabe“-Karte des Timers vom Sperrbildschirm (davon gibt es auf dem
  iPhone nur eine). Der Timer soll wie der der Uhr-App eine eigene Zeile haben.
  Das geht nur nativ (ActivityKit), nicht in einer Webseite.
  - **Widget-Erweiterung** `ios/App/FokusWidget/` (neues Target, iOS 16.2+):
    Sperrbildschirm mit Symbol, Phase, „Endet um …“, grossem Countdown und
    Balken; Dynamic Island kompakt (Symbol + Zeit), erweitert (dazu Balken),
    minimal (Symbol). Countdown und Balken über `Text`/`ProgressView` mit
    `timerInterval` – iOS zählt selbst, die App darf schlafen. Ab dem Ende gilt
    die Anzeige als veraltet (`staleDate`) und zeigt „Zeit ist um!“. Pause:
    feste Restzeit; Überzeit: zählt aufwärts. Farben je Design.
  - **`FokusTimerAttributes.swift`** in `ios/App/Shared/`, in beiden Targets.
  - **`FokusTimerPlugin.swift`** (in `FokusViewController` angemeldet):
    `update` (startet oder ändert die Live Activity), `end`, `schedule`
    (lokale Mitteilung mit Ton genau am Ende, löscht die vorige),
    `requestPermission`. Aufrufe laufen streng nacheinander.
  - **`js/pomodoro.js`**: erkennt die iOS-App (`window.Capacitor`), nimmt dort
    `drawLive()` statt Media Session (keine stumme Wiedergabe mehr, Musik
    läuft weiter) und plant die Mitteilung mit `syncNativeNotify()`; der
    Schalter „Mitteilung im Hintergrund“ ist in der App jetzt nutzbar. Beim
    Start werden alte Live Activities beendet. Hinweistext „lock.hintApp“ in
    5 Sprachen. `CACHE_NAME` auf `fokus-cache-v42`.
  - **Xcode-Projekt** von Hand ergänzt (Target, Einbetten der Erweiterung,
    Abhängigkeit); App linkt ActivityKit schwach (läuft auch unter iOS 16);
    Version 1.1; `NSSupportsLiveActivities` in `Info.plist`.
  - **`.github/workflows/ios.yml`**: baut auf `macos-15` (npm ci, `ios:sync`
    mit pod install, `xcodebuild` ohne Signatur) und lädt `Fokus.ipa` als
    Artifact „Fokus-iOS“ hoch (30 Tage). Aufspielen mit Sideloadly (README).
  - Geprüft: JS-Seite in Electron mit vorgetäuschter iOS-Brücke (Start, Pause,
    Weiter, Skip schicken die richtigen `update`/`end`/`schedule`-Aufrufe);
    Cloud-Build Lauf 42596211962 grün in 2:40 min, `FokusWidget.appex` in der
    App; `npm test` ok. Auf einem echten iPhone noch nicht gesehen.
- Doku-Commit: Funktionsliste, Projektstruktur, Chronik, Zahlen, offene Punkte
  und README (Abschnitt iOS: Live Activity, Cloud-Build, Sideloadly)
  nachgeführt. Gepusht nach `origin/main`.
- **`9211a3f`** – Rückmeldung mit Screenshots vom Timer der Uhr-App: So soll
  es aussehen.
  - **Sperrbildschirm** jetzt einzeilig wie die Uhr-App: links runder
    Pause/Weiter-Knopf (Akzentfarbe) und ✕-Knopf, rechts Beschriftung
    („Fokus“, „Kurze Pause“ …) und grosse, dünne Zeit; dunkler Hintergrund.
    Überzeit zählt mit „+“ aufwärts, nach Ablauf steht „Zeit ist um!“ da.
  - **Dynamic Island**: kompakt links ein Ring, der sich leert, rechts die Zeit;
    erweitert Knöpfe links, Beschriftung und Zeit rechts; minimal der Ring.
  - **Knöpfe** (ab iOS 17, `Shared/FokusTimerIntents.swift`):
    `FokusPauseIntent` und `FokusStopIntent` (`LiveActivityIntent`, laufen im
    App-Prozess). Sie ändern Live Activity und Mitteilung selbst
    (`FokusTimerStore`) und merken sich die Aktion; `js/pomodoro.js` holt sie mit
    `takePending` ab (beim Zurückkommen und alle 2 s) und übernimmt Pause,
    Weiter oder Stopp (= Reset bzw. Überzeit beenden) – damit auch auf die
    anderen Geräte. Unter iOS 16 erscheint statt der Knöpfe ein Symbol.
  - `ContentState`: `remainingSec` und `total` statt Text/Fortschritt;
    Restzeit im Format der Uhr-App („4:58“). App linkt auch `AppIntents` schwach.
    `CACHE_NAME` auf `fokus-cache-v43`.
  - Geprüft: Knopf-Aktionen in Electron mit vorgetäuschter iOS-Brücke (Pause →
    Restzeit 600 s, Weiter → läuft mit neuer Endzeit, Stopp → zurückgesetzt und
    gespeichert); Cloud-Build Lauf 42600906847 grün; `npm test` ok.
- Doku-Commit: Chronik, Zahlen und offene Punkte nachgeführt. Gepusht nach
  `origin/main`.

### Phase 18 – Felder in beiden Designs gleich gross (11. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 11:19 | `a7d00ea` | Felder in beiden Designs gleich gross: Original uebernimmt Abstaende und Schriftgroessen von Coral | claude/field-size-consistency-320fcf | 8, +308 / −188 |
| 11:25 | `11906d4` | Dokumentation nachgefuehrt: Felder gleich gross | claude/field-size-consistency-320fcf | Doku |

- **`a7d00ea`** – Rückmeldung mit zwei Screenshots: Wechselt man das Design,
  sind die Felder verschieden gross (z.B. „Heute“ und „Zeiten einstellen“
  höher oder tiefer, „Deep Work“ zweizeilig). Grund: `pomodoro-original.css`
  und `pomodoro.css` (Coral) hatten je eigene Abstände, Schriftgrössen,
  Zeilenhöhen und Ränder.
  - **Gleiche Masse**: Das Original lädt jetzt auch `tokens.css` und
    `base.css` und übernimmt von Coral Regel für Regel alle Grössen
    (Innen-/Aussenabstände, Lücken, Breiten, Höhen, Schriftgrössen,
    Zeilenhöhen). Farben, Rundungen, Schatten und Schrift (Inter) bleiben.
  - **Ränder ohne Platzbedarf**: Rahmen von Feldern, Moduswahl, Umschalter
    oben und Stoppuhr-Feldern sind im Original jetzt `inset`-Schatten statt
    `border` (Coral hat dort keinen Rand) – gleich sichtbar, 0 px Platz.
  - **Kacheln** bei „Heute“ und in der Statistik: Coral trennt mit Linien,
    das Original zeigt Kacheln. Die Kachel ist jetzt ein `::before` hinter dem
    Inhalt; Abstände und (unsichtbare) Linien wie bei Coral.
  - **Schriftbreite**: Inter läuft breiter als General Sans. Mit leicht
    engerem Zeichenabstand (`-.025em` im Text, `-.03em` auf fetten Knöpfen,
    `-.035em` bei Zitaten) brechen Zeilen gleich um.
  - Für schmale Bildschirme die Coral-Regel für Moduswahl und Vorlagen auch
    im Original. `CACHE_NAME` auf `fokus-cache-v44`, `pomodoro-original.css?v=12`.
  - **Neues Werkzeug** `tools/compare-designs.js`: lädt Timer, To-do,
    Statistik und Zitate in beiden Designs (mit festem Zufall, damit dieselben
    Zitate kommen) und meldet jedes Feld, das in Breite, Höhe oder Lage
    abweicht. Optionen `--breite 390` (Handy), `--tief` (alle Elemente),
    `--shots <ordner>` (Screenshots).
  - Geprüft: Bei 1280 px Breite sind alle Felder auf allen vier Seiten in
    beiden Designs gleich gross und gleich platziert (vorher 52 Abweichungen);
    nur Knöpfe innerhalb der Felder sind 2–4 px schmaler/breiter. `npm test` ok.

  | | Original | Coral |
  | --- | --- | --- |
  | **Vorher** | ![Vorher Original](img/doku/felder-gleich/vorher-original.png) | ![Vorher Coral](img/doku/felder-gleich/vorher-coral.png) |
  | **Nachher** | ![Nachher Original](img/doku/felder-gleich/nachher-original.png) | ![Nachher Coral](img/doku/felder-gleich/nachher-coral.png) |

- Doku-Commit: Funktionsliste, Projektstruktur, Chronik mit Vorher/Nachher-
  Screenshots, Zahlen und offene Punkte nachgeführt. Nach dem Test durch
  Namir in `main` übernommen (Fast-Forward) und gepusht nach `origin/main`.

### Phase 19 – Timer und Stoppuhr maximieren, analoge Anzeige (11. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 11:38 | `d4d0204` | Timer und Stoppuhr maximierbar, analoge Anzeige als Zifferblatt | feature/uhren-maximieren-analog | 15, +234 / −30 |
| 11:45 | `05e71e3` | Dokumentation nachgefuehrt: Uhren maximieren und analog | feature/uhren-maximieren-analog | Doku |

- **`d4d0204`** – Wunsch: Timer und Stoppuhr sollen sich wie der Pomodoro
  maximieren lassen, und die Zeit soll man auch analog anzeigen können.
  - **Maximieren**: Jede Uhr hat oben rechts einen Knopf ⤢. „Nur Timer“ und
    Taste F gehen jetzt auf allen drei Reitern (vorher nur beim Pomodoro):
    bei Timer/Stoppuhr wird die laufende, sonst die erste Uhr maximiert (gibt
    es keine, wird eine angelegt). Maximiert stehen Name, Zeit, Knöpfe (und
    Runden) gross in der Mitte; Leertaste Start/Pause, R Reset, Esc/X beendet.
    Technisch: `setZen(on, clockId)` markiert das Feld mit `.zen-card`; die
    Vollbild-Regeln in beiden Design-Stylesheets gelten jetzt für `.zen-card`
    statt nur für das Pomodoro-Feld.
  - **Analog**: Knopf „Analog“ oben (und neben dem X in der Vollansicht),
    Taste A, gespeichert pro Gerät (`fokus_analog`). Zifferblatt als SVG
    (`analogFace()` in `js/pomodoro.js`) mit 60 Strichen und Zahlen 0–55.
    Pomodoro und Timer: Keil = verbleibende Minuten (eine Runde = 60 min),
    Sekundenzeiger = Restsekunden, beide laufen gegen 0. Stoppuhr und
    Pomodoro-Überzeit: Minuten- und Sekundenzeiger. Die Ziffern bleiben klein
    unter der Mitte. Ein Timer, der noch nicht gestartet ist, bleibt digital,
    damit man die Zeit eintippen kann.
  - Neues Stylesheet `style/uhren.css` für beide Designs (Farben aus den
    Design-Variablen) – die Feldgrössen bleiben in Original und Coral gleich
    (mit `tools/compare-designs.js` nachgemessen). Icon `img/analog.svg`.
    Texte in allen 5 Sprachen. `CACHE_NAME` auf `fokus-cache-v45`.
  - Geprüft in Electron, beide Designs, 1280 px und Handy (390 px): Maximieren
    per Knopf und per „Nur Timer“, Umschalten analog/digital, Esc; keine
    Fehler in der Konsole; `npm test` ok.

  | Vorher (Stoppuhr, kein „Nur Timer“) | Nachher: Stoppuhr analog |
  | --- | --- |
  | ![Vorher](img/doku/uhren-analog/vorher-stoppuhr.png) | ![Nachher Stoppuhr analog](img/doku/uhren-analog/nachher-stoppuhr-analog.png) |
  | **Stoppuhr maximiert** | **Pomodoro analog** |
  | ![Stoppuhr maximiert](img/doku/uhren-analog/nachher-stoppuhr-maximiert.png) | ![Pomodoro analog](img/doku/uhren-analog/nachher-pomodoro-analog.png) |
  | **Pomodoro maximiert, analog** | **Timer analog (Design Original)** |
  | ![Pomodoro maximiert](img/doku/uhren-analog/nachher-pomodoro-maximiert.png) | ![Timer analog Original](img/doku/uhren-analog/nachher-timer-analog-original.png) |
  | **Timer maximiert auf dem Handy** | |
  | ![Timer maximiert Handy](img/doku/uhren-analog/nachher-timer-maximiert-handy.png) | |

- Doku-Commit: Funktionsliste, Chronik mit Screenshots und Zahlen
  nachgeführt. Nach dem Test durch Namir in `main` übernommen (Fast-Forward)
  und gepusht nach `origin/main`.

### Phase 20 – Passwort und E-Mail ändern (11. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 12:19 | `8d1f221` | Passwort und E-Mail im Konto aenderbar | claude/password-email-change-ccd51b | 11, +188 / −7 |
| 12:25 | `2be2ccc` | Dokumentation nachgefuehrt: Passwort und E-Mail aendern | claude/password-email-change-ccd51b | Doku |
| 13:17 | `cf7b53b` | Konto: E-Mail und Passwort aendern als dezente Zeilen mit Icon | claude/password-email-change-ccd51b | 9, +37 / −11 |
| 13:20 | `0d8d90a` | Dokumentation nachgefuehrt: Konto-Zeilen | claude/password-email-change-ccd51b | Doku |
| 13:22 | `8b5383b` | Dokumentation nachgefuehrt: Push von Passwort und E-Mail aendern | main | Doku |

- **`8d1f221`** – Wunsch: Man soll sein Passwort und seine E-Mail-Adresse ändern können.
  - Im Konto-Fenster (angemeldet) gibt es zwei Zeilen „E-Mail ändern“ und
    „Passwort ändern“. Sie klappen je ein kleines Formular auf (immer nur eines).
  - **Passwort:** aktuelles Passwort, neues Passwort, Wiederholung. Stimmen die
    beiden neuen nicht überein oder ist das neue gleich dem alten, kommt eine
    Meldung, ohne den Server zu fragen.
  - **E-Mail:** neue Adresse und aktuelles Passwort. Supabase schickt einen
    Bestätigungslink an die neue Adresse (je nach Einstellung „Secure email
    change“ auch an die alte); erst danach gilt sie. Bis dahin bleibt man mit
    der alten angemeldet.
  - Beide Änderungen prüfen zuerst das aktuelle Passwort
    (`verifyPassword()` in `js/cloud.js`, per `signInWithPassword`), damit
    niemand an einem offenen Gerät das Konto übernehmen kann. Danach
    `client.auth.updateUser()`. Neue Fehlermeldungen (falsches Passwort,
    gleiches Passwort, gleiche Adresse, Neu-Anmeldung nötig) in allen 5 Sprachen.
  - CSS in beiden Design-Stylesheets gleich. `CACHE_NAME` auf `fokus-cache-v46`.
  - Geprüft: `npm test` ok; im Browser Auf- und Zuklappen und die Meldung bei
    ungleichen Passwörtern. Die eigentliche Änderung gegen Supabase ist noch
    nicht mit einem echten Konto durchgespielt.

  | Vorher (angemeldet) | Nachher: E-Mail ändern |
  | --- | --- |
  | ![Vorher](img/doku/konto-aendern/vorher-konto.png) | ![E-Mail ändern](img/doku/konto-aendern/nachher-email.png) |
  | **Passwort ändern** | **Nach dem Absenden (Design Original)** |
  | ![Passwort ändern](img/doku/konto-aendern/nachher-passwort.png) | ![Bestätigungsmail gesendet](img/doku/konto-aendern/nachher-email-gesendet.png) |
  | **Passwort ändern auf dem Handy** | |
  | ![Passwort ändern Handy](img/doku/konto-aendern/nachher-passwort-handy.png) | |

- Doku-Commit: Funktionsliste, Chronik mit Screenshots und Zahlen nachgeführt.
- **`cf7b53b`** – Rückmeldung: Die zwei Links sahen zu langweilig aus, es soll
  aber dezent bleiben. Jetzt eine kleine Liste wie in App-Einstellungen: zwei
  Zeilen in einem abgesetzten Kasten, links ein Icon (Brief, Schlüssel), rechts
  ein Pfeil, der sich beim Aufklappen nach unten dreht. Beim Überfahren und
  wenn offen färbt sich das Icon in der Akzentfarbe. Inline-SVG mit
  `currentColor`, gleiche Masse in beiden Designs. Die Trennlinie über dem
  Formular ist weggefallen. Screenshots oben neu erzeugt. `CACHE_NAME` auf
  `fokus-cache-v47`.
- Nach dem Test durch Namir in `main` übernommen (Fast-Forward) und gepusht
  nach `origin/main`.

### Phase 21 – README mit Animationen (11. November 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 15:20 | `9485c4e` | README mit animierten SVG-Grafiken aufgepeppt | claude/readme-animations-b6e314 | 11, +544 / −50 |
| 15:21 | `03f9ff6` | Dokumentation nachgefuehrt: README mit Animationen | claude/readme-animations-b6e314 | Doku |
| 15:22 | `cff1c47` | Dokumentation nachgefuehrt: Push von README mit Animationen | claude/readme-animations-b6e314 | Doku |
| 15:31 | `5266714` | README: Emojis entfernt, mehr Animationen | claude/readme-animations-2 | 17, +695 / −19 |
| 15:31 | `55d089d` | Dokumentation nachgefuehrt: README ohne Emojis, mehr Animationen | claude/readme-animations-2 | Doku |
| 15:32 | `b0377ef` | Dokumentation nachgefuehrt: Push von README ohne Emojis | claude/readme-animations-2 | Doku |

- **`9485c4e`** – Wunsch: Das README soll „richtig fancy“ werden, mit vielen Animationen.
  - GitHub erlaubt im README kein JavaScript und kein eigenes CSS. Animationen gehen
    nur über Bilder – darum sechs eigene SVGs in `img/readme/` mit CSS- und
    SMIL-Animationen in den Farben des Coral-Designs:
    - `hero.svg` – Banner: Titel mit wanderndem Glanz, Text, der sich selbst tippt,
      Stoppuhr-Ring, der sich leert und dabei Fokus → kurze Pause → lange Pause
      durchläuft, aufsteigende Funken.
    - `features.svg` – sechs Karten, die nacheinander einblenden, jede mit eigenem
      animiertem Icon (Ring, wachsende Balken, Haken, flackernde Flamme,
      Sync-Punkte, wechselnde Sprachkürzel).
    - `cycle.svg` – ein Pomodoro-Zyklus als Zeitleiste, ein Abspielkopf läuft durch.
    - `platforms.svg` – Browser, Windows-Fenster und iPhone (mit Live Activity)
      schweben, Countdown-Balken laufen.
    - `divider.svg` (Trennlinie mit Lichtpunkt) und `footer.svg` (Wellen).
  - Alle SVGs respektieren `prefers-reduced-motion`.
  - README neu gegliedert: Banner, Badges (shields.io), Funktionen als Grafik und
    aufklappbare Liste, Zyklus, Screenshots, Plattformen. Die technischen
    Abschnitte (Cloud-Sync, Windows, iOS, App-Icon) behalten ihre Überschrift,
    der Inhalt ist aufklappbar. Neu: Mermaid-Diagramm zum Sync-Ablauf und
    GitHub-Hinweisboxen.
  - Nur README und Bilder, keine App-Dateien – darum kein neuer `CACHE_NAME`.
  - Geprüft: README über die GitHub-Markdown-API gerendert und im Browser
    angesehen. Hinweisboxen und Mermaid rendert diese API nicht; sie sind erst
    auf github.com sichtbar.
- Doku-Commit `03f9ff6`: Phase 21 mit Screenshots, fehlender Eintrag `8b5383b`, Zahlen.
- Nach Freigabe durch Namir in `main` übernommen (Fast-Forward) und gepusht nach `origin/main`.
- **`5266714`** – Rückmeldung: Emojis raus, mehr Animationen.
  - Alle Emojis aus Überschriften, Liste und Tabelle entfernt (das ▶ bleibt, es ist
    der Knopf in der App).
  - Statt Markdown-Überschriften haben die Schaufenster-Abschnitte jetzt animierte
    Titel (`title-*.svg`): Nummer, Titel, der von der Mitte her aufgeht, wandernder
    Glanz, Unterstrich mit laufendem Punkt.
  - Neue Grafiken:
    - `stack.svg` – Laufband mit der verwendeten Technik.
    - `stats.svg` – Dashboard: Kennzahlen rollen wie ein Zählwerk auf ihren Wert,
      Balken wachsen, Trendlinie zeichnet sich, ein Rahmen fährt über die Wochen,
      Ring „Nach Fach“ baut sich Stück für Stück auf.
    - `sync.svg` – Handy, Supabase und Laptop: online fliegen Änderungen hin und
      her, offline sammelt das Handy sie in `pomo__dirty` und schickt sie danach.
    - `designs.svg` – App-Fenster wechselt fliessend zwischen Coral und Original,
      Schalter und App-Icon wechseln mit.
    - `shortcuts.svg` – Leertaste, R, N, F werden nacheinander gedrückt, die
      Mini-Anzeige zeigt die Wirkung.
    - `lockscreen.svg` – iPhone-Sperrbildschirm: Dynamic Island geht auf und zu,
      Live Activity zählt herunter.
  - Geprüft wie oben über die GitHub-Markdown-API und im Browser. Dabei zwei Fehler
    behoben: gleich benannte Keyframes im Zählwerk (falsche Ziffern) und schwarze
    Tasten vor dem ersten Drücken.

  | Nachher 2: Anfang | Statistik, Sync, Designs |
  | --- | --- |
  | ![Anfang](img/doku/readme/nachher2-readme-oben.jpg) | ![Statistik, Sync, Designs](img/doku/readme/nachher2-statistik-sync-designs.jpg) |
  | **Tasten und Sperrbildschirm** | |
  | ![Tasten und Sperrbildschirm](img/doku/readme/nachher2-tasten-sperrbildschirm.jpg) | |

- Doku-Commit `55d089d`: Abschnitt oben mit Screenshots, Zahlen.
- Nach Freigabe durch Namir in `main` übernommen (Fast-Forward) und gepusht nach `origin/main`.

  | Vorher | Nachher (Anfang) |
  | --- | --- |
  | ![Vorher](img/doku/readme/vorher-readme.jpg) | ![Nachher oben](img/doku/readme/nachher-readme-oben.jpg) |
  | **Funktionen und Zyklus** | **Screenshots und Plattformen** |
  | ![Funktionen](img/doku/readme/nachher-readme-funktionen.jpg) | ![Plattformen](img/doku/readme/nachher-readme-plattformen.jpg) |

### Phase 22 – Agenten-Team (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:26 | `e30afc3` | Agenten-Team und TODO.md eingerichtet | claude/project-thread-qs7qll | 7, +148 / −8 |
| 19:28 | `7365cb0` | Dokumentation nachgefuehrt: Push des Agenten-Teams | claude/project-thread-qs7qll | Doku |

- Wunsch: Ein Agenten-Team soll die App release-fertig machen und neue Funktionen bauen.
  - Vier Agents in `.claude/agents/`: `planer` (nur lesen, plant), `entwickler`
    (setzt um, kein Push, nichts löschen), `pruefer` (`npm test` und Review, ändert
    nichts), `doku` (nur `DOKUMENTATION.md`, `README.md`, `TODO.md`).
  - Ablauf pro Aufgabe: Planer → Entwickler → Prüfer → Doku. Fällt die Prüfung durch,
    korrigiert der Entwickler. Kein Rundenlimit; nach drei erfolglosen Runden wird der
    Lösungsweg gewechselt. Ein Commit pro Aufgabe, Push erst nach Freigabe.
  - `TODO.md` neu mit zehn Aufgaben: vier Pflichtpunkte vor dem Release (Konto löschen,
    Datenschutz und Impressum, Windows-Auto-Update, Barrierefreiheit) und sechs Funktionen
    (Dark Mode, Auto-Start, Hintergrundgeräusche, Wochenziel und Erfolge, Onboarding,
    CSV-Import). Jede Aufgabe läuft in einem eigenen Thread.
  - `.gitignore`: statt `.claude/` jetzt `.claude/*` mit Ausnahme `!.claude/agents/`,
    damit die Agent-Dateien im Repo landen.
  - Keine App-Dateien geändert – darum kein neuer `CACHE_NAME`.
  - Test in der Cloud (als root, ohne Bildschirm):
    `npm run build && xvfb-run -a npx electron --no-sandbox tools/smoke-test.js` – grün.
- Nach Freigabe durch Namir gepusht nach `origin/claude/project-thread-qs7qll` (nicht `main`),
  damit die Aufgaben-Threads darauf aufbauen können.

### Phase 23 – Konto in der App löschen (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:37 | `1adcede` | Konto in der App loeschen (Supabase-RPC delete_account) | claude/project-thread-u5e15p | 13, +244 / −23 |

- Warum: App-Store-Pflicht – wer in der App ein Konto anlegen kann, muss es dort auch
  löschen können (Apple-Richtlinie 5.1.1(v)). Aufgabe 1 aus `TODO.md`.
  - Konto-Modal hat neu „Konto löschen“: Passwort wird nochmals geprüft, danach ein
    Bestätigungsdialog mit der Option „lokale Daten behalten“.
  - Gelöscht wird über die RPC `public.delete_account()` (neue Datei
    `supabase/delete_account.sql`, `security definer`, leerer `search_path`, nur für
    `authenticated`): zuerst alle Zeilen in `user_data`, dann das Konto in `auth.users`.
    Hinweis in `supabase/schema.sql`, Abschnitt dazu in `supabase/ERD.md`.
  - Ohne „behalten“ werden alle `pomo_*`-Keys auf dem Gerät gelöscht und die App startet
    frisch; das Flag `cloud.wiping` verhindert, dass etwas zurückgeschrieben wird (z. B.
    durch die Überzeit). Mit „behalten“ bleiben die Daten lokal, nur der Abgleich endet.
  - Während der RPC pausieren die Uploads; schlägt das Löschen fehl, geht keine
    Änderung verloren. Fehlt die Funktion in Supabase, erscheint ein verständlicher
    Hinweis statt eines rohen Fehlers.
  - Texte in allen 5 Sprachen, Stil in beiden Designs (Coral und Original).
  - `CACHE_NAME` auf `fokus-cache-v48`.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer bestanden.
- Gepusht nach `origin/claude/project-thread-u5e15p` (nicht `main`).

### Phase 24 – Datenschutzerklärung und Impressum (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:47 | `c6b54ed` | Datenschutzerklaerung und Impressum als eigene Seite | claude/project-thread-1ieqwc | 13, +431 / −24 |

- Warum: Pflicht für den App Store (Datenschutz-URL) und nach DSGVO bzw. Schweizer DSG
  (Informationspflicht, Impressum). Aufgabe 2 aus `TODO.md`.
  - Neue Seite `pages/datenschutz.html`: Datenschutzerklärung und Impressum in fünf
    Sprachfassungen (je ein `article.legal`), angezeigt wird die gewählte Sprache;
    Deutsch ist massgeblich. Inhalt: lokale Daten (`localStorage`), optionales Konto
    mit Cloud-Sync über Supabase, Rechte der Nutzer, Konto löschen.
  - Persönliche Angaben als Platzhalter `[BITTE AUSFUELLEN]`: Name, Adresse,
    Kontakt-E-Mail, Serverregion von Supabase.
  - Verlinkt im Footer der Startseite, in der Seitenleiste (`pomodoro.html`) und im
    Konto-Dialog; neue i18n-Schlüssel `legal.link`, `legal.title`, `legal.back`.
  - Stil in `start.css` und `start-coral.css` (beide Designs).
  - `tools/build-app.mjs`: CSP und Entfernen der Service-Worker-Registrierung auch für
    die neue Seite; `sw.js`: Seite in `ASSETS`, `CACHE_NAME` auf `fokus-cache-v49`.
  - Smoke-Test prüft, dass die Seite lädt.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer bestanden nach einer
    Korrekturrunde.
- Gepusht nach `origin/claude/project-thread-1ieqwc` (nicht `main`).

### Phase 25 – Automatische Updates für Windows (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:54 | `a154237` | Windows-Auto-Update mit electron-updater ueber GitHub Releases | claude/project-thread-m5b5i4 | 7, +211 / −23 |

- Warum: Bisher mussten Windows-Nutzer jede neue Version selbst herunterladen und
  installieren. Aufgabe 3 aus `TODO.md`.
  - Neue Abhängigkeit `electron-updater` (^6.8.11).
  - `package.json`: `build.publish` auf GitHub (`Namir1234/Podomoro-Timer`,
    `releaseType: draft`). Dateinamen ohne Leerzeichen (`Fokus-Setup-${version}.exe`,
    `Fokus-${version}-portable.exe`), damit sie zu den Einträgen in `latest.yml`
    passen. Neues Skript `release:win` (`electron-builder --win --publish always`,
    braucht `GH_TOKEN`); `dist:win` lädt mit `--publish never` nichts hoch.
  - Neue Datei `electron/updater.js`: läuft nur in der gepackten, installierten
    Windows-App (NSIS), nicht in der portablen `.exe` und nicht beim Entwickeln.
    Erste Prüfung 10 s nach dem Start, danach alle 6 h; Download im Hintergrund;
    Fehler (offline, kein Release) nur in der Konsole. Danach Dialog „Update bereit“
    mit „Neu starten“ / „Später“, einmal pro Version. Läuft ein Timer, kommt kein
    Dialog – das Update wird beim Beenden installiert.
  - `electron/main.js` startet den Updater nach `createWindow`.
  - README: neue Dateinamen, Update-Verhalten und Ablauf für ein Release.
  - Keine Web-Dateien geändert – darum kein neuer `CACHE_NAME`. Kein Release erstellt.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer bestanden.
- Gepusht nach `origin/claude/project-thread-m5b5i4` (nicht `main`).

### Phase 26 – Barrierefreiheit (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 20:10 | `b7ddbd4` | Barrierefreiheit: Labels, Tastatur, Fokus, Kontrast, Ansagen | claude/project-thread-8qzh2l | 15, +364 / −96 |

- Warum: Die App soll auch mit Tastatur und Screenreader bedienbar und gut lesbar sein
  (WCAG, App-Store-Prüfung). Aufgabe 4 aus `TODO.md`.
  - Kontrast im Original-Design: neue Variable `--accent-text` (`#86a861`) für Text in
    Akzentfarbe; `--on-accent` (Text auf Akzentflächen) wird per `setOnAccent` je nach
    Helligkeit der Akzentfarbe auf Weiss oder `#1b2119` gesetzt.
  - Fokusrahmen (`:focus-visible`) für Schalter im Original-Design, Eingabefelder,
    `clock-set-val` und die Startseite.
  - `prefers-reduced-motion` jetzt auch auf Startseite und Datenschutz-Seite.
  - Screenreader: Live-Region `#srLive` sagt nur Start, Pause und Phasenwechsel an
    (nicht jede Sekunde). `aria-pressed` für Umschalter, `aria-current` im Menü,
    Gruppenlabels; Knöpfe in Listen tragen den Namen des Eintrags (z. B. „To-do … löschen“).
  - Uhr-Reiter Pomodoro/Timer/Stoppuhr als `tablist` mit Pfeiltasten (roving tabindex,
    `tabpanel`); Tagesziel als `progressbar`.
  - Dialoge über `openModal`/`closeModal`: Fokusfalle, Esc, Fokus geht zurück zum
    auslösenden Knopf. Mobile Schublade ist geschlossen `inert`.
  - Sprunglink „Zum Inhalt“ auf allen drei Seiten (Start, Timer, Datenschutz).
  - 11 neue i18n-Schlüssel `a11y.*` in allen 5 Sprachen.
  - `CACHE_NAME` auf `fokus-cache-v50`.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer bestanden.
- Gepusht nach `origin/claude/project-thread-8qzh2l` (nicht `main`).

### Phase 27 – Dunkelmodus (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 20:26 | `c167569` | Dunkelmodus: Hell/Dunkel/System fuer beide Designs | claude/project-thread-yf6fr2 | 19, +375 / −68 |

- Warum: Bisher gab es nur dunkle Oberflächen; viele Nutzer arbeiten tagsüber lieber
  hell oder wollen, dass die App der Systemeinstellung folgt. Aufgabe 5 aus `TODO.md`.
  - Neue Einstellung `pomo_theme` („system“ / „light“ / „dark“, Standard „system“),
    nur pro Gerät: in `js/cloud.js` bei `DEVICE_ONLY`, also nicht im Cloud-Sync.
  - `js/design-boot.js` setzt das Theme (`data-theme`, `color-scheme`, Meta-Farbe) noch
    vor dem ersten Rendern – kein helles/dunkles Aufblitzen. Ein `matchMedia`-Listener
    schaltet bei „System“ mit, wenn das Gerät wechselt; Event `themechange`.
  - Helle Farb-Blöcke `:root[data-theme="light"]` für Coral (`style/tokens.css`) und
    Original (`style/pomodoro-original.css`, `style/start.css`); feste Farben (Hover-Weiss,
    Warn-/Fehlerfarben) über Variablen. Die weissen SVG-Icons werden im hellen Modus per
    `filter` dunkel gefärbt. Text-Kontraste im hellen Modus mindestens 4.5:1.
  - Umschalter „Darstellung“ in der Seitenleiste (neues Icon `img/theme.svg`) sowie auf
    Start- und Datenschutzseite; Sprache, Design und Darstellung nutzen jetzt ein
    gemeinsames Auswahlmenü (`openChoiceMenu` in `js/i18n.js`). Neue Texte in allen
    5 Sprachen.
  - Windows-App: `nativeTheme.themeSource` folgt der Wahl (IPC `fokus-theme`, in
    `preload.js` `setTheme`), damit Fensterrahmen und Dialoge passen.
  - Fix Nebenbefund: Die Pausenfarbe `--break` greift jetzt – `applyWarmth` setzt
    `--accent` in der Pause nicht mehr inline und überschreibt sie damit nicht mehr.
  - `CACHE_NAME` auf `fokus-cache-v51`.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer bestanden.
- Gepusht nach `origin/claude/project-thread-yf6fr2` (nicht `main`).

### Phase 28 – Nächste Phase automatisch starten (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 20:33 | `fbd8214` | Naechste Phase automatisch starten (Pause/Fokus getrennt) | claude/project-thread-f5y4rl | 6, +80 / −6 |

- Warum: Bisher musste man nach jeder Phase das Popup schliessen und die nächste Phase
  selbst starten. Wer durcharbeiten will, soll das abschalten können – getrennt für
  Pausen und Fokus. Aufgabe 6 aus `TODO.md`.
  - Zwei neue Schalter in den Einstellungen (`pages/pomodoro.html`): „Pausen automatisch
    starten“ (`setAutoBreak`) und „Fokus automatisch starten“ (`setAutoFocus`). Gespeichert
    in `pomo_settings.autoBreak` / `autoFocus`, Standard aus, synchronisiert mit der Cloud.
  - `finish()` in `js/pomodoro.js`: Ist der Schalter für die nächste Phase an (kurze bzw.
    lange Pause nach derselben Regel wie `afterFocus`), startet sie sofort – ohne Popup
    „Zeit ist um!“ und ohne Überzeit, mit Ton und Screenreader-Ansage. Die neue Endzeit
    rechnet ab dem alten Ende (`since`), nicht ab „jetzt“: So bleiben Hintergrund-Tabs
    (gedrosselte Timer) und mehrere Geräte auf derselben Endzeit.
  - War die App länger weg als die nächste Phase dauert, bleibt es beim bisherigen
    Verhalten (Popup und Überzeit bzw. nach 60 min direkt zur nächsten Phase).
  - Ist das Fenster versteckt oder ohne Fokus, kommt eine Systemmitteilung mit dem
    bisherigen Text und „Weiter geht’s automatisch.“; kein Modal.
  - 3 neue i18n-Schlüssel (`toggle.autoBreak`, `toggle.autoFocus`, `done.autoNext`) in
    allen 5 Sprachen.
  - `CACHE_NAME` auf `fokus-cache-v52`.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün; Browsertest (Playwright) aller
    Fälle – beide aus, nur Pause, nur Fokus, beide an mit langer Pause, App war weg –
    grün. Prüfer bestanden.
- Gepusht nach `origin/claude/project-thread-f5y4rl` (nicht `main`).

### Phase 29 – Hintergrundgeräusche (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 21:26 | `f498afe` | Hintergrundgeraeusche in der Fokuszeit | claude/project-thread-z0g5x9 | 11, +326 / −6 |

- Warum: Ruhigeres Fokussieren mit einem gleichmässigen Hintergrundklang – ohne fremde
  Audiodateien und deren Lizenzen. Aufgabe 7 aus `TODO.md`.
  - Alle Klänge entstehen per Web Audio in `js/pomodoro.js`: **Regen** (Pink-Rauschen,
    Hochpass 400 Hz / Tiefpass 6 kHz), **Café** (Brown-Rauschen, Bandpass, langsames
    An-/Abschwellen), **weisses Rauschen** und **Ticken** (1-s-Loop).
  - Einstellungen (`pages/pomodoro.html`, Karte Timer nach „Ton am Ende“): Auswahl
    `#setNoise` (Aus + 4 Klänge), Lautstärkeregler und Knopf zum Vorhören (4 s).
    Gespeichert als `noise` / `noiseVol` in `pomo_settings` (ältere Stände bleiben
    kompatibel), Cloud-Sync über die bestehenden Einstellungen.
  - Läuft nur, solange die Fokusphase läuft; in Pausen, bei Pause/Stopp und in der
    Überzeit ist es still.
  - Barrierefreiheit: Labels, `aria-valuetext` am Regler, `aria-pressed` am Vorhören-Knopf.
    Styling für beide Designs in Hell und Dunkel (`style/pomodoro.css`,
    `style/pomodoro-original.css`). Neue Texte in allen 5 Sprachen (`js/i18n.js`).
  - Smoke-Test (`tools/smoke-test.js`, `tools/smoke-preload.js`) prüft die 5 Optionen in
    `#setNoise`.
  - `CACHE_NAME` auf `fokus-cache-v53`.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer bestanden.

### Phase 30 – Wochenziel und Abzeichen (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 21:35 | `c7ef702` | Wochenziel und Abzeichen (Erfolge) | claude/project-thread-6cejkj | 13, +319 / −26 |

- Warum: Neben dem Tagesziel fehlte ein längerfristiges Ziel, und erreichte Meilensteine
  waren nirgends sichtbar. Wochenziel und Abzeichen sollen dranbleiben belohnen.
  Aufgabe 8 aus `TODO.md`.
  - **Wochenziel:** neue Einstellung `settings.weekGoal` (Standard 20, erlaubt 1–100),
    Woche beginnt am Montag; gespeichert in `pomo_settings` und damit im Cloud-Sync.
    Anzeige unter dem Tagesziel mit Fortschrittsbalken (`#weekGoalBar`).
  - **Abzeichen:** 9 Stück – erste Session, 10/50/100/500 Pomodoros, bester Streak
    3/7/30 Tage, Wochenziel (je) erreicht. Neue Karte `stats-badges` in der Statistik
    mit Zähler und Raster (gesperrte Abzeichen abgeblendet, Status für Screenreader).
    Rein lokal aus `pomo_sessions` berechnet, nichts Zusätzliches gespeichert.
  - Ein neu freigeschaltetes Abzeichen erscheint als kurze Einblendung (Toast) mit
    Screenreader-Ansage – nur bei echtem Abschluss einer Session, nicht beim Laden oder Sync.
  - `announce()` hängt gleichzeitige Ansagen jetzt an, statt die frühere zu verwerfen
    (Prüfer-Mangel aus Runde 1: die Abzeichen-Ansage ging neben der Phasen-Ansage verloren).
  - Aufgeräumt: gemeinsame Helfer `sumFor`, `calcStreak` und `weekStartKey` statt
    doppeltem Code in Statistik und „Heute“.
  - Neue Texte in allen 5 Sprachen (`js/i18n.js`), Styling für beide Designs
    (`style/pomodoro.css`, `style/pomodoro-original.css`).
  - Smoke-Test (`tools/smoke-test.js`, `tools/smoke-preload.js`) prüft das Abzeichen-Raster
    und `#weekGoalBar`.
  - `CACHE_NAME` auf `fokus-cache-v54`.
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün. Prüfer: Runde 1 durchgefallen
    (Ansage ging verloren), Runde 2 bestanden.
- Gepusht nach `origin/claude/project-thread-6cejkj` (nicht `main`).

### Phase 31 – Einführung beim ersten Start (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 21:55 | `5ee50b0` | Einfuehrung beim ersten Start | claude/project-thread-hy40g0 | 16, +305 / −14 |

- Warum: Neue Nutzer sahen ohne Erklärung direkt die volle Oberfläche; dass sich Felder
  anpassen und anordnen lassen und dass es Sync mit Konto gibt, war kaum zu entdecken.
  Aufgabe 9 aus `TODO.md`.
  - **Dialog `#onbModal`** mit 3 Schritten: Pomodoro-Prinzip, Layout bearbeiten („Felder
    anpassen“/„Felder anordnen“), Sync und Konto. Erscheint beim ersten Start; Pfeiltasten
    blättern, „Überspringen“, Esc oder Klick auf den Hintergrund schliessen ihn.
  - Erneut aufrufbar über den neuen Knopf „Einführung“ (`#onbBtn`) in der Seitenleiste.
  - Gemerkt in `pomo_onboarded`, gerätelokal (in `js/cloud.js` bei `DEVICE_ONLY`).
  - Barrierefrei: `role="dialog"`, `aria-modal`, Fokusfalle über `modalStack`,
    Live-Region `#onbLive` für den Schrittwechsel, Fokus-Rückgabe beim Schliessen; Esc wirkt
    nur, wenn der Dialog zuoberst liegt.
  - Beide Designs, Dunkelmodus über die bestehenden Farbvariablen; Animation nur ohne
    `prefers-reduced-motion`.
  - 13 neue Texte in allen 5 Sprachen (`js/i18n.js`).
  - Smoke-Test prüft die Einführung (offen, Rolle, 3 Schritte, Überspringen, gemerkt);
    `tools/screenshots.js` und `tools/compare-designs.js` setzen `pomo_onboarded`, damit der
    Dialog nicht in Screenshots/Vergleichen auftaucht.
  - `CACHE_NAME` auf `fokus-cache-v55`; `?v=` erhöht (`i18n.js` 21, `pomodoro.js` 49,
    `pomodoro.css` 39, `pomodoro-original.css` 20).
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer Runde 1 bestanden.
- Gepusht nach `origin/claude/project-thread-hy40g0` (nicht `main`).

### Phase 32 – CSV-Import der Statistik (10. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 22:01 | b466356 | CSV-Import der Statistik | claude/project-thread-1ftvkv | 11, +349 / −15 |
| 22:03 | cc2f95a | Doku: Hash b466356 nachgetragen | claude/project-thread-1ftvkv | 1, +4 / −3 |

- Warum: Die Statistik liess sich als CSV exportieren, aber nicht wieder einlesen – ein
  Backup konnte man nicht wiederherstellen und Daten nicht auf ein Gerät ohne Konto
  übertragen. Aufgabe 10 aus `TODO.md`.
  - **Knopf „CSV importieren“** (`#importBtn`) neben dem Export, öffnet die Dateiauswahl;
    Dateien über 5 MB werden abgelehnt.
  - **Parser `parseStatsCsv`:** Semikolon oder Komma als Trenner, BOM, Anführungszeichen,
    Excel-Schutz (vorangestelltes `'`) wird rückgängig gemacht, Zahlen mit Komma oder Punkt,
    Datum als ISO, `dd.mm.yyyy` oder `dd/mm/yyyy`. Kopfzeile und Art (Fokus/Pause …) werden
    in allen 5 Sprachen erkannt; „Ohne Fach“ in jeder Sprache wird zu `NO_SUBJECT`.
  - **`planImport`:** überspringt Duplikate (gleiche Art, Tag, Minute und Dauer – auch
    innerhalb der Datei) und vergibt eindeutige `ts`, weil der Cloud-Merge über `ts` läuft.
  - **Vorschau-Dialog `#importModal`** zeigt vor dem Speichern, wie viele Einträge neu,
    doppelt und ungültig sind; barrierefrei wie die übrigen Dialoge. Nach dem Bestätigen:
    speichern, Cloud-Sync, Statistik neu zeichnen, Screenreader-Ansage und ggf. neu
    freigeschaltete Abzeichen.
  - 10 neue Texte in allen 5 Sprachen (`js/i18n.js`).
  - Smoke-Test (`tools/smoke-test.js`, `tools/smoke-preload.js`) prüft den Import.
  - `CACHE_NAME` auf `fokus-cache-v56`; `?v=` erhöht (`i18n.js` 22 auf allen 3 Seiten,
    `pomodoro.js` 50).
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün, Prüfer Runde 1 bestanden.
- Gepusht nach `origin/claude/project-thread-1ftvkv` (nicht `main`).

### Phase 33 – Aufgaben 4 bis 10 nach `main` (10./11. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 22:05 | c7a1358 | Merge pull request #1 (Setup + Aufgaben 1–3) | main | Merge |
| 06:50 | 3dc2031 | Merge `origin/main` in den Arbeits-Branch | claude/project-thread-vr7ci8 | Merge, keine Inhaltsänderung |
| 06:55 | 0773519 | Doku: Aufgaben 4 bis 10 nach main | claude/project-thread-vr7ci8 | 1 |
| 06:58 | a52b329 | Merge pull request #4 | main | Merge |

- Warum: Pull Request #1 hatte nur Setup und Aufgaben 1–3 nach `main` gebracht. Die
  Aufgaben 4–10 (Barrierefreiheit, Dunkelmodus, Auto-Start, Hintergrundgeräusche,
  Wochenziel/Abzeichen, Einführung, CSV-Import) lagen noch auf
  `claude/project-thread-1ftvkv`. Namir: „mach du das alles“ – PR öffnen und mergen.
  - `origin/main` in den Branch gemergt (konfliktfrei, nur der Merge-Commit von PR #1 fehlte).
  - Test: `npm test` (Build + Electron-Smoke-Test) – grün.
- Gepusht nach `origin/claude/project-thread-vr7ci8`, per Pull Request nach `main` gemergt.

### Phase 34 – Weniger „generiert“ wirken (11. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 07:08 | 6decea0 | Felder anpassen oben entfernt, Texte entschlackt | claude/project-thread-bv7pqe | 7, +121 / −172 |
| 07:12 | 59243fe | Doku: Phase 34 | claude/project-thread-bv7pqe | 1, +37 / −4 |
| 07:11 | 2025722 | Merge pull request #5 | main | Merge |

- Warum: Namir wollte „Felder anpassen“ nur noch im Seitenmenü und fand die vielen
  kleinen Erklärtexte typisch für KI-generierte Apps. Recherche zu „AI Slop“ (u. a.
  Erklärtexte, die nur wiederholen, was die Oberfläche schon zeigt; Gedankenstriche als
  Satzverbinder; Floskeln wie „ohne auszubrennen“; Parallel-Überschriften wie „Deine
  Daten, auf jedem Gerät“; Ausrufezeichen in leeren Zuständen).
  - Kopfleiste: Knopf „Felder anpassen“ (`timerLayoutToggleBtn`) samt Keys `top.adjust`,
    `top.adjustTitle`, `top.done` entfernt. Layout-Modus nur noch über „Felder anordnen“
    im Seitenmenü, Beenden über „Fertig“ in der Layout-Leiste.
  - Karte „Zeiten einstellen“: Tastenkürzel-Zeile (`keys.hint`) und Ablauf-Zeile
    (`cycle`, `#cycleHint`, `fmtDur`) entfernt. Kürzel stehen jetzt als Tooltip
    (`keys.start`, `keys.reset`, `keys.skip`, `zen.title` mit F) und als
    `aria-keyshortcuts` an den Knöpfen.
  - Hintergrundgeräusch: Hinweis „Läuft nur während der Fokuszeit“ entfernt, dafür
    Beschriftung „Geräusch beim Fokus“. Sperrbildschirm-Hinweis auf „Hält dafür andere
    Musik an.“ gekürzt, in der iOS-App ganz ausgeblendet (`lock.hintApp` entfernt).
  - „Menü anpassen“: Hinweiszeile (`menuEdit.hint`) entfernt.
  - Gedankenstriche in UI-Texten durch Punkt, Komma oder Doppelpunkt ersetzt (Zitate und
    Fenstertitel unverändert). Startseite: Tagline und Einleitung kürzer, Einführung
    Schritt 2/3 neu betitelt („Felder anordnen“, „Konto (optional)“), „Noch keine Daten.“
    ohne Aufforderung. Alles in DE/EN/FR/IT/HU.
  - `CACHE_NAME` auf `fokus-cache-v57`.
  - Test: `npm test` (Build + Electron-Smoke-Test) grün; Layout-Modus über das
    Seitenmenü per Playwright geprüft.
- Gepusht nach `origin/claude/project-thread-bv7pqe`, per Pull Request #5 nach `main` gemergt.

### Phase 35 – Schrift und Oberfläche grösser (11. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 07:23 | d028d06 | Schrift und Oberflaeche groesser, Statistik nicht mehr verkleinert | claude/project-thread-bmwluw | 9, +39 / −26 |
| 07:23 | ea3b1cf | Doku: Phase 35 | claude/project-thread-bmwluw | 1, +34 / −4 |
| 07:29 | f65cbc6 | Scrollen statt abschneiden, Diagramm am Handy, Fach-Spalte fix | claude/project-thread-bmwluw | 4, +23 / −17 |
| 07:31 | 74131d3 | Doku: Phase 35 nachgefuehrt | claude/project-thread-bmwluw | 1, +12 / −4 |
| 07:33 | fe95381 | Fach-Spalte schrumpft in schmalen Feldern | claude/project-thread-bmwluw | 5, +11 / −8 |
| 07:35 | cb648e7 | Doku: Hashes nachgetragen | claude/project-thread-bmwluw | 1, +5 / −4 |
| 08:05 | f429656 | Doppelte Handy-Regel fuer Modus-Knoepfe entfernt | claude/project-thread-bmwluw | 4 |
| 08:07 | 5e2abc6 | Merge pull request #6 | main | Merge |

- Warum: Namir fand die Windows-App viel zu klein (Statistik-Seite mit winziger Schrift).
  Ursache: Die Statistik wurde wie die Timer-Seite auf einen Bildschirm eingepasst und
  dafür per CSS `zoom` bis auf 45 % verkleinert (`FREE_FIT_MIN`). Dazu kamen kleine
  Grundgrössen (Kleintext 12px, Beschriftungen 14px, Diagramm-Beschriftung 10px) und
  eine Feld-Verkleinerung bis 50 % (`CARD_ZOOM_MIN`).
  - Statistik wird nicht mehr verkleinert, sondern scrollt. Timer-Seite höchstens auf 0,8
    (`FREE_FIT_MIN` je Raster). Felder schrumpfen höchstens auf 0,85, nur das Timer-Feld
    mit fester Grösse auf 0,65 (`CARD_ZOOM_MIN_TIMER`).
  - `tokens.css`: Kleintext 13px, Beschriftungen 15px, Überschriften etwas grösser. Gilt
    für beide Designs. Feste Kleinwerte (Diagramm `.62rem`, Seiten-Plakette, To-do-Fokus,
    Sprachmenü) auf die Tokens umgestellt.
  - Nebenbei: „Nach Fach“ bricht die Minuten nicht mehr um; Modus-Knöpfe auf schmalen
    Handys etwas schmaler; im Design Original überdeckten sich die Statistik-Felder, weil
    das Raster nicht neu gemessen wurde, wenn beim Seitenwechsel Schriftschnitte
    nachgeladen wurden (`freeRender` misst jetzt nach `document.fonts.ready` erneut).
  - Geprüft per Screenshots in beiden Designs: Timer, Timer/Stoppuhr, To-do, Statistik,
    Zitate, Seitenmenü, Sprach- und Darstellungsmenü, Menü anpassen, Einführung, Felder
    anordnen, Konto, Handy-Ansicht.
  - `CACHE_NAME` auf `fokus-cache-v58`.
  - Test: `npm test` (Build + Electron-Smoke-Test) grün.
  - Nach dem Review (f65cbc6): Timer- und Statistik-Seite hatten am Desktop `overflow: hidden`,
    passte etwas nicht, wurde es abgeschnitten. `main` scrollt jetzt (`overflow: hidden auto`),
    `#timer.active` schneidet nicht mehr ab. Dichtes Diagramm (12 Wochen/Monate) auf Handys
    unter 480px mit 11px-Beschriftung und `min-width: 0`, damit es nicht breiter als das Feld
    wird. Minuten-Spalte bei „Nach Fach“ wieder feste Breite (5em), damit alle Balken gleich
    enden. `CACHE_NAME` auf `fokus-cache-v59`.
  - Danach: Fachname schrumpft in sehr schmalen Statistik-Feldern (`flex: 0 1 8.5em`, Rest
    mit „…“), damit die Zeile nicht übers Feld hinausragt. `CACHE_NAME` auf `fokus-cache-v60`.
  - Die 480px-Regel für die Modus-Knöpfe wiederholte nur die 720px-Regel und ist entfernt
    (die Knöpfe passen bei 390px Breite auch so ins Feld). `CACHE_NAME` auf `fokus-cache-v61`.
- Gepusht nach `origin/claude/project-thread-bmwluw`, per Pull Request #6 nach `main` gemergt (5e2abc6).

### Phase 36 – Store-Paket für den Microsoft Store (11. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:02 | ac413ac | Store-Paket fuer den Microsoft Store (AppX) | claude/project-thread-gjyn99 | 31, +155 / −16 |
| 19:31 | 3d33803 | Store-Identitaet aus dem Partner Center eingetragen | claude/project-thread-gjyn99 | 2, +13 / −10 |
| 19:47 | 82cb329 | README: Hinweis zu makeappx beim Store-Build | claude/project-thread-gjyn99 | 2, +12 / −4 |
| 23.12. 20:32 | 859ac8b | Datenschutz und Impressum mit echten Angaben | claude/project-thread-gjyn99 | 3, +33 / −28 |
| 23.12. 20:34 | 95fa3f4 | Merge pull request #7 | main | Merge |

- Warum: Namir will die Windows-App kostenlos im Microsoft Store anbieten. Als
  MSIX/AppX-Paket signiert und hostet der Store die App gratis, ein eigenes
  Code-Signing-Zertifikat ist nicht nötig.
  - `package.json`: neues Skript `npm run dist:store` (baut `release/Fokus-Store-<version>.appx`,
    nur auf Windows) und Abschnitt `build.appx` (Anzeigename, Hintergrundfarbe `#1b2119`,
    Sprachen DE/EN/FR/IT/HU). `identityName`, `publisher` und `publisherDisplayName` sind
    Platzhalter (`BITTE-AUSFUELLEN`), die Namir aus dem Partner Center einträgt.
  - `tools/check-store.js`: bricht `dist:store` ab, solange Platzhalter drinstehen oder
    `publisher` nicht mit `CN=` beginnt.
  - `tools/render-icons.js` rendert jetzt auch die Store-Kacheln nach `build/appx/`
    (Store-Logo, 44, 71, 150, 310, breite Kachel 310×150, Startbild 620×300, je 100 % und
    200 %, Taskleisten-Icon in 16–256 px). `buildResources` zeigt auf `build/`.
  - `electron/updater.js`: In der Store-Version (`process.windowsStore`) startet der
    GitHub-Updater nicht, Updates kommen über den Store. Installer und portable `.exe`
    bleiben unverändert.
  - README: Abschnitt „Microsoft Store“ mit den Schritten im Partner Center.
  - Test: `npm test` (Build + Electron-Smoke-Test) grün. Die Konfiguration lädt
    electron-builder fehlerfrei; das `.appx` selbst lässt sich nur unter Windows bauen
    und ist dort noch nicht gebaut.
  - Danach: App im Partner Center als „Fokus Pomodoro“ reserviert (Store-ID 9P3C2ZZGL2X8).
    `build.appx` enthält jetzt die echte Identität (`NamirAlGorani.FokusPomodoro`, Publisher
    `CN=A27D7C4D-…`, Anzeigename „Namir Al Gorani“), `displayName` ist „Fokus Pomodoro“.
  - Erster Store-Build auf Namirs Windows-PC erfolgreich (`Fokus-Store-1.1.0.appx`, 140 MB,
    Manifest geprüft). Das von electron-builder geladene `makeappx` startete dort nicht
    (Side-by-Side-Fehler); mit `ELECTRON_BUILDER_WINDOWS_KITS_PATH` auf das installierte
    Windows SDK 10.0.26100 ging es. Hinweis in der README.
  - Im Partner Center (11.12.) ausgefüllt: Preise (kostenlos), Eigenschaften (Produktivität,
    Datenschutz-URL), Altersfreigabe (USK 0 / PEGI 3), Paket hochgeladen (`runFullTrust`
    begründet), Store-Einträge in DE/EN/FR/IT/HU mit Screenshot. Noch nicht eingereicht.
  - 23.12.: `pages/datenschutz.html` mit echten Angaben in allen fünf Sprachen (Name,
    Adresse in Bülach, Kontakt-E-Mail, Supabase-Region Nordeuropa/Stockholm `eu-north-1`).
    `CACHE_NAME` auf `fokus-cache-v62`.

### Phase 37 – Zitate-Menü entfernt (25. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 12:59 | 75d067e | Menue mit den Zitaten entfernt | claude/project-thread-qoul5f | 15, +55 / −488 |
| 19:36 | edfcddf | Zitat-Karte auf der Timer-Seite entfernt | claude/project-thread-qoul5f | 9, +16 / −155 |
| 19:39 | 3cccafe | main eingefuehrt (Pull Request #9) | claude/project-thread-qoul5f | Merge |
| 19:40 | 33cd1ff | main eingefuehrt (Pull Request #10) | claude/project-thread-qoul5f | Merge |
| 19:41 | fa1abaf | Merge pull request #8 | main | Merge |

- Warum: Namir will das Menü mit den Zitaten nicht mehr in der App.
  - Menüpunkt „Zitate“ und die ganze Seite dahinter entfernt (Allgemein, Mönche,
    Revolutionäre, Favoriten, eigene Zitate hinzufügen), samt Code, Stilen in beiden
    Designs, Übersetzungen in allen fünf Sprachen und `img/quote.svg`.
  - Danach auf Wunsch auch die Zitat-Karte „Zum Fokussieren“ auf der Timer-Seite entfernt,
    samt allen Zitaten in `js/pomodoro.js`. „Heute“ reicht im Standard-Layout jetzt bis unten;
    wer „Heute“ selbst verschoben hat, behält seine Position. `CACHE_NAME` auf `fokus-cache-v64`.
  - Geblieben: das Zitat auf der Startseite.
  - Gespeicherte Daten (`pomo_favs`, `pomo_custom_quotes`) werden nicht gelöscht, aber
    nicht mehr angezeigt. Ein gespeichertes Menü
    mit dem alten Punkt wird beim Laden bereinigt.
  - `tools/screenshots.js`: Sprache wird jetzt richtig gesetzt (vorher kam die Systemsprache).
    Screenshots neu erzeugt. `CACHE_NAME` auf `fokus-cache-v63`.
  - Test: Build + Electron-Smoke-Test grün (3 Menüpunkte), altes Menü mit „Zitate“ in beiden
    Designs geprüft.
  - Beim Einführen von `main` die `?v=`-Nummern der geänderten Dateien und `CACHE_NAME`
    (`fokus-cache-v66`) hochgezählt. `tools/layout-test.js` zieht jetzt „Heute“ statt der
    entfernten Zitat-Karte.
  - Gepusht nach `origin/claude/project-thread-qoul5f`.

### Phase 38 – Impressum im Seitenmenü nicht mehr abgeschnitten (25. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 13:02 | ff7db00 | Impressum im Menue nicht mehr abgeschnitten | claude/project-thread-xuy7r5 | 5, +43 / −21 |
| 19:36 | 2602260 | Merge pull request #9 | main | Merge |

- Warum: „Datenschutz & Impressum“ war seit der grösseren Schrift (Phase 35) breiter als
  das Seitenmenü und wurde rechts abgeschnitten.
  - Beide Designs: Das aufgeklappte Menü ist jetzt so breit wie sein längster Eintrag
    (`max-content` statt fest 230/232 px), in jeder Sprache. Zugeklappt bleiben es 76 px.
  - Handy: höchstens 82 % der Bildschirmbreite, zu lange Einträge brechen um.
  - In niedrigen Fenstern (unter ca. 690 px) war der Eintrag unten gar nicht erreichbar.
    Das Menü lässt sich jetzt scrollen.
  - `CACHE_NAME` auf `fokus-cache-v64` (v63 nutzt Pull Request #8).
  - Test: Build + Electron-Smoke-Test grün; Menü in beiden Designs, fünf Sprachen und vier
    Fenstergrössen nachgemessen.
  - Gepusht nach `origin/claude/project-thread-xuy7r5`.

### Phase 39 – Felder anordnen getestet und repariert (25. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 13:11 | 516987a | Felder anordnen: Fehler beim Ziehen und Speichern behoben | claude/project-thread-47fmh2 | 7, +324 / −95 |
| 19:37 | 14f0d65 | main eingebunden (PR #9) | claude/project-thread-47fmh2 | Merge |
| 19:38 | 9a19280 | Merge pull request #10 | main | Merge |

- Warum: Namir wollte „Felder anordnen“ gründlich getestet und repariert haben. Getestet mit
  echten Maus- und Touch-Events und mit Hunderten zufälligen Zügen in beiden Designs und drei
  Fenstergrössen.
  - **Anordnung ging verloren:** Eine alte Umstellung setzte die Timer-Seite bei jedem Start
    zurück, sobald das Timer-Feld breiter als 45 % war oder „Heute“ weit unten lag. Entfernt.
  - Ein blosser Klick auf ein Feld speicherte angezeigte statt gewählter Masse. Gezogen wird
    jetzt erst ab 4 px. Nur wer oben oder unten zieht, ändert die Höhe.
  - Doppelklick auf eine Kante (Höhe automatisch) kam nie beim Griff an, geht jetzt.
  - Felder sprangen beim Loslassen. Die Vorschau rechnet nun mit denselben Höhen und demselben
    Massstab wie das Ergebnis und löst Überdeckungen schon beim Ziehen auf.
  - Statistik: Scrollen am Rand und mit dem Mausrad beim Ziehen geht (die Seite scrollt in
    `<main>`, nicht im Fenster). Die Linie sagt dort richtig „darunter muss man scrollen“.
  - Esc bricht beim Ziehen nur das Ziehen ab, bei offenem Dialog schliesst es nur den Dialog.
  - Ein zweiter Finger zieht kein zweites Feld mehr.
  - Schmale Bildschirme: Der Menüpunkt tat dort nichts und ist ausgeblendet, ebenso Schritt 2
    der Einführung.
  - Der Massstab des Inhalts hängt nicht mehr davon ab, wie hoch ein Feld vorher war. Nach dem
    Neuladen sieht alles gleich aus.
  - Neu: `tools/layout-test.js`, läuft bei `npm test` mit.
  - `CACHE_NAME` auf `fokus-cache-v65` (v63 und v64 nutzen Pull Requests #8 und #9).
  - Test: Build, Smoke-Test und Layout-Test grün.
  - Gepusht nach `origin/claude/project-thread-47fmh2`.

### Phase 40 – Design Variante B: flacher, weniger „generiert“ (25. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:43 | 2995d9c | Design Variante B: flache Felder, eigene Einstellungsseite, Analoguhr | claude/project-thread-bv7pqe | 23, +381 / −93 |
| 19:45 | 0bffa5e | Doku: Variante B nachgefuehrt | claude/project-thread-bv7pqe | 1 Datei |
| 19:52 | bbc4623 | Merge pull request #11 | main | Merge |

- Warum: Namir fand die App immer noch stark nach KI aussehend. Nach Recherche zu typischen
  Merkmalen (Schatten auf jeder Karte, Kachel-Kennzahlen, Rillen-Umschalter, Symbol vor jedem
  Eintrag, Mono-Schrift als Deko) ein Mockup mit vier Varianten gebaut. Namir wählte Variante B:
  Coral-Farben und grosse Analoguhr behalten, aber flach mit klaren Abgrenzungen.
  - Coral: keine Schatten mehr, Felder mit feiner Linie. Phase- und Uhr-Umschalter als Text
    mit Unterstrich. „Start“ flach, „Zurücksetzen“ und „Überspringen“ als Textknöpfe.
  - Seitenmenü auf grossen Bildschirmen immer offen und nur Text (kein Aufklappen, keine
    Symbole). Handy-Menü unverändert.
  - Schrift Schibsted Grotesk (OFL, `style/fonts/`) statt General Sans und Geist Mono.
  - „Heute“ und Statistik als Zeilen statt Kacheln.
  - Einstellungen aus der Timer-Seite auf eine eigene Seite verschoben (beide Designs). Unter
    der Uhr steht eine Zeile mit den Zeiten und „Zeiten ändern“. Gespeicherte Anordnungen mit
    der alten Einstellungs-Karte werden einmal auf den Standard gesetzt.
  - Analoguhr ist jetzt der Standard (wer Ziffern gewählt hat, behält sie).
  - Begriffe (DE): Runden statt Sessions, „Tage in Folge“, Zurücksetzen, Überspringen,
    „Lange Blöcke“ statt Deep Work. Passend in FR, IT, HU.
  - Handy: Felder volle Breite, Knöpfe passen in eine Zeile.
  - `?v=`-Nummern und `CACHE_NAME` (`fokus-cache-v67`) hochgezählt.
  - Test: Build, Smoke-Test und Layout-Test grün. Screenshots hell, dunkel, Handy, Statistik,
    Einstellungen und Original geprüft.
  - Gepusht nach `origin/claude/project-thread-bv7pqe`.

### Phase 41 – Store-Update 1.2.0 (25. Dezember 2026)

| Zeit | Hash | Commit | Branch | Umfang |
| --- | --- | --- | --- | --- |
| 19:55 | 060ee6d | Version 1.2.0 fuer das Store-Update | claude/project-thread-gjyn99 | 3, +24 / −6 |
| 19:55 | ee69800 | Merge pull request #12 | main | Merge |
| 20:15 | (dieser Commit) | Wochendiagramm: hohe Balken nicht mehr abgeschnitten | claude/project-thread-gjyn99 | 6 Dateien |

- Warum: Fokus Pomodoro ist seit dem 25.12. im Microsoft Store (Zertifizierung bestanden).
  Namir will, dass die überarbeiteten Funktionen (Phasen 37 bis 40) als Update in den Store
  kommen. Der Store nimmt nur ein Paket mit höherer Version an.
  - `package.json` / `package-lock.json`: Version 1.1.0 → 1.2.0.
  - Neue Store-Screenshots im neuen Design (Timer, Statistik, To-do, je DE/EN/FR/IT/HU,
    1600×1000) aus einer Kopie von `tools/screenshots.js`.
  - Paket `Fokus-Store-1.2.0.appx` wird auf Namirs Windows-PC gebaut und im Partner Center
    als neue Einreichung hochgeladen. Erster Build 1.2.0 auf Namirs PC erfolgreich.
  - Fehler beim Anschauen der Screenshots gefunden: Im Diagramm (Statistik) waren hohe Balken
    gleich hoch. Die Balkenhöhe in Prozent bezog sich auf die ganze Spalte inklusive Zahl und
    Datum, der Browser hat die zu hohen Balken dann gestaucht. Jetzt steckt Zahl und Balken in
    einer eigenen Spur (`.bar-track`), oben mit Platz für die Zahl. In beiden Designs.
    `?v=`-Nummern und `CACHE_NAME` (`fokus-cache-v68`) hochgezählt. Smoke-Test grün.

---

## 4. Zahlen

| | |
| --- | --- |
| Zeitraum | 6. Oktober – 25. Dezember 2026 |
| Commits | 174 (davon 16 Merges) |
| Aktive Tage | 19 (6., 7., 8., 9., 21., 22. Okt., 1., 2., 3., 4., 5., 6., 8., 9., 11. Nov., 10., 11., 23., 25. Dez.) |
| Meiste Commits an einem Tag | 7. Oktober (17) |
| Grösster Commit | `26003a3` Windows- und iOS-App (+5713 Zeilen) |

## 5. Offene Punkte / Hinweise

- Nach Änderungen an Web-Dateien `CACHE_NAME` in `sw.js` hochzählen, sonst
  sehen Browser-Nutzer die alte Version.
- Für die Apps nach Änderungen `npm run build` (Windows) bzw. `npm run ios:sync` (iOS).
- Live-Sync: `user_data` ist in der Publication `supabase_realtime`
  (am 8. November im SQL Editor geprüft, `pg_publication_tables`). Bei
  gleichzeitigen Aktionen gewinnt die letzte; die Geräteuhren müssen ungefähr
  stimmen. Mit zwei echten Geräten noch nicht durchgetestet.
- Passwort/E-Mail ändern: mit einem echten Konto testen. In Supabase unter
  Authentication → URL Configuration muss die Seiten-URL als Redirect erlaubt
  sein, sonst führt der Bestätigungslink auf die Site URL.
- Konto löschen: `supabase/delete_account.sql` muss einmal im Supabase-SQL-Editor
  ausgeführt werden (sonst zeigt die App beim Löschen nur einen Hinweis); danach mit
  einem Testkonto prüfen (Konto weg in Authentication → Users, keine Zeilen mehr in
  `user_data`). Andere angemeldete Geräte behalten ihr Token bis zum Ablauf (~1 h);
  deren Uploads scheitern danach.
- Microsoft Store: App seit 25.12. veröffentlicht (Store-ID 9P3C2ZZGL2X8). Für ein Update
  Version hochzählen, auf Windows `npm run dist:store`, im Partner Center neue Einreichung.
- Datenschutz/Impressum (`pages/datenschutz.html`): Angaben seit 23.12. ausgefüllt und
  online. Der Text ist eine Vorlage und ersetzt keine Rechtsberatung;
  die Übersetzungen (EN, FR, IT, HU) sind ungeprüft.
- App Store Connect: Datenschutz-URL
  https://namir1234.github.io/Podomoro-Timer/pages/datenschutz.html eintragen und die
  Angaben unter „App Privacy“ machen.
- Nebenbefund: `pomo_chart_range` wird mitsynchronisiert, obwohl der Kommentar in
  `js/pomodoro.js` „nur pro Gerät“ sagt – Code oder Kommentar angleichen.
- Der Datenschutz-Link in der Seitenleiste nutzt `user.svg`; ein eigenes Icon wäre klarer.
- iOS-App: Live Activity, Mitteilung am Ende und Icon-Wechsel bauen in der Cloud
  fehlerfrei, sind aber noch auf keinem echten iPhone gesehen worden. Beim
  ersten Aufspielen prüfen: Zeile auf Sperrbildschirm und Dynamic Island,
  Pause/Weiter, „Zeit ist um!“ nach Ablauf, Mitteilung mit Ton im Hintergrund.
  Knöpfe gibt es erst ab iOS 17; drückt man sie, übernimmt die App den Stand
  beim nächsten Öffnen (vorher sehen andere Geräte ihn nicht). Startet man
  den Timer auf einem anderen Gerät, erscheint sie erst nach dem Öffnen der App
  (Start aus der Ferne bräuchte Push über APNs: bezahlter Developer-Account
  und Server). Eigene Timer/Stoppuhren erscheinen dort nicht, nur der Pomodoro.
  Da Coral das Standard-Design ist, wechselt das App-Icon beim ersten Start
  einmal (mit iOS-Hinweis).
- Sperrbildschirm: Auf einem echten iPhone (Web-App vom Homescreen) testen, ob
  Balken, Knöpfe und der Ton am Ende im Hintergrund wie erwartet laufen. Wird
  der Timer auf einem anderen Gerät gestartet, erscheint die Karte erst nach
  einem Tipp in der App (Autoplay-Sperre). Die Karte pausiert Musik anderer
  Apps – wer das nicht will, nimmt die iOS-App (Live Activity, siehe oben).
- Web/PWA: Ist der Browser-Tab bzw. die PWA ganz geschlossen, kann keine
  Mitteilung kommen (läuft kein Code). Dafür bräuchte es Web-Push über einen
  Server (z.B. Supabase Edge Function).
- Die Windows-`.exe` ist nicht signiert (SmartScreen-Warnung beim ersten Start).
  Daran ändern auch die Auto-Updates nichts; ein Code-Signing-Zertifikat wäre
  optional, kostet aber Geld.
- Auto-Update Windows: Das erste Release macht Namir selbst – `version` in
  `package.json` hochzählen, `GH_TOKEN` setzen, `npm run release:win`, dann den
  Draft auf GitHub prüfen und veröffentlichen. Bestehende Installationen von 1.1.0
  haben noch keinen Updater und müssen einmal von Hand aktualisiert werden. Der
  ganze Ablauf (Prüfen, Download, Dialog, Installation beim Beenden) ist auf
  Windows noch nicht getestet. Das Repo muss öffentlich bleiben, sonst finden die
  Apps die Releases nicht. Die portable `.exe` bekommt keine Updates.
- Microsoft Store: App „Fokus Pomodoro“ ist im Partner Center reserviert und die
  Identität in `build.appx` eingetragen. Offen: auf Windows `npm run dist:store` bauen, `.appx` hochladen (dazu Beschreibung,
  Screenshots, Altersfreigabe und Datenschutz-URL). Das Paket ist gebaut, aber noch nie
  installiert worden. Die Store-Version speichert ihre Daten getrennt von der `.exe`.
- Barrierefreiheit: Mit echten Screenreadern (NVDA unter Windows, VoiceOver auf
  iPhone/Mac) hat Namir noch nicht geprüft – Ansagen, Dialoge und Uhr-Reiter
  einmal durchgehen. Die Feldgrösse im Modus „Layout bearbeiten“ lässt sich nur mit
  der Maus ändern, nicht per Tastatur.
- Dunkelmodus (Phase 27): Auf einem echten iPhone prüfen, ob die Statusleiste bei
  erzwungenem „Hell“ lesbar ist (Xcode, Namir). Die Fensterfarbe der Windows-App beim Start
  folgt dem System, nicht der gespeicherten Wahl – `electron/main.js` kennt sie beim
  Start nicht (kurzes Aufblitzen in der falschen Farbe möglich). Hintergrundfarbe in `manifest` und
  Capacitor-Konfiguration bleibt dunkel (Splash/Startbildschirm). Die
  Zitat-Übersetzungszeile auf der Startseite liegt unter 4.5:1 Kontrast (war schon
  vorher so).
- Auto-Start (Phase 28), iOS: Im Hintergrund schläft JavaScript – die automatisch
  gestartete Phase wird erst beim Zurückkehren in die App sichtbar, und ihr Ende wird
  nicht nativ gemeldet (Live Activity/Mitteilung), solange die App schläft. Dafür müsste
  das native Plugin die Folgephase selbst planen.
- Hintergrundgeräusche (Phase 29): Auf iOS verstummt das Geräusch, sobald die App im
  Hintergrund ist oder das Gerät gesperrt wird (kein nativer Audio-Background-Mode).
  Die Klangbalance (Lautstärke der vier Klänge zueinander, Charakter von Regen/Café)
  sollte Namir einmal gegenhören.
- Wochenziel/Abzeichen (Phase 30): Das Abzeichen „Wochenziel erreicht“ wird gegen das
  *aktuelle* Wochenziel geprüft – Senken kann es nachträglich freischalten, Erhöhen wieder
  sperren. Eine Änderung der Einstellungen auf einem anderen Gerät ist erst nach dem
  Neuladen sichtbar.
- Einführung (Phase 31): Bestehende Nutzer sehen sie nach dem Update einmal pro Gerät
  (`pomo_onboarded` ist gerätelokal). Schritt 3 erwähnt
  „Anmelden“ – der Knopf ist nur bei konfigurierter Cloud sichtbar (derzeit der Fall).
  Mit echtem Screenreader noch nicht durchgegangen.
- CSV-Import (Phase 32): Ein Fach, das mit `'` und danach `=`, `+`, `-` oder `@` beginnt,
  verliert beim Import das `'` (wird für Excel-Schutz gehalten). Ein Fach, das genau
  „No subject“, „Sans matière“ o. ä. heisst, wird zu „Ohne Fach“. Zwei echte, gleiche
  Einträge in derselben Minute zählen als Duplikat. Die Dateiauswahl auf einem echten
  iPhone (iOS-App und Web-App) ist noch nicht getestet.
- Branches: Am 9. November aufgeräumt (siehe Phase 16). Übrig sind `main`,
  der Arbeitsbranch `claude/app-website-next-steps-…` sowie lokal
  `hallmark-coral`/`hallmark-test` – deren Ordner (`Podomoro-Timer-coral`,
  `Podomoro-Timer-hallmark`) haben ungesicherte `.hallmark/`-Notizen; erst
  sichern, dann mit `git worktree remove` und `git branch -d` entfernen.
- Git-Autorname: über `.mailmap` vereinheitlicht. Für künftige Commits überall
  `git config user.name "Namir Al Gorani"` setzen.
- Screenshots nach grösseren Änderungen neu erzeugen: `npm run screenshots`.
- Design-Änderungen: Grössen (Abstände, Schriftgrössen) immer in **beiden**
  Stylesheets gleich halten, danach `npm run build && npx electron
  tools/compare-designs.js` (und mit `--breite 390`) laufen lassen.
  Auf dem Handy (390 px) weichen ein paar Felder noch um wenige Pixel ab, weil
  dort manche Felder so breit wie ihr Inhalt werden (war in Coral schon so).
