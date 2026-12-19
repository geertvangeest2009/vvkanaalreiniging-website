# VVkanaalreiniging – statische website

Dit is de website van vvkanaalreiniging.nl als **statische site**: geen server, geen database en geen beheeromgeving.
Bezoekers zien precies dezelfde pagina's, teksten, foto's, opmaak en bewegingen als op de huidige site.

## Wat is er veranderd ten opzichte van de export?

- Beheer (`/beheer`, `/login`), de inlogcode en de API-routes zijn verwijderd.
- De SQLite-database, Docker-bestanden en databasescripts zijn verwijderd.
- Reviews staan in `app/lib/google-reviews.json` en worden elke dag automatisch aangevuld met nieuwe Google-reviews (zie hieronder).
- `next.config.ts` maakt nu een statische export (`output: "export"`).
- `/afspraak` en `/werk-in-beeld` sturen nog steeds door, via `public/_redirects` en in de pagina zelf.

## Iets aanpassen

| Wat | Bestand |
| --- | --- |
| Homepage | `app/page.tsx` |
| Telefoon, e-mail, KvK | `app/lib/business.ts` |
| Pakketten en prijzen | `app/lib/package.ts`, `app/diensten/page.tsx` |
| Google-reviews | `app/lib/google-reviews.json` (wordt automatisch bijgewerkt) |
| Menu en footer | `app/components/site-header.tsx`, `app/components/site-footer.tsx` |
| Opmaak | `app/styles/` |
| Foto's en lettertypen | `public/` |

Daarna opnieuw bouwen:

```sh
npm ci
npm run build
```

De kant-en-klare website staat dan in de map `out/`.

## Online zetten (GitHub Pages)

De live site draait op GitHub Pages, vanaf de branch `gh-pages` van deze repository. Zet na `npm run build` de inhoud van `out/` op die branch (zonder `_redirects`, dat is alleen voor Netlify). Het bestand `CNAME` zorgt voor het eigen domein vvkanaalreiniging.nl. Het bestand `.nojekyll` is nodig, want anders laat GitHub de map `_next` weg.
Tijdens het bewerken kun je `npm run dev` gebruiken en `http://localhost:3000` openen.

## Google-reviews automatisch bijwerken

Elke ochtend draait de GitHub Action **Google-reviews bijwerken** (`.github/workflows/google-reviews.yml`). Die vraagt bij Google de nieuwste reviews op (Places API), zet nieuwe reviews in `app/lib/google-reviews.json`, bouwt de site opnieuw en zet hem op `gh-pages`. Zijn er geen nieuwe reviews, dan gebeurt er niets.

- Nodig: repository secret `GOOGLE_PLACES_API_KEY` (Settings → Secrets and variables → Actions). Zonder sleutel slaat de Action het ophalen over.
- Google geeft per keer maximaal 5 reviews (de meest recente). Omdat de Action dagelijks draait, wordt elke nieuwe review toch opgeslagen; oude reviews blijven staan.
- Een review niet tonen: zet `"hidden": true` bij die review in `google-reviews.json`.
- Handmatig starten: tabblad **Actions** → **Google-reviews bijwerken** → **Run workflow**.
- Let op: de Action bouwt de site vanaf `main`. Zet dus geen wijzigingen live die nog niet op `main` staan, anders overschrijft de volgende run ze.
