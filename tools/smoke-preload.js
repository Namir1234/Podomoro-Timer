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

function befundErheben() {
  const zeit = document.querySelector(".time");
  // Datenschutzseite: wie viele Sprachabschnitte sichtbar sind (genau einer erwartet)
  const legal = [...document.querySelectorAll("article.legal")];
  // Vor den Abzeichen: die Einfuehrung liegt beim ersten Start ueber der Seite
  const einfuehrung = einfuehrungPruefen();
  return {
    seite: location.pathname,
    ...einfuehrung,
    legalSichtbar: legal.filter((a) => !a.hidden && a.offsetHeight > 0).map((a) => a.dataset.legal),
    legalAnzahl: legal.length,
    zeit: zeit ? zeit.textContent.trim().split("\n")[0].trim() : null,
    menue: document.querySelectorAll(".sidebar nav button").length,
    // Hintergrundgeraeusch: Auswahl mit allen Sorten (Aus, Regen, Cafe, Rauschen, Ticken)
    noiseOptionen: document.querySelectorAll("#setNoise option").length,
    // Erfolge: Karte mit allen Abzeichen und Wochenziel-Balken
    abzeichen: abzeichenZaehlen(),
    wochenziel: !!document.querySelector("#weekGoalBar[role=progressbar]"),
    // Schrift des aktiven Designs (Coral: General Sans, Original: Inter)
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
  setTimeout(() => {
    try {
      ipcRenderer.send(BEFUND_KANAL, { befund: befundErheben() });
    } catch (e) {
      ipcRenderer.send(BEFUND_KANAL, { fehler: e.message });
    }
  }, WARTEZEIT_MS);
});
