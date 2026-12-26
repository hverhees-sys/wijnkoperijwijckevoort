/**
 * Wijnkoperij Wijckevoort: de Worker achter wijnkoperijwijckevoort.com.
 *
 * Doet drie dingen:
 * 1. Stuurt bezoekers van de www-variant en andere gekoppelde domeinen (zoals
 *    straks de .nl) door naar het hoofddomein, met het pad erbij. Bezoekers
 *    zonder beveiligde verbinding (http) gaan daar ook heen.
 * 2. Mailt de formulieren van /account en /wijnconsult door. Het adres staat
 *    niet in de code, maar in Cloudflare als geheim met de naam MAIL_NAAR.
 *    Er wordt niets bewaard.
 * 3. Laat al het andere over aan de bestanden in de map public.
 */

const HOOFDDOMEIN = 'wijnkoperijwijckevoort.com';
const AFZENDER = { email: 'salute@wijnkoperijwijckevoort.com', name: 'Website Wijnkoperij Wijckevoort' };
const MAX_BESTAND = 10 * 1024 * 1024;
const BESTANDEN = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', heic: 'image/heic', webp: 'image/webp', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };

const antwoord = (status, reden) => Response.json({ ok: status === 200, reden }, { status, headers: { 'Cache-Control': 'no-store' } });

async function formulier(request, env, soort) {
  if (request.method !== 'POST') return antwoord(405, 'methode');
  // Alleen vanaf de eigen site
  if (request.headers.get('Origin') !== new URL(request.url).origin) return antwoord(403, 'herkomst');
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BESTAND + 100000) return antwoord(413, 'te-groot');

  let velden;
  try { velden = await request.formData(); } catch { return antwoord(400, 'onleesbaar'); }
  const regel = (naam, lengte = 200) => { const v = velden.get(naam); return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, lengte) : ''; };

  // Verborgen veld: een mens laat het leeg, een robot vult het in
  if (regel('website')) return antwoord(200);

  const zaak = regel('zaak'), mail = regel('mail');
  if (!zaak || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(mail)) return antwoord(400, 'onvolledig');

  let onderwerp, regels, bijlagen;
  if (soort === 'account') {
    const kvk = regel('kvk').replace(/\D/g, ''), naam = regel('naam');
    if (kvk.length !== 8 || !naam) return antwoord(400, 'onvolledig');
    onderwerp = 'Wil klant worden: ' + zaak;
    regels = ['Soort zaak: ' + (regel('soort') === 'winkel' ? 'Winkel' : 'Restaurant of café'), 'Zaak: ' + zaak, 'KvK-nummer: ' + kvk, 'Naam: ' + naam, 'E-mail: ' + mail, 'Mail over nieuwe wijnen: ' + (velden.get('nieuws') ? 'ja' : 'nee')];
  } else {
    const kaart = velden.get('kaart'), link = regel('link', 500), wens = velden.get('wens');
    const heeftKaart = kaart && typeof kaart !== 'string' && kaart.size > 0;
    if (!heeftKaart && !link) return antwoord(400, 'geen-kaart');
    onderwerp = 'Wijnconsult gevraagd: ' + zaak;
    regels = ['Zaak: ' + zaak, 'E-mail: ' + mail, 'Menukaart: ' + (heeftKaart ? 'zit bij deze mail' : 'geen bestand'), 'Link: ' + (link || 'geen'), '', 'Waar we op moeten letten:', (typeof wens === 'string' && wens.trim().slice(0, 3000)) || 'niets ingevuld'];
    if (heeftKaart) {
      const eind = kaart.name.split('.').pop().toLowerCase();
      if (!Object.hasOwn(BESTANDEN, eind)) return antwoord(415, 'soort-bestand');
      if (kaart.size > MAX_BESTAND) return antwoord(413, 'te-groot');
      bijlagen = [{ content: await kaart.arrayBuffer(), filename: 'menukaart.' + eind, type: BESTANDEN[eind], disposition: 'attachment' }];
    }
  }

  if (!env.EMAIL || !env.MAIL_NAAR) return antwoord(503, 'mail-staat-uit');
  try {
    await env.EMAIL.send({ to: env.MAIL_NAAR, from: AFZENDER, replyTo: mail, subject: onderwerp, text: regels.join('\n'), ...(bijlagen && { attachments: bijlagen }) });
  } catch (fout) {
    console.error('Mail niet verstuurd', fout.code || '', fout.message);
    return antwoord(502, 'mail-mislukt');
  }
  return antwoord(200);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Testadressen (workers.dev, localhost) blijven staan.
    const host = url.hostname.toLowerCase();
    const isTest = host.endsWith('.workers.dev') || host === 'localhost' || host === '127.0.0.1';
    if (!isTest && (host !== HOOFDDOMEIN || url.protocol === 'http:')) {
      return Response.redirect('https://' + HOOFDDOMEIN + url.pathname + url.search, 301);
    }

    if (url.pathname === '/api/account') return formulier(request, env, 'account');
    if (url.pathname === '/api/wijnconsult') return formulier(request, env, 'wijnconsult');
    // De pagina heette eerst /wijnadvies
    if (url.pathname === '/wijnadvies') return Response.redirect(url.origin + '/wijnconsult', 301);

    return env.ASSETS.fetch(request);
  },
};
