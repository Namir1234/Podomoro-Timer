// Prueft "Felder anordnen" ohne sichtbares Fenster: Klick, Ziehen, Esc, Doppelklick, Neuladen.
// Aufruf: npm test (oder nach einem Build: electron tools/layout-test.js)

const { app, BrowserWindow, protocol } = require("electron");
const { erstelleHandler } = require("../electron/serve-dist");
const os = require("node:os");
const path = require("node:path");
const { mkdtempSync } = require("node:fs");

app.setPath("userData", mkdtempSync(path.join(os.tmpdir(), "fokus-layout-")));
protocol.registerSchemesAsPrivileged([
  { scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

const URL = "app://fokus/pages/pomodoro.html";
const fehler = [];
const pruefe = (ok, text) => { if (!ok) fehler.push(text); };

// Laeuft in der Seite
const HILFEN = `
  window.warte = ms => new Promise(r => setTimeout(r, ms));
  window.feld = id => document.querySelector('[data-card="' + id + '"]');
  window.gespeichert = () => localStorage.getItem("pomo_layout");
  window.zeiger = (ziel, typ, x, y, id = 1) => ziel.dispatchEvent(new PointerEvent(typ,
    { bubbles: true, cancelable: true, pointerId: id, isPrimary: id === 1, button: 0, clientX: x, clientY: y }));
  window.ziehe = async (ziel, dx, dy, vorEnde) => {
    const r = ziel.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    zeiger(ziel, "pointerdown", x, y);
    if (dx || dy) zeiger(ziel, "pointermove", x + dx, y + dy);
    if (vorEnde) await vorEnde();
    zeiger(ziel, "pointerup", x + dx, y + dy);
    await warte(150);
  };
  true`;

app.whenReady().then(async () => {
  protocol.handle("app", erstelleHandler(path.join(__dirname, "..", "dist")));
  const win = new BrowserWindow({ show: false, width: 1280, height: 820, webPreferences: { backgroundThrottling: false } });
  const abbruch = setTimeout(() => { console.error("Layout-Test fehlgeschlagen: Zeit abgelaufen."); app.exit(1); }, 30000);
  const js = code => win.webContents.executeJavaScript(`(async () => { ${code} })()`);
  const laden = async () => { await win.loadURL(URL); await win.webContents.executeJavaScript(HILFEN); await js("await warte(600)"); };

  try {
    await laden();
    await js(`localStorage.setItem("pomo_onboarded", "true")`);
    await laden();
    await js("setLayoutEdit(true); await warte(200)");

    pruefe(await js(`const a = gespeichert(); await ziehe(feld("timer-today"), 0, 0); return a === gespeichert()`),
      "Ein Klick ohne Ziehen veraendert die Anordnung");

    pruefe(await js(`const a = gespeichert();
      await ziehe(feld("timer-quote"), -200, 60, async () => {
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); });
      return a === gespeichert() && document.body.classList.contains("layout-edit") && !document.body.classList.contains("free-dragging")`),
      "Esc beim Ziehen bricht nicht nur das Ziehen ab");

    pruefe(await js(`const griff = feld("timer-clock").querySelector(".free-h-e");
      await ziehe(griff, 160, 0);
      return layout.timerCanvas.free["timer-clock"].w > 0.45`), "Timer-Feld laesst sich nicht verbreitern");

    pruefe(await js(`let zwei = 0;
      await ziehe(feld("timer-quote"), -30, 0, async () => {
        zeiger(feld("timer-clock"), "pointerdown", 200, 300, 2); zeiger(feld("timer-clock"), "pointermove", 260, 300, 2);
        zwei = document.querySelectorAll(".free-active").length; });
      return zwei === 1`), "Zweiter Finger zieht ein zweites Feld");

    pruefe(await js(`const rs = [...document.querySelectorAll("#timerCanvas > .card")]
        .map(c => ({ l: c.offsetLeft, t: c.offsetTop, w: c.offsetWidth, h: c.offsetHeight }));
      return !rs.some((a, i) => rs.some((b, k) => k > i && freeOverlaps(a, b)))`), "Felder ueberdecken sich");

    const vorher = await js("return gespeichert()");
    await laden();
    pruefe(vorher === (await js("return gespeichert()")), "Neuladen veraendert die gespeicherte Anordnung");
  } catch (e) {
    fehler.push(String(e?.message ?? e));
  }
  clearTimeout(abbruch);
  if (fehler.length) {
    console.error("Layout-Test fehlgeschlagen:");
    for (const f of fehler) console.error("  -", f);
    app.exit(1);
    return;
  }
  console.log("Layout-Test ok: Klick, Ziehen, Esc, zweiter Finger, keine Ueberdeckung, Neuladen.");
  app.exit(0);
});
