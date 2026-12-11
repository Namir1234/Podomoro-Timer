/* Design (Original oder Coral): gilt für Start- und Timer-Seite gemeinsam, mit dem Konto abgeglichen
   ("pomo_design", cloud.js lädt es hoch, wenn jemand angemeldet ist).
   Wird im <head> nach den Stylesheets geladen, damit vor dem ersten Zeichnen das richtige aktiv ist.
   Stylesheets eines Designs tragen data-design="original" bzw. data-design="coral". */

// Farbe der Browser-/Statusleiste pro Design und Darstellung (hell/dunkel)
const DESIGN_COLOR = {
  original: { dark: "#1b2119", light: "#f3f2ea" },
  coral: { dark: "#181411", light: "#f9f4ef" },
};
// Icons pro Design (Pfade relativ zu pages/), erzeugt mit "npm run icons"
const DESIGN_ICON = {
  original: { icon: "../img/icons/icon-192.png", touch: "../img/icons/apple-touch-icon.png" },
  coral: { icon: "../img/icons/icon-coral-192.png", touch: "../img/icons/apple-touch-icon-coral.png" },
};

function readDesign() {
  try { return JSON.parse(localStorage.getItem("pomo_design")) === "original" ? "original" : "coral"; }
  catch { return "coral"; }
}

// Stylesheets umschalten und "designchange" melden (für Inhalte, die vom Design abhängen)
function applyDesign(d) {
  document.documentElement.dataset.design = d;
  document.querySelectorAll("link[data-design]").forEach(l => { l.disabled = l.dataset.design !== d; });
  updateMetaColor();
  applyAppIcon(d);
  document.dispatchEvent(new CustomEvent("designchange", { detail: d }));
}

// App-Icon zum Design: Browser-Tab und Homescreen-Verknüpfung, in der Windows-App das
// Fenster-/Taskleisten-Icon (electron/preload.js), in der iOS-App das Homescreen-Icon (AppDelegate.swift)
function applyAppIcon(d) {
  const icon = document.querySelector('link[rel="icon"]');
  if (icon) icon.href = DESIGN_ICON[d].icon;
  const touch = document.querySelector('link[rel="apple-touch-icon"]');
  if (touch) touch.href = DESIGN_ICON[d].touch;
  if (window.fokusApp) window.fokusApp.setDesign(d);
  const cap = window.Capacitor;
  if (cap && typeof cap.nativePromise === "function") {
    cap.nativePromise("FokusIcon", "setIcon", { design: d }).catch(() => {});
  }
}

function saveDesign(d) {
  try { localStorage.setItem("pomo_design", JSON.stringify(d)); } catch {}
  if (typeof cloud !== "undefined") cloud.push("pomo_design", d);
  else markDesignForUpload();
  applyDesign(d);
}

// Startseite (ohne cloud.js): Änderung für den nächsten Abgleich auf der Timer-Seite vormerken,
// sonst würde dort der ältere Stand aus der Cloud das neue Design überschreiben.
function markDesignForUpload() {
  try {
    if (!localStorage.getItem("fokus-auth")) return;
    const d = JSON.parse(localStorage.getItem("pomo__dirty"));
    const keys = Array.isArray(d) ? d : [];
    if (!keys.includes("pomo_design")) localStorage.setItem("pomo__dirty", JSON.stringify([...keys, "pomo_design"]));
  } catch {}
}

// Beschriftung für den Umschalt-Knopf, z.B. "Design: Coral" (t() kommt aus i18n.js)
function designLabelText(d) {
  return t("design.label") + ": " + (d === "original" ? t("design.original") : "Coral");
}

/* Darstellung: Hell, Dunkel oder wie das System ("pomo_theme"). Bleibt auf dem Gerät
   (cloud.js DEVICE_ONLY), denn "System" ist pro Gerät gemeint. Gesetzt wird <html data-theme>
   ("light"/"dark", schon aufgelöst) vor dem ersten Zeichnen, damit nichts aufblitzt. */
const THEME_KEY = "pomo_theme";
const THEMES = ["system", "light", "dark"];
const darkMQ = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

function readTheme() {
  try { const p = JSON.parse(localStorage.getItem(THEME_KEY)); return THEMES.includes(p) ? p : "system"; }
  catch { return "system"; }
}

// "system" in "light" oder "dark" auflösen (ohne Angabe des Systems: dunkel wie bisher)
function resolveTheme(p) {
  if (p === "light" || p === "dark") return p;
  return darkMQ && !darkMQ.matches ? "light" : "dark";
}

function updateMetaColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  const d = document.documentElement.dataset.design === "original" ? "original" : "coral";
  const th = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  if (meta) meta.content = DESIGN_COLOR[d][th];
}

// Darstellung setzen und "themechange" melden (pomodoro.js färbt den Timer danach neu)
function applyTheme() {
  const p = readTheme();
  const th = resolveTheme(p);
  const root = document.documentElement;
  root.dataset.theme = th;
  root.dataset.themePref = p;
  root.style.colorScheme = th;
  updateMetaColor();
  if (window.fokusApp && typeof window.fokusApp.setTheme === "function") window.fokusApp.setTheme(p);
  document.dispatchEvent(new CustomEvent("themechange", { detail: { pref: p, theme: th } }));
}

// Nur lokal speichern, kein Abgleich mit dem Konto
function saveTheme(p) {
  if (!THEMES.includes(p)) return;
  try { localStorage.setItem(THEME_KEY, JSON.stringify(p)); } catch {}
  applyTheme();
}

// Beschriftung für den Umschalt-Knopf, z.B. "Darstellung: System"
function themeLabelText(p) {
  return t("theme.label") + ": " + t("theme." + p);
}

applyTheme();
applyDesign(readDesign());

// System wechselt zwischen hell und dunkel: nur nachziehen, wenn "System" gewählt ist
if (darkMQ) {
  const onSystem = () => { if (readTheme() === "system") applyTheme(); };
  if (darkMQ.addEventListener) darkMQ.addEventListener("change", onSystem);
  else if (darkMQ.addListener) darkMQ.addListener(onSystem);
}

// In einem anderen Tab umgeschaltet: hier nachziehen, damit beide Seiten übereinstimmen
window.addEventListener("storage", e => {
  if (e.key === "pomo_design") applyDesign(readDesign());
  if (e.key === THEME_KEY) applyTheme();
});
