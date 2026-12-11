// Startet die Huelle einmal ohne sichtbares Fenster und prueft, dass die
// Timer-Seite wirklich rendert. Ein weisses Fenster oder eine fehlende
// Datei faellt sonst erst nach dem Ausliefern auf.
// Aufruf: npm test

const { app, BrowserWindow, ipcMain, protocol } = require("electron");
const { erstelleHandler } = require("../electron/serve-dist");
const os = require("node:os");
const path = require("node:path");
const { mkdtempSync } = require("node:fs");

// Eigenes Profil, damit der Test nicht auf gespeichertem Zustand aus einem
// echten App-Start aufsetzt und immer gleich laeuft.
app.setPath("userData", mkdtempSync(path.join(os.tmpdir(), "fokus-test-")));

const DIST = path.join(__dirname, "..", "dist");
const BEFUND_KANAL = "fokus-test-befund";
const ABBRUCH_MS = 20000;

protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

const fehler = [];

function auswerten(befund) {
  if (!/^\d\d:\d\d$/.test(befund.zeit ?? "")) {
    fehler.push(`Zeitanzeige fehlt oder unerwartet: ${JSON.stringify(befund.zeit)}`);
  }
  if (befund.menue === 0) fehler.push("Seitenmenue ist leer");
  if (befund.noiseOptionen !== 5) fehler.push(`Hintergrundgeraeusch: ${befund.noiseOptionen} statt 5 Auswahlpunkte`);
  if (befund.abzeichen !== 9) fehler.push(`Erfolge: ${befund.abzeichen} statt 9 Abzeichen`);
  if (!befund.wochenziel) fehler.push("Wochenziel-Balken #weekGoalBar fehlt");
  if (!befund.schriftGeladen) fehler.push(`Schrift des Designs wurde nicht geladen: ${befund.schrift}`);
  if (!befund.localStorageOk) fehler.push("localStorage nicht verfuegbar");
  for (const src of befund.bilderKaputt) fehler.push(`Bild fehlt: ${src}`);
  // Einfuehrung beim ersten Start
  if (!befund.onbOffen) fehler.push("Einfuehrung: beim ersten Start nicht offen");
  if (befund.onbRolle !== "dialog") fehler.push("Einfuehrung: kein modaler Dialog (role=dialog, aria-modal)");
  if (befund.onbSchritte !== 3) fehler.push(`Einfuehrung: ${befund.onbSchritte} statt 3 Schritte`);
  if (!befund.onbZu) fehler.push("Einfuehrung: nach Ueberspringen noch offen");
  if (!befund.onbGemerkt) fehler.push("Einfuehrung: pomo_onboarded nicht gespeichert");
  auswertenImport(befund);
}

// CSV-Import: 1 Fokus-Runde + 1 Pause neu, 1 doppelt, 1 ungueltig; zweiter Import ohne Neues
function auswertenImport(b) {
  if (!b.impKnopf) { fehler.push("Import: Knopf #importBtn fehlt"); return; }
  if (!b.impDialog) { fehler.push("Import: Dialog #importModal fehlt oder nicht modal"); return; }
  if (!b.impOffen) fehler.push("Import: Dialog nach Dateiwahl nicht offen");
  if ((b.impZeilen || []).length !== 3) fehler.push(`Import: Zusammenfassung ${JSON.stringify(b.impZeilen)} statt 3 Zeilen (neu, doppelt, ungueltig)`);
  if (!b.impOkSichtbar) fehler.push("Import: Knopf Importieren nicht sichtbar");
  if (!b.impZu) fehler.push("Import: Dialog nach Importieren noch offen");
  if (b.impSessions !== 1) fehler.push(`Import: ${b.impSessions} statt 1 Fokus-Runde gespeichert`);
  if (b.impFach !== "-Test") fehler.push(`Import: Fach ${JSON.stringify(b.impFach)} statt "-Test"`);
  if (b.impPausen !== 1 || b.impPauseMin !== 2.5) fehler.push(`Import: Pause ${b.impPausen}x mit ${b.impPauseMin} statt 1x 2.5 Minuten`);
  if (!b.impZweitOffen) fehler.push("Import: Dialog beim zweiten Import nicht offen");
  if (b.impZweitOk) fehler.push("Import: zweiter Import bietet Importieren an, obwohl nichts neu ist");
  if ((b.impZweitZeilen || []).length !== 3) fehler.push(`Import: zweite Zusammenfassung ${JSON.stringify(b.impZweitZeilen)} statt 3 Zeilen (nichts, doppelt, ungueltig)`);
  if (!b.impZweitZu) fehler.push("Import: Dialog nach Abbrechen noch offen");
  if (!b.impZweitUnveraendert) fehler.push("Import: zweiter Import hat Daten veraendert");
}

