// De wijnen op de site. Pas hier een wijn aan, haal er een weg of zet er een bij:
// de kaartjes en de schenkkaart volgen vanzelf.
//
// foto     bestand in public/img, staand, bij voorkeur 760 bij 950 pixels
// graden   serveertemperatuur
// open     hoe lang van tevoren de fles open moet; "Meteen schenken" mag ook
// uitleg   (mag weg) eigen zin onder "open"
// schenk   (mag weg) eigen zin onder "glas"
window.WIJNEN = [
  { naam: 'Riesling', streek: 'Mosel', land: 'Duitsland', foto: 'riesling.jpg', graden: 9, open: 'Meteen schenken', glas: 'Een smal, hoog glas', erbij: 'Krab, asperges, zachte geitenkaas' },
  { naam: 'Chenin blanc', streek: 'Swartland', land: 'Zuid-Afrika', foto: 'chenin-blanc.jpg', graden: 11, open: 'Tien minuten eerder openen', glas: 'Een middelgroot glas', erbij: 'Gegrilde vis, kip met citroen' },
  { naam: 'Marsanne', streek: 'Saint-Joseph', land: 'Frankrijk', foto: 'marsanne.jpg', graden: 12, open: 'Een half uur eerder openen', glas: 'Een groot, rond glas', erbij: 'Knolselderij, gevogelte in room, zachte kaas' },
  { naam: 'Dolcetto', streek: 'Piemonte', land: 'Italië', foto: 'dolcetto.jpg', graden: 14, open: 'Meteen schenken', glas: 'Een middelgroot glas', erbij: 'Vitello tonnato, charcuterie, pasta met ragù' },
  { naam: 'Sangiovese', streek: 'Toscane', land: 'Italië', foto: 'sangiovese.jpg', graden: 16, open: 'Een uur eerder openen', glas: 'Een groot, rond glas', erbij: 'Lam, gegrild vlees, oude pecorino' },
  { naam: 'Grappa Riserva', streek: 'Piemonte', land: 'Italië', foto: 'grappa.jpg', graden: 18, open: 'Even in het glas laten staan', uitleg: 'Na vijf minuten is de geur zachter en ronder.', glas: 'Een klein tulpglas', schenk: 'Een bodempje is genoeg.', erbij: 'Espresso, pure chocolade, amandelkoekjes' },
];

// Deze wijn staat als eerste op de schenkkaart.
window.EERSTE_WIJN = 'Sangiovese';
