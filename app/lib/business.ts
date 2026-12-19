export const business = {
  name: "VVkanaalreiniging",
  founders: "Sil en Sam",
  legalName: "VVkanaalreiniging",
  phoneDisplay: "06 2457 1437",
  phoneInternational: "+31624571437" as string,
  email: "info@vvkanaalreiniging.nl",
  area: "Westland en omstreken",
  places: ["Naaldwijk", "'s-Gravenzande", "Monster", "Wateringen", "De Lier", "Honselersdijk", "Poeldijk", "Maasdijk", "Kwintsheul", "Ter Heijde"],
  // Zelfde servicegebied als het Google Bedrijfsprofiel (naast Westland)
  nearbyPlaces: ["Den Haag", "Delft", "Rijswijk", "Maassluis", "Vlaardingen", "Hoek van Holland"],
  address: "Nog in te vullen",
  chamberOfCommerce: "42012930",
  vatId: "Nog in te vullen",
  hours: "Werkzaam op afspraak",
  siteUrl: "https://vvkanaalreiniging.nl",
} as const;

export const telHref = business.phoneInternational ? `tel:${business.phoneInternational}` : "/contact#contactopties";
export const mailHref = business.email ? `mailto:${business.email}` : "/contact#contactopties";
