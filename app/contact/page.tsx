import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import { Mail, Check, Arrow, Phone, WhatsApp } from "../components/icons";
import { business, mailHref, telHref } from "../lib/business";

import { whatsappHref } from "../components/whatsapp-link";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Neem via telefoon, WhatsApp of e-mail contact op met VVkanaalreiniging in het Westland en omstreken.",
};

export default function ContactPage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <section className="contact-hub section" id="contactopties">
        <h1 className="contact-page-title">Neem contact op</h1>
        <div className="contact-phone-panel"><div><p className="eyebrow"><span /> Rechtstreeks contact</p><a className="contact-phone-number" href={telHref}>{business.phoneDisplay}</a><p>{business.hours} · {business.area}</p></div><div><a className="button button-primary" href={telHref}><Phone /> Bellen</a><a className="button button-primary" href={whatsappHref} target="_blank" rel="noreferrer"><WhatsApp /> WhatsApp</a></div></div>
        <div className="contact-methods contact-methods-live">
          <article><span>01</span><div className="contact-method-icon"><Mail /></div><p className="eyebrow"><i /> Rechtstreeks naar Sil en Sam</p><h2>Een vraag of<br />afspraak maken?</h2><p>Vertel wat je wilt laten reinigen en waar.</p><a href={mailHref}>{business.email}<Arrow /></a></article>
          <article><span>02</span><div className="contact-method-icon"><Check /></div><p className="eyebrow"><i /> Zo kunnen we je helpen</p><h2>Dit is handig<br />om te vermelden.</h2><ul className="contact-checklist"><li>Je naam en woonplaats</li><li>Het type woning of gebouw</li><li>Wat je merkt aan de ventilatie</li></ul><p>We bespreken de werkzaamheden en bevestigen de prijs en datum vooraf.</p></article>
        </div>
        <p className="contact-region-note"><span /> Werkgebied: Westland en omstreken · voor woningen, VvE&apos;s, verhuurders</p>
        <p className="contact-region-note">KvK: {business.chamberOfCommerce}</p>
      </section>

      <SiteFooter />
    </main>
  );
}
