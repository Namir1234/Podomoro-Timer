// Laeuft im isolierten Kontext der Testseite und meldet, was auf der
// Seite tatsaechlich angekommen ist. Ein Preload statt executeJavaScript,
// weil die Content-Security-Policy der App eingespeistes Skript blockiert
// - genau das soll sie, und der Test soll die echte Seite pruefen.

const { ipcRenderer } = require("electron");

const BEFUND_KANAL = "fokus-test-befund";
const WARTEZEIT_MS = 2000;

// Die Statistik rendert erst beim Oeffnen der Seite (renderStats): kurz hin
// und zurueck wechseln und die Abzeichen zaehlen.
function abzeichenZaehlen() {
  const statsBtn = document.querySelector('.sidebar nav button[data-page="stats"]');
  const timerBtn = document.querySelector('.sidebar nav button[data-page="timer"]');
  if (!statsBtn) return -1;
  statsBtn.click();
  const n = document.querySelectorAll("#badgeGrid li").length;
  if (timerBtn) timerBtn.click();
  return n;
}

// Einfuehrung: beim ersten Start (frisches Profil) offen, drei Schritte durchblaettern,
// dann ueberspringen - danach zu und auf dem Geraet gemerkt.
function einfuehrungPruefen() {
  const modal = document.getElementById("onbModal");
  const next = document.getElementById("onbNext");
  const skip = document.getElementById("onbSkip");
  if (!modal || !next || !skip) return { onbOffen: false, onbRolle: null, onbSchritte: 0, onbZu: false, onbGemerkt: false };
  const onbOffen = !modal.hidden;
  const onbRolle = modal.querySelector("[role=dialog]")?.getAttribute("aria-modal") === "true" ? "dialog" : null;
  // Weiter klicken bis zum letzten Schritt ("Zurueck" sichtbar ab Schritt 2, Punkte zeigen den Schritt)
  const schritt = () => [...modal.querySelectorAll(".onb-dots span")].findIndex((d) => d.classList.contains("active")) + 1;
  let onbSchritte = schritt();
  const gesamt = modal.querySelectorAll(".onb-dots span").length;
  for (let i = 0; i < 10 && onbSchritte < gesamt; i++) {
    next.click();
    onbSchritte = schritt();
  }
  skip.click();
  return {
    onbOffen,
    onbRolle,
    onbSchritte,
    onbZu: modal.hidden,
    onbGemerkt: localStorage.getItem("pomo_onboarded") === "true",
  };
}

const warte = (ms) => new Promise((r) => setTimeout(r, ms));
// Wartet, bis bedingung() wahr ist (hoechstens ms), und meldet, ob sie es wurde
async function warteBis(bedingung, ms = 2000) {
  for (let i = 0; i < ms / 50; i++) {
    if (bedingung()) return true;
    await warte(50);
  }
  return bedingung();
}

