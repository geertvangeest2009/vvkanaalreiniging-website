// Haalt de nieuwste Google-reviews op via de Google Places API (New) en voegt nieuwe
// reviews toe aan app/lib/google-reviews.json. Bestaande reviews blijven staan.
//
// Nodig: omgevingsvariabele GOOGLE_PLACES_API_KEY.
// Optioneel: GOOGLE_PLACE_ID (standaard staat het Place ID van het bedrijf hieronder).
//
// Let op: Google geeft per keer maximaal 5 reviews terug. Omdat dit script elke dag draait
// en nieuwe reviews bewaart, komt elke nieuwe review er toch bij.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../app/lib/google-reviews.json", import.meta.url);
const KEY = process.env.GOOGLE_PLACES_API_KEY;
// Place ID van "V.V kanaalreiniging" op Google (hoort bij de review-link g.page/r/Ce5zXPPmuqiaEBM).
const DEFAULT_PLACE_ID = "ChIJJfqqMKRyG0oR7nNc8-a6qJo";
const SEARCH_QUERY = "V.V kanaalreiniging";
const MONTHS = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

if (!KEY) {
  console.log("Geen GOOGLE_PLACES_API_KEY ingesteld; reviews niet bijgewerkt.");
  process.exit(0);
}

async function api(path, { method = "GET", fieldMask, body } = {}) {
  const res = await fetch(`https://places.googleapis.com/v1/${path}`, {
    method,
    headers: { "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": fieldMask, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Places API ${res.status}: ${JSON.stringify(json)}`);
  return json;
}

async function findPlaceId() {
  const fixed = process.env.GOOGLE_PLACE_ID || DEFAULT_PLACE_ID;
  if (fixed) return fixed;
  const { places = [] } = await api("places:searchText", {
    method: "POST",
    fieldMask: "places.id,places.displayName,places.formattedAddress",
    body: { textQuery: SEARCH_QUERY, languageCode: "nl", regionCode: "NL" },
  });
  if (!places.length) throw new Error(`Bedrijf "${SEARCH_QUERY}" niet gevonden op Google.`);
  console.log(`Gevonden: ${places[0].displayName?.text} (${places[0].formattedAddress}), place id ${places[0].id}`);
  return places[0].id;
}

const normalize = s => (s ?? "").toLowerCase().replace(/\s+/g, " ").trim();
const dateLabel = iso => { const d = new Date(iso); return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };

const placeId = await findPlaceId();
const place = await api(`places/${placeId}?languageCode=nl&regionCode=NL`, { fieldMask: "reviews" });
const fetched = (place.reviews ?? []).map(r => ({
  googleId: r.name,
  name: r.authorAttribution?.displayName ?? "Google-gebruiker",
  rating: r.rating,
  // originalText is de tekst zoals de klant hem schreef; text kan door Google vertaald zijn.
  text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
  publishedAt: r.publishTime,
}));

const data = JSON.parse(readFileSync(FILE, "utf8"));
let added = 0, updated = 0;
for (const r of fetched) {
  const index = data.reviews.findIndex(e => (e.googleId && e.googleId === r.googleId) || normalize(e.name) === normalize(r.name));
  if (index !== -1) {
    const existing = data.reviews[index];
    // Vul ontbrekende gegevens aan of werk een aangepaste review bij; laat handmatige keuzes (hidden, reviewHref) staan.
    const next = { ...existing, googleId: r.googleId, rating: r.rating };
    if (r.text) { next.text = r.text; delete next.excerpt; }
    if (r.publishedAt) { next.publishedAt = r.publishedAt; next.dateLabel = dateLabel(r.publishedAt); }
    if (JSON.stringify(next) !== JSON.stringify(existing)) { data.reviews[index] = next; updated++; }
    continue;
  }
  if (!r.text) continue; // alleen sterren zonder tekst: niet tonen
  data.reviews.push({
    id: `google-${r.googleId.split("/").pop()}`,
    googleId: r.googleId,
    name: r.name,
    rating: r.rating,
    text: r.text,
    dateLabel: dateLabel(r.publishedAt),
    publishedAt: r.publishedAt,
  });
  added++;
}

// Nieuwste eerst. Reviews zonder datum houden hun volgorde, achter de gedateerde.
data.reviews = data.reviews
  .map((r, i) => [r, i])
  .sort(([a, i], [b, j]) => (a.publishedAt && b.publishedAt ? b.publishedAt.localeCompare(a.publishedAt) : a.publishedAt ? -1 : b.publishedAt ? 1 : i - j))
  .map(([r]) => r);

writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
console.log(`${fetched.length} reviews opgehaald: ${added} nieuw, ${updated} bijgewerkt.`);
