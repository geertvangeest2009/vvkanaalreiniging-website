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
    intro: "Alle onderstaande werkzaamheden horen bij dit pakket. Je hoeft geen losse diensten te kiezen.",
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
    intro: "Heb je een WTW-unit (warmteterugwinunit)? Dan reinigen we de unit en de kanalen, en verwisselen we ook de filters. De prijs hangt af van de grootte van de kanalen.",
    priceNote: "Prijs op aanvraag",
    items: [
      "Inspectie WTW-unit",
      "Reinigen WTW-unit",
      "Reinigen kanalen",
      "Filters verwisselen",
      "Advies over onderhoud",
    ],
  },
];
