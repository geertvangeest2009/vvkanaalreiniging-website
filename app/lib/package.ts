export type CleaningPackage = {
  id: string;
  label: string;
  name: string;
  intro: string;
  price?: string;
  priceNote: string;
  items: readonly string[];
};

export const packages: readonly CleaningPackage[] = [
  {
    id: "ventilatie",
    label: "Pakket 1 · Ventilatiesysteem",
    name: "Uitgebreide reiniging",
    intro: "Alle werkzaamheden in het lijstje horen bij dit pakket. Je hoeft geen losse diensten te kiezen.",
    price: "€199",
    priceNote: "inclusief btw · voor het complete pakket",
    items: [
      "Inspectie ventilatiebox",
      "Reinigen ventilatiebox",
      "Reinigen ventilatiekanalen",
      "Reinigen ventielen",
      "Ventilatieadvies",
    ],
  },
  {
    id: "wtw",
    label: "Pakket 2 · Warmteterugwinning",
    name: "WTW reinigen",
    intro: "Heb je een WTW-unit (warmteterugwinunit)? Dan reinigen we de unit, de kanalen en de ventielen, en verwisselen we de filters. De prijs hangt af van de grootte van de kanalen.",
    priceNote: "Prijs op aanvraag",
    items: [
      "Inspectie WTW-unit",
      "Reinigen WTW-unit",
      "Reinigen kanalen",
      "Reinigen ventielen",
      "Filters verwisselen",
      "Advies over onderhoud",
    ],
  },
  {
    id: "ventilatiebox-vervangen",
    label: "Pakket 3 · Ventilatiebox",
    name: "Ventilatiebox vervangen",
    intro: "Is je ventilatiebox oud of kapot? Dan vervangen we hem door een nieuwe. Als je wilt, reinigen we meteen ook de kanalen.",
    priceNote: "Prijs op aanvraag",
    items: [
      "Oude ventilatiebox weghalen",
      "Nieuwe ventilatiebox plaatsen",
      "Aansluiten en controleren",
      "Optioneel: kanalen reinigen",
    ],
  },
];
