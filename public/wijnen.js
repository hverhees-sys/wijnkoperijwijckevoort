// De wijnen op de site. Pas hier een wijn aan, haal er een weg of zet er een bij:
// de kaartjes en de schenkkaart volgen vanzelf.
//
// foto     bestand in public/img, staand, bij voorkeur 760 bij 950 pixels
// graden   serveertemperatuur
// open     hoe lang van tevoren de fles open moet; "Meteen schenken" mag ook
window.WIJNEN = [
  { naam: 'Riesling', streek: 'Mosel', land: 'Duitsland', foto: 'riesling.jpg', graden: 9, open: 'Meteen schenken', glas: 'Een smal, hoog glas', erbij: 'Krab, asperges, zachte geitenkaas' },
  { naam: 'Chenin blanc', streek: 'Swartland', land: 'Zuid-Afrika', foto: 'chenin-blanc.jpg', graden: 11, open: 'Tien minuten eerder openen', glas: 'Een middelgroot glas', erbij: 'Gegrilde vis, kip met citroen' },
  { naam: 'Savagnin', streek: 'Jura', land: 'Frankrijk', foto: 'savagnin.jpg', graden: 13, open: 'Een uur eerder openen', glas: 'Een groot, rond glas', erbij: 'Oude Comté, gevogelte in room' },
  { naam: 'Rebula', streek: 'Brda', land: 'Slovenië', foto: 'rebula.jpg', graden: 13, open: 'Een half uur eerder openen', glas: 'Een groot, rond glas', erbij: 'Paddenstoelen, varkensnek, miso' },
  { naam: 'Cinsault', streek: 'Stellenbosch', land: 'Zuid-Afrika', foto: 'cinsault.jpg', graden: 14, open: 'Meteen schenken', glas: 'Een middelgroot glas', erbij: 'Tonijn, charcuterie, geroosterde biet' },
  { naam: 'Saperavi', streek: 'Kachetië', land: 'Georgië', foto: 'saperavi.jpg', graden: 17, open: 'Een uur eerder openen', glas: 'Een groot, rond glas', erbij: 'Lam, hert, gegrilde aubergine' },
];

// Deze wijn staat als eerste op de schenkkaart.
window.EERSTE_WIJN = 'Savagnin';
