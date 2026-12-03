"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Progressive enhancement: server-rendered content is always visible.
export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/beheer")) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>([
      "main > section:not(.hero):not(.page-hero):not(.confidence):not(.booking-section):not(.legal-page) > :not(.section-kicker)",
      ".home-work-grid > a", ".process-heading", ".process-steps > article",
      ".values-grid > article", ".project-result-heading", ".project-pair > figure",
    ].join(",")));
    // Animate the smallest useful groups, never a group and its children together.
    const items = targets.filter((item) => !targets.some((other) => other !== item && item.contains(other)));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const item = entry.target as HTMLElement;
        item.dataset.motion = "visible";
        observer.unobserve(item);
      }
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

    for (const item of items) {
      const bounds = item.getBoundingClientRect();
      // Never hide visible content, anchor destinations or restored scroll positions.
      if (bounds.top < window.innerHeight || item.contains(document.activeElement)) continue;
      const siblings = Array.from(item.parentElement?.children ?? []);
      item.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(item), 3) * 65}ms`);
      item.dataset.motion = "pending";
      observer.observe(item);
    }

    const revealFocus = (event: FocusEvent) => {
      const item = (event.target as HTMLElement).closest<HTMLElement>('[data-motion="pending"]');
      if (item) {
        item.dataset.motion = "visible";
        observer.unobserve(item);
      }
    };
    const reset = () => {
      observer.disconnect();
      for (const item of items) {
        delete item.dataset.motion;
        item.style.removeProperty("--reveal-delay");
      }
    };
    const reduceMotion = () => { if (preference.matches) reset(); };
    document.addEventListener("focusin", revealFocus);
    preference.addEventListener("change", reduceMotion);
    return () => {
      reset();
      document.removeEventListener("focusin", revealFocus);
      preference.removeEventListener("change", reduceMotion);
    };
  }, [pathname]);

  return null;
}
