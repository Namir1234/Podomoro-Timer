// Automatische Updates fuer die installierte Windows-Version (NSIS).
// Die Store-Version aktualisiert der Microsoft Store selbst, hier passiert dort nichts.
// Quelle sind die GitHub-Releases (build.publish in package.json). Fehler
// (offline, kein Release, Rate-Limit) landen nur in der Konsole, nie als Dialog.
// Ist ein Update heruntergeladen, fragt Fokus nach einem Neustart – aber nicht,
// solange ein Timer laeuft: dann wird es einfach beim Beenden installiert.

const { app, dialog } = require("electron");

const ERSTE_PRUEFUNG_MS = 10 * 1000;
const INTERVALL_MS = 6 * 60 * 60 * 1000;

function starteAutoUpdate({ timerLaeuft }) {
  // Nur in der installierten Windows-App: nicht beim Entwickeln (electron .),
  // nicht auf anderen Systemen und nicht in der portablen .exe.
  if (!app.isPackaged) return;
  if (process.platform !== "win32") return;
  if (process.env.PORTABLE_EXECUTABLE_DIR) return;
  // Store-Version (AppX/MSIX, npm run dist:store): Updates kommen ueber den Microsoft Store
  if (process.windowsStore) return;

  // Erst hier laden, damit Entwicklung und Smoke-Test das Modul nie anfassen
  const { autoUpdater } = require("electron-updater");
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("error", (err) => {
    console.warn("Update-Fehler:", err && err.message ? err.message : err);
  });

  // Pro Version nur einmal fragen: "Spaeter" soll nicht alle 6 h wiederkommen
  let gefragtFuer = null;

  autoUpdater.on("update-downloaded", (info) => {
    // Waehrend ein Timer laeuft nicht stoeren – installiert sich beim Beenden
    if (timerLaeuft()) return;
    if (gefragtFuer === info.version) return;
    gefragtFuer = info.version;
    dialog.showMessageBox({
      type: "info",
      title: "Update bereit",
      message: `Fokus ${info.version} ist heruntergeladen. Jetzt neu starten?`,
      buttons: ["Neu starten", "Spaeter"],
      defaultId: 0,
      cancelId: 1,
    }).then(({ response }) => {
      if (response === 0) setImmediate(() => autoUpdater.quitAndInstall(true, true));
    }).catch(() => {});
  });

  const pruefen = () => {
    autoUpdater.checkForUpdates().catch((err) => {
      console.warn("Update-Pruefung fehlgeschlagen:", err && err.message ? err.message : err);
    });
  };
  setTimeout(pruefen, ERSTE_PRUEFUNG_MS);
  setInterval(pruefen, INTERVALL_MS);
}

module.exports = { starteAutoUpdate };
