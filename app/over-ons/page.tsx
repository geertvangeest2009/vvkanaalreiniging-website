import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import PageHero from "../components/page-hero";
import { Arrow, Check, Mail, Phone, WhatsApp } from "../components/icons";
import { whatsappHref } from "../components/whatsapp-link";
import { business, mailHref, telHref } from "../lib/business";

export const metadata: Metadata = {
  alternates: { canonical: "/over-ons" },
  title: "Over ons",
  description: "Maak kennis met VVkanaalreiniging in het Westland en omstreken.",
};

export default function OverOnsPage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <PageHero
        eyebrow="VVkanaalreiniging"
        title={<>Maak kennis met ons.<br /><em>Eén duidelijke aanpak.</em></>}
        text="Bij VVkanaalreiniging staan persoonlijk contact, duidelijke afspraken en een schoon ventilatiesysteem centraal."
        actionLabel="Neem contact op"
        actionHref="#contactopties"
      />

      <section className="founders-section founders-page">
        <div className="founders-brand-panel">
          <p className="founders-intro-label">Samen VVkanaalreiniging</p>
          <div><p><span>V.</span><strong>Veldhoven</strong></p><p><span>V.</span><strong>Verhagen</strong></p></div>
          <small>Sil &amp; Sam · VVkanaalreiniging</small>
        </div>
        <div className="founders-copy">
          <p className="eyebrow"><span /> De mensen achter VVkanaalreiniging</p>
          <h2>Persoonlijk contact.<br />Gewoon goed <em>geregeld.</em></h2>
          <p>VVkanaalreiniging is een kleinschalig bedrijf met ervaring in ventilatie en techniek. We bespreken wat je nodig hebt en maken duidelijke afspraken over het werk.</p>
          <div className="founders-values"><span><Check /> Ervaring in techniek</span><span><Check /> Vooraf duidelijkheid</span></div>
          <a className="button button-primary" href="#contactopties">Neem contact op <Arrow /></a>
        </div>
      </section>

      <section className="values-section section">
        <div className="values-heading"><p className="eyebrow"><span /> Waar we voor staan</p><h2>Klein bedrijf.<br /><em>Korte lijnen.</em></h2></div>
        <div className="values-grid">
          <article><span>01</span><h3>Persoonlijk</h3><p>We denken met je mee en nemen de tijd voor je vraag.</p></article>
          <article><span>02</span><h3>Duidelijk</h3><p>Je weet vooraf wat het reinigingspakket inhoudt, wat de prijs is en wanneer we langskomen.</p></article>
          <article><span>03</span><h3>Vakkundig</h3><p>Ervaring in ventilatie en techniek vormt de basis van iedere inspectie, reiniging en ons ventilatieadvies.</p></article>
        </div>
      </section>

      <section className="about-contact-strip" id="contactopties">
        <div className="about-contact-heading">
          <p><b>Neem contact op</b><span>We helpen je graag met je vraag.</span></p>
        </div>
        <div className="about-contact-actions">
          {business.phoneInternational && <a href={whatsappHref} target="_blank" rel="noreferrer"><i><WhatsApp /></i><span>WhatsApp</span><Arrow /></a>}
          {business.phoneInternational && <a href={telHref} aria-label={`Bel ${business.name}`}><i><Phone /></i><span>Bellen</span><Arrow /></a>}
          <a href={mailHref} aria-label={`E-mail ${business.name}`}><i><Mail /></i><span>E-mailen</span><Arrow /></a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
