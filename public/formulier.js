// Wijnkoperij Wijckevoort: de formulieren op /account en /wijnconsult.
// Stuurt het formulier naar de Worker (src/index.js), die het doormailt.
// Lukt dat niet, dan staat er een ingevulde mail klaar.
const MAIL = 'salute@wijnkoperijwijckevoort.com';
const form = document.getElementById('formulier'), fout = document.getElementById('fout'), inhoud = document.getElementById('inhoud');
const knop = form.querySelector('.knop'), knoptekst = knop.textContent;
const consult = form.dataset.naar.endsWith('wijnconsult');

const MELDING = {
  zaak: 'Vul de naam van je zaak in.',
  kvk: 'Een KvK-nummer heeft acht cijfers.',
  naam: 'Vul je naam in.',
  mail: 'Vul een geldig e-mailadres in, zoals naam@zaak.nl.',
};
const REDEN = {
  'te-groot': 'Je menukaart is groter dan 10 MB. Kies een kleiner bestand of plak een link.',
  'soort-bestand': 'Dit bestand kunnen we niet openen. Kies een pdf, Word-bestand of foto.',
  'geen-kaart': 'Kies je menukaart of plak een link.',
  onvolledig: 'Niet alles is goed ingevuld. Kijk de velden na.',
};

function zegFout(tekst, veld) {
  fout.textContent = tekst; fout.hidden = false;
  form.querySelectorAll('[aria-invalid]').forEach((v) => v.removeAttribute('aria-invalid'));
  if (veld) { veld.setAttribute('aria-invalid', 'true'); veld.focus(); }
}
function maakBlad(kop, ...delen) {
  const h = document.createElement('h1'); h.textContent = kop; h.tabIndex = -1;
  const p = delen.map((d) => { const e = document.createElement('p'); e.append(...[].concat(d)); return e; });
  inhoud.replaceChildren(h, ...p); window.scrollTo(0, 0); h.focus({ preventScroll: true });
}
const link = (tekst, href, klas) => { const a = document.createElement('a'); a.textContent = tekst; a.href = href; if (klas) a.className = klas; return a; };

// De mail als het versturen via de site niet lukt
function viaMail(data) {
  const v = (n) => String(data.get(n) || '').trim();
  const regels = consult
    ? ['Hallo,', '', 'Ik wil graag een wijnconsult bij mijn menukaart.', '', 'Zaak: ' + v('zaak'), 'E-mail: ' + v('mail'), 'Link naar de menukaart: ' + v('link'), 'Let op: ' + v('wens')]
    : ['Hallo,', '', 'Ik wil graag klant worden.', '', 'Soort zaak: ' + (v('soort') === 'winkel' ? 'Speciaalzaak' : 'Horeca'), 'Zaak: ' + v('zaak'), 'KvK-nummer: ' + v('kvk'), 'Naam: ' + v('naam'), 'E-mail: ' + v('mail'), 'Mail over nieuwe wijnen: ' + (data.get('nieuws') ? 'ja' : 'nee')];
  const href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent((consult ? 'Wijnconsult voor ' : 'Klant worden: ') + v('zaak')) + '&body=' + encodeURIComponent(regels.join('\r\n'));
  maakBlad('Nog één stap', 'Er staat een mail voor je klaar, met alles wat je hebt ingevuld. ' + (consult && data.get('kaart') && data.get('kaart').size ? 'Voeg je menukaart toe en verstuur hem.' : 'Je hoeft hem alleen nog te versturen.'), link('Open de mail', href, 'knop'), ['Opent er niets? Mail ons op ', link(MAIL, 'mailto:' + MAIL), '.']);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form), kaart = data.get('kaart');
  if (consult && !(kaart && kaart.size) && !String(data.get('link')).trim()) return zegFout(REDEN['geen-kaart'], document.getElementById('kaart'));
  if (kaart && kaart.size > 10 * 1024 * 1024) return zegFout(REDEN['te-groot'], document.getElementById('kaart'));
  const mis = [...form.elements].find((v) => v.willValidate && !v.checkValidity());
  if (mis) return zegFout(MELDING[mis.name] || REDEN.onvolledig, mis);

  fout.hidden = true; knop.disabled = true; knop.textContent = 'Even geduld';
  let uitslag = {};
  try { uitslag = await (await fetch(form.dataset.naar, { method: 'POST', body: data })).json(); } catch { /* geen verbinding: dan via de mail */ }
  knop.disabled = false; knop.textContent = knoptekst;

  if (uitslag.ok) {
    maakBlad(consult ? 'We gaan proeven' : 'Je aanvraag is binnen',
      consult ? 'Je menukaart is binnen. We zoeken er wijn bij en mailen je ons advies.' : 'We controleren je gegevens en mailen je zodra je account klaarstaat. Daarna koop je direct in via het Wijckevoort Wijnportaal.',
      link('Naar de homepage', '/', 'knop'));
  } else if (REDEN[uitslag.reden]) zegFout(REDEN[uitslag.reden]);
  else viaMail(data);
});