// Datenschutzseite: laedt, alle 5 Sprachen vorhanden, genau eine sichtbar
function auswertenLegal(befund) {
  if (befund.legalAnzahl !== 5) fehler.push(`Datenschutz: ${befund.legalAnzahl} statt 5 Sprachabschnitte`);
  if (befund.legalSichtbar.length !== 1) {
    fehler.push(`Datenschutz: sichtbare Abschnitte ${JSON.stringify(befund.legalSichtbar)} statt genau einem`);
  }
  if (!befund.schriftGeladen) fehler.push(`Datenschutz: Schrift nicht geladen: ${befund.schrift}`);
  for (const src of befund.bilderKaputt) fehler.push(`Datenschutz: Bild fehlt: ${src}`);
}

function abschliessen(befund, legal) {
  if (fehler.length) {
    console.error("Test fehlgeschlagen:");
    for (const f of fehler) console.error("  -", f);
    app.exit(1);
    return;
  }
  console.log(
    `Test ok: Zeitanzeige ${befund.zeit}, ${befund.menue} Menuepunkte, ` +
      "Schrift und Bilder geladen, Speicher nutzbar, CSV-Import ok. " +
      `Datenschutzseite ok (Abschnitt ${legal.legalSichtbar[0]}).`
  );
  app.exit(0);
}

app.whenReady().then(async () => {
  protocol.handle("app", erstelleHandler(DIST));

  const win = new BrowserWindow({
    show: false,
    width: 1180,
    height: 820,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "smoke-preload.js"),
    },
  });

  win.webContents.on("console-message", (event) => {
    const stufe = event?.level ?? "";
    if (stufe !== "error" && stufe !== "warning") return;
    fehler.push(String(event?.message ?? "unbekannte Konsolenmeldung"));
  });
  win.webContents.on("did-fail-load", (_e, _code, beschreibung, url) => {
    fehler.push(`Laden fehlgeschlagen: ${beschreibung} ${url}`);
  });

  const abbruch = setTimeout(() => {
    console.error("Test fehlgeschlagen: Seite hat sich nicht gemeldet.");
    app.exit(1);
  }, ABBRUCH_MS);

  // Jede Seite meldet sich einmal ueber den Preload; erst Timer, dann Datenschutz
  const melden = () =>
    new Promise((resolve) => {
      ipcMain.once(BEFUND_KANAL, (_e, nachricht) => resolve(nachricht));
    });

  let warten = melden();
  await win.loadURL("app://fokus/pages/pomodoro.html");
  let nachricht = await warten;
  if (nachricht.fehler) {
    clearTimeout(abbruch);
    fehler.push(`Pruefung in der Seite scheiterte: ${nachricht.fehler}`);
    abschliessen({}, {});
    return;
  }
  const befund = nachricht.befund;
  auswerten(befund);

  warten = melden();
  await win.loadURL("app://fokus/pages/datenschutz.html");
  nachricht = await warten;
  clearTimeout(abbruch);
  if (nachricht.fehler) {
    fehler.push(`Pruefung auf der Datenschutzseite scheiterte: ${nachricht.fehler}`);
    abschliessen({}, {});
    return;
  }
  auswertenLegal(nachricht.befund);
  abschliessen(befund, nachricht.befund);
});
