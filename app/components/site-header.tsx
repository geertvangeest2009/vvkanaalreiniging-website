"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BrandLogo from "./brand-logo";
import { Arrow, Mail, Phone, WhatsApp } from "./icons";
import { business, mailHref, telHref } from "../lib/business";

import { googleWriteReviewHref } from "../lib/google-reviews";
import { whatsappHref } from "./whatsapp-link";

const links = [
  { href: "/", label: "Home" },
  { href: "/diensten", label: "Onze pakketten" },
  { href: "/werkwijze", label: "Werkwijze" },
  { href: "/over-ons", label: "Over ons" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const contactButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      const state = String(window.scrollY > 16);
      if (headerRef.current && headerRef.current.dataset.scrolled !== state) {
        headerRef.current.dataset.scrolled = state;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open && !contactOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setContactOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (contactOpen) contactButton.current?.focus();
      else menuButton.current?.focus();
      setOpen(false);
      setContactOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open, contactOpen]);

  return (
    <>
    <header ref={headerRef} className={`site-header${open ? " menu-open" : ""}`}>
      <BrandLogo />
      <nav id="site-navigation" aria-label="Hoofdnavigatie">
        {links.map((link) => <a aria-current={pathname === link.href ? "page" : undefined} href={link.href} key={link.href} onClick={() => { setOpen(false); setContactOpen(false); }}>{link.label}</a>)}
      </nav>
      <div className="header-controls">
        <div className="header-contact">
          <button ref={contactButton} className="header-cta" type="button" aria-expanded={contactOpen} aria-controls="header-contact-menu" onClick={() => { setContactOpen(!contactOpen); setOpen(false); }}>
            Contacteer ons <span className="contact-toggle" aria-hidden="true">{contactOpen ? "−" : "+"}</span>
          </button>
          <div className={`contact-popover${contactOpen ? " is-open" : ""}`} id="header-contact-menu" inert={!contactOpen} aria-hidden={!contactOpen}>
            <div className="contact-popover-heading"><span>Direct contact met VVkanaalreiniging</span><b>Hoe kunnen we helpen?</b></div>
            <a href={telHref}><i><Phone /></i><span><b>Bel ons</b><small>{business.phoneDisplay}</small></span><Arrow /></a>
            <a href={whatsappHref} target="_blank" rel="noreferrer"><i><WhatsApp /></i><span><b>Stuur een WhatsApp</b><small>{business.phoneDisplay}</small></span><Arrow /></a>
            <a href={mailHref}><i><Mail /></i><span><b>Stuur een e-mail</b><small>{business.email}</small></span><Arrow /></a>
            <a href="/contact#contactopties"><i><Mail /></i><span><b>Contactgegevens</b><small>Bekijk de contactpagina</small></span><Arrow /></a>
            <a className="contact-popover-review" href={googleWriteReviewHref} target="_blank" rel="noopener noreferrer">Al bij je langs geweest? <b>Schrijf een review <Arrow /></b></a>
          </div>
        </div>
        <button ref={menuButton} className="menu-toggle" type="button" aria-label={open ? "Menu sluiten" : "Menu openen"} aria-expanded={open} aria-controls="site-navigation" onClick={() => { setOpen(!open); setContactOpen(false); }}><i /><i /></button>
      </div>
    </header>
    </>
  );
}
