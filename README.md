# VVkanaalreiniging – statische website

Dit is de website van vvkanaalreiniging.nl als **statische site**: geen server, geen database en geen beheeromgeving.
Bezoekers zien precies dezelfde pagina's, teksten, foto's, opmaak en bewegingen als op de huidige site.

## Wat is er veranderd ten opzichte van de export?

- Beheer (`/beheer`, `/login`), de inlogcode en de API-routes zijn verwijderd.
- De SQLite-database, Docker-bestanden en databasescripts zijn verwijderd.
- Reviews komen alleen nog uit `app/lib/google-reviews.ts` (dat waren ook al de reviews die bezoekers zagen).
- `next.config.ts` maakt nu een statische export (`output: "export"`).
- `/afspraak` en `/werk-in-beeld` sturen nog steeds door, via `public/_redirects` en in de pagina zelf.

## Iets aanpassen

| Wat | Bestand |
| --- | --- |
| Homepage | `app/page.tsx` |
| Telefoon, e-mail, KvK | `app/lib/business.ts` |
| Pakketten en prijzen | `app/lib/package.ts`, `app/diensten/page.tsx` |
| Google-reviews | `app/lib/google-reviews.ts` |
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
