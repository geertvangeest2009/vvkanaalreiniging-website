import { Arrow } from "./icons";
import type { ReactNode } from "react";
import { mailHref } from "../lib/business";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  text: string;
  actionLabel?: string;
  actionHref?: string;
  showAction?: boolean;
};

export default function PageHero({ eyebrow, title, text, actionLabel = "Stuur een e-mail", actionHref = mailHref, showAction = true }: PageHeroProps) {
  const external = actionHref.startsWith("https://");
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <p className="eyebrow"><span /> {eyebrow}</p>
        <h1>{title}</h1>
      </div>
      <div className="page-hero-aside">
        <p>{text}</p>
        {showAction && <a className="button button-primary" href={actionHref} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{actionLabel} <Arrow /></a>}
      </div>
    </section>
  );
}
