import { business, mailHref, telHref } from "../lib/business";
import { whatsappHref } from "./whatsapp-link";

export default function ContactActions({ light = false }: { light?: boolean }) {
  if (!business.phoneInternational && !business.email) {
    return <div className="direct-contact-actions"><p>Het telefoonnummer voor WhatsApp en het e-mailadres volgen binnenkort.</p></div>;
  }
  return (
    <div className="direct-contact-actions">
      {business.phoneInternational && <div><a className={`button ${light ? "button-light" : "button-primary"}`} href={whatsappHref} target="_blank" rel="noreferrer">Stuur een WhatsApp</a><small>{business.phoneDisplay}</small></div>}
      <div><a className={`button ${light ? "button-light" : "button-primary"}`} href={telHref}>Bel ons</a><small>{business.phoneDisplay}</small></div>
      <div><a className={`button ${light ? "button-light" : "button-primary"}`} href={mailHref}>Stuur een e-mail</a><small>{business.email}</small></div>
    </div>
  );
}
