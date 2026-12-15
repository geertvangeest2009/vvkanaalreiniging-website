import type { Metadata } from "next";
import { business } from "./lib/business";
import SiteMotion from "./components/site-motion";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "VVkanaalreiniging | Ventilatiekanalen reinigen in Westland en omstreken",
    template: "%s | VVkanaalreiniging",
  },
  description: "VVkanaalreiniging inspecteert de ventilatiebox, reinigt de box, kanalen en ventielen en geeft ventilatieadvies in het Westland en omstreken.",
  icons: {
    icon: [
      { url: "/vv-favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/vv-favicon-48.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/vv-favicon-48.png",
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: business.name,
    title: "VVkanaalreiniging",
    description: "Inspectie en reiniging van ventilatiebox, kanalen en ventielen en ventilatieadvies in het Westland en omstreken.",
  },
  twitter: {
    card: "summary",
    title: "VVkanaalreiniging",
    description: "Ventilatiekanalen reinigen in het Westland en omstreken.",
  },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  description: "Inspectie en reiniging van ventilatiebox, ventilatiekanalen en ventielen, WTW-units reinigen en filters verwisselen, ventilatiebox vervangen en ventilatieadvies.",
  url: business.siteUrl,
  logo: `${business.siteUrl}/vv-kanaalreiniging-logo.jpeg`,
  ...(business.phoneInternational ? { telephone: business.phoneInternational } : {}),
  ...(business.email ? { email: business.email } : {}),
  areaServed: [{ "@type": "AdministrativeArea", name: "Westland" }, ...[...business.places, ...business.nearbyPlaces].map(name => ({ "@type": "City", name }))],
  founder: [{ "@type": "Person", name: "Sil" }, { "@type": "Person", name: "Sam" }],
  knowsAbout: ["Inspectie ventilatiebox", "Reinigen ventilatiebox", "Reinigen ventilatiekanalen", "Reinigen ventielen", "Ventilatieadvies", "Reinigen WTW-unit", "Filters WTW-unit verwisselen", "Ventilatiebox vervangen"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body>
        <a className="skip-link" href="#main-content">Direct naar de inhoud</a>
        {children}
        <SiteMotion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
