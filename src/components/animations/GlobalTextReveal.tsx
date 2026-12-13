"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const REVEAL_SELECTOR = [
  "h2",
  "h3",
  "p",
  ".lead-copy",
  ".intro-meta-row",
  ".intro-media",
  ".industry-list li",
  ".industry-stage",
  ".calc-controls",
  ".calc-results",
  ".values-item",
  ".values-photo",
  ".vm-block",
  ".clients-marquee-wrap",
  ".cta-actions",
  ".statement-box",
  ".value-card",
  ".statutory-item",
  ".internal-media",
  ".internal-subnav-link",
  ".svc-card",
  ".svc-highlight-item",
  ".svc-quote-box",
  ".svc-sectors-box",
  ".client-card",
  ".contact-card",
  ".enquiry-form",
].join(", ");

export function GlobalTextReveal() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const main = document.getElementById("main-content");
        if (!main) return;

        const targets = Array.from(
          main.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
        ).filter((el) => {
          if (el.closest(".hero-section")) return false;
          if (el.closest(".expand-section")) return false;
          if (el.closest(".service-parallax-row")) return false;
          if (el.closest("[data-no-text-reveal='true']")) return false;
          // Avoid double-animating paragraphs nested inside an already-animated card/block
          if (
            el.tagName === "P" &&
            (el.closest(".calc-results") ||
              el.closest(".calc-controls") ||
              el.closest(".values-item") ||
              el.closest(".value-card") ||
              el.closest(".statutory-item") ||
              el.closest(".svc-card") ||
              el.closest(".svc-quote-box") ||
              el.closest(".client-card") ||
              el.closest(".contact-card") ||
              el.closest(".statement-box") ||
              el.closest(".industry-stage") ||
              el.closest(".vm-block"))
          ) {
            return false;
          }
          return true;
        });

        targets.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power3.out",
              overwrite: "auto",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        ScrollTrigger.refresh();
      });

      return () => mm.revert();
    },
    { dependencies: [pathname] }
  );

  return null;
}