// CSV-Import: kleine Datei (englische Kopfzeile) ins Dateifeld legen, Zusammenfassung pruefen,
// importieren, dieselbe Datei nochmals (nichts Neues). Danach den Speicher wie vorher.
async function importPruefen() {
  const leer = { impKnopf: false, impDialog: false };
  const knopf = document.getElementById("importBtn");
  const feld = document.getElementById("importFile");
  const modal = document.getElementById("importModal");
  const ok = document.getElementById("importOk");
  const abbrechen = document.getElementById("importCancel");
  const liste = document.getElementById("importSummary");
  if (!knopf || !feld || !modal || !ok || !abbrechen || !liste) return { ...leer, impKnopf: !!knopf };
  const vorher = { s: localStorage.getItem("pomo_sessions"), b: localStorage.getItem("pomo_breaks") };
  const csv =
    "\ufeffType;Date;Time;Minutes;Overtime (min);Subject\r\n" +
    "Focus;2025-03-04;09:30;25;0;'-Test\r\n" +
    "Focus;2025-03-04;09:30;25;0;'-Test\r\n" +
    'Short break;2025-03-04;09:35;"2,5";;\r\n' +
    "kaputt;xx\r\n";
  const einlesen = async () => {
    const dt = new DataTransfer();
    dt.items.add(new File([csv], "test.csv", { type: "text/csv" }));
    feld.files = dt.files;
    feld.dispatchEvent(new Event("change"));
    return warteBis(() => !modal.hidden);
  };
  const zeilen = () => [...liste.querySelectorAll("li")].map((li) => li.textContent);
  const lesen = (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
  const befund = { impKnopf: true, impDialog: modal.querySelector("[role=dialog]")?.getAttribute("aria-modal") === "true" };
  try {
    befund.impOffen = await einlesen();
    befund.impZeilen = zeilen();
    befund.impOkSichtbar = !ok.hidden;
    ok.click();
    befund.impZu = modal.hidden;
    const s = lesen("pomo_sessions"), b = lesen("pomo_breaks");
    befund.impSessions = s.length;
    befund.impFach = s[0]?.subject ?? null;
    befund.impPauseMin = b[0]?.min ?? null;
    befund.impPausen = b.length;
    // Zweites Mal: alles schon vorhanden, kein "Importieren"
    befund.impZweitOffen = await einlesen();
    befund.impZweitZeilen = zeilen();
    befund.impZweitOk = !ok.hidden;
    abbrechen.click();
    befund.impZweitZu = modal.hidden;
    befund.impZweitUnveraendert = lesen("pomo_sessions").length === 1 && lesen("pomo_breaks").length === 1;
  } finally {
    // Nur die eigenen Testeintraege entfernen: Ursprungszustand wiederherstellen
    if (!modal.hidden) abbrechen.click();
    for (const [k, v] of [["pomo_sessions", vorher.s], ["pomo_breaks", vorher.b]]) {
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
    }
  }
  return befund;
}

async function befundErheben() {
  const zeit = document.querySelector(".time");
  // Datenschutzseite: wie viele Sprachabschnitte sichtbar sind (genau einer erwartet)
  const legal = [...document.querySelectorAll("article.legal")];
  // Vor den Abzeichen: die Einfuehrung liegt beim ersten Start ueber der Seite
  const einfuehrung = einfuehrungPruefen();
  const imp = await importPruefen();
  return {
    seite: location.pathname,
    ...einfuehrung,
    ...imp,
    legalSichtbar: legal.filter((a) => !a.hidden && a.offsetHeight > 0).map((a) => a.dataset.legal),
    legalAnzahl: legal.length,
    zeit: zeit ? zeit.textContent.trim().split("\n")[0].trim() : null,
    menue: document.querySelectorAll(".sidebar nav button").length,
    // Hintergrundgeraeusch: Auswahl mit allen Sorten (Aus, Regen, Cafe, Rauschen, Ticken)
    noiseOptionen: document.querySelectorAll("#setNoise option").length,
    // Erfolge: Karte mit allen Abzeichen und Wochenziel-Balken
    abzeichen: abzeichenZaehlen(),
    wochenziel: !!document.querySelector("#weekGoalBar[role=progressbar]"),
    // Schrift des aktiven Designs (Coral: Schibsted Grotesk, Original: Inter)
    schrift: getComputedStyle(document.body).fontFamily.split(",")[0].trim().replace(/["']/g, ""),
    schriftGeladen: (() => {
      const fam = getComputedStyle(document.body).fontFamily.split(",")[0].trim().replace(/["']/g, "");
      return [...document.fonts].some((f) => f.family.replace(/["']/g, "") === fam && f.status === "loaded");
    })(),
    bilderKaputt: [...document.images]
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.getAttribute("src")),
    localStorageOk: (() => {
      try {
        localStorage.setItem("__test", "1");
        localStorage.removeItem("__test");
        return true;
      } catch {
        return false;
      }
    })(),
  };
}

window.addEventListener("DOMContentLoaded", () => {
  // Der Seite Zeit lassen, ihren Zustand aufzubauen.
  setTimeout(async () => {
    try {
      ipcRenderer.send(BEFUND_KANAL, { befund: await befundErheben() });
    } catch (e) {
      ipcRenderer.send(BEFUND_KANAL, { fehler: e.message });
    }
  }, WARTEZEIT_MS);
});
