# Wijnkoperij Wijckevoort, website

De website van Wijnkoperij Wijckevoort. Alles in de map `public` komt live op https://wijnkoperijwijckevoort.com.

## Zo werkt het

- De site is één pagina: `public/index.html`. Daarnaast zijn er `privacy.html` en `404.html`. De opmaak staat voor alle pagina's in `public/style.css`.
- De site draait bij Cloudflare als Worker `wijnkoperijwijckevoort`. Er is geen build-stap: de map `public` wordt geplaatst zoals hij is.
- `src/index.js` kijkt bij elk bezoek eerst mee en stuurt www, andere domeinen en onbeveiligde bezoeken (http) door naar https://wijnkoperijwijckevoort.com.
- `wrangler.jsonc` vertelt Cloudflare welke map de site is. De naam in dat bestand moet gelijk blijven aan de naam van de Worker.
- Zodra deze repository in Cloudflare aan de Worker is gekoppeld (Settings, Builds), komt elke wijziging op de branch `main` vanzelf live.

## Aanpassen

- **Wijnen:** staan in `public/wijnen.js`, één regel per wijn. De kaartjes en de schenkkaart volgen vanzelf. Een foto hoort in `public/img`, staand, het liefst 760 bij 950 pixels.
- **Tekst:** staat in `public/index.html`.
- **Kleuren en letters:** staan bovenaan `public/style.css`. Nachtgroen `#10291F`, messing `#C9A24A`, maanlicht `#F6EBCF`, linnen `#F3EAD3`, papier `#FBF6EA`.
- **Deelplaatje:** `public/og.jpg` verschijnt als je de link deelt.
- **Naam:** altijd voluit, Wijnkoperij Wijckevoort.

## Nog tijdelijk

- **De wijnen zijn voorbeelden.** Onder de kop "De wijnen" staat dat ook. Haal die zin weg zodra het echte assortiment erin staat.
- **Google laat de site nog niet zien.** Dat komt door de regel `X-Robots-Tag: noindex` in `public/_headers`. Haal die regel weg zodra de echte wijnen erop staan.
- **Klant worden** en **Mail je menukaart** openen een mail aan hallo@wijnkoperijwijckevoort.com, met regels om in te vullen. De teksten staan in `public/site.js`.
- Inloggen, bestellen, partijen en de menukaart-tool zijn ontworpen op het Claude-canvas "Wijnkoperij Wijckevoort", pagina "Website". Ze zijn nog niet gebouwd.

## Domein en e-mail

- wijnkoperijwijckevoort.com is het hoofddomein. www verwijst daarnaar door. Beide moeten in Cloudflare als Custom Domain aan de Worker hangen (Settings, Domains & Routes).
- De .nl verkoopt Cloudflare niet. Koop je hem ergens anders, zet dan de nameservers op Cloudflare en hang hem ook aan de Worker. Het script stuurt hem dan door.
- Alle mail aan @wijnkoperijwijckevoort.com komt binnen via Email Routing in Cloudflare, met een catch-all.

## Goed om te weten

- De site laadt niets van buiten: geen externe lettertypen, geen trackers, geen cookies. `public/_headers` staat dat ook niet toe.
- De foto's zijn met de computer gemaakt. De etiketten bestaan niet echt.
- De lettertypen zijn EB Garamond en Instrument Sans (SIL Open Font License, zie `public/fonts/OFL.txt`).
