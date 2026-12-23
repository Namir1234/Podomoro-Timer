// Prueft vor "npm run dist:store", ob die Werte aus dem Microsoft Partner Center
// in package.json (build.appx) eingetragen sind. Mit den Platzhaltern wuerde zwar
// ein Paket entstehen, der Store lehnt es beim Hochladen aber ab.
// Die Werte stehen im Partner Center unter: App > Produktverwaltung > Produktidentitaet.

const { build } = require("../package.json");

const appx = build.appx || {};
const felder = {
  identityName: "Package/Identity/Name",
  publisher: "Package/Identity/Publisher",
  publisherDisplayName: "Package/Properties/PublisherDisplayName",
};

const fehlt = Object.keys(felder).filter((k) => !appx[k] || /BITTE/i.test(appx[k]));
if (fehlt.length) {
  console.error("Store-Paket: Bitte zuerst in package.json unter build.appx eintragen:");
  for (const k of fehlt) console.error(`  ${k}  (im Partner Center: ${felder[k]})`);
  process.exit(1);
}
if (!/^CN=/.test(appx.publisher)) {
  console.error('Store-Paket: build.appx.publisher muss mit "CN=" beginnen (genau wie im Partner Center).');
  process.exit(1);
}
console.log(`Store-Paket fuer ${appx.identityName} (${appx.publisherDisplayName})`);
