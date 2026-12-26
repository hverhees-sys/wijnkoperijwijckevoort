// Wijnkoperij Wijckevoort: wijnkaartjes, schenkkaart en menu.
const $ = (id) => document.getElementById(id);
const maak = (soort, klas, tekst) => { const e = document.createElement(soort); if (klas) e.className = klas; if (tekst) e.textContent = tekst; return e; };

// ---- Schenkkaart
function toon(wijn) {
  $('kaart-foto').src = '/img/' + wijn.foto;
  $('kaart-foto').alt = 'Fles ' + wijn.naam + ' uit ' + wijn.streek;
  $('kaart-graden').textContent = wijn.graden + ' graden';
  $('kaart-open').textContent = wijn.open;
  $('kaart-open-uitleg').textContent = wijn.uitleg || (wijn.open === 'Meteen schenken' ? 'Deze hoeft niet te luchten.' : 'Zo krijgt hij lucht en gaat hij geuren.');
  $('kaart-glas').textContent = wijn.glas;
  $('kaart-glas-uitleg').textContent = wijn.schenk || 'Schenk het glas voor een derde vol.';
  $('kaart-erbij').textContent = wijn.erbij;
  [...$('namen').children].forEach((k) => k.setAttribute('aria-pressed', String(k.textContent === wijn.naam)));
}
window.WIJNEN.forEach((wijn) => {
  const knop = maak('button', '', wijn.naam);
  knop.type = 'button';
  knop.addEventListener('click', () => toon(wijn));
  $('namen').append(knop);

  // ---- Wijnkaartje: een klik toont hoe je hem schenkt
  const kaartje = maak('a', 'wijn');
  kaartje.href = '#schenkkaart';
  kaartje.addEventListener('click', () => toon(wijn));
  const foto = maak('img');
  foto.src = '/img/' + wijn.foto; foto.alt = ''; foto.width = 760; foto.height = 950; foto.loading = 'lazy';
  const plek = maak('p', '', wijn.streek + ', ');
  plek.append(maak('span', 'heel', wijn.land));
  kaartje.append(foto, maak('h3', '', wijn.naam), plek);
  $('wijnlijst').append(kaartje);
});
toon(window.WIJNEN.find((w) => w.naam === window.EERSTE_WIJN) || window.WIJNEN[0]);

// ---- Menu op de telefoon
const menu = $('menu'), menuknop = $('menuknop');
const zetMenu = (open) => { menu.classList.toggle('open', open); menuknop.setAttribute('aria-expanded', String(open)); };
menuknop.addEventListener('click', () => zetMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) zetMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') zetMenu(false); });
