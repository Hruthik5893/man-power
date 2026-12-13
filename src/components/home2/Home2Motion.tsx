"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Home2MotionProps {
  children: ReactNode;
}

export function Home2Motion({ children }: Home2MotionProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance
        gsap.from(
          ".h2-hero-title, .h2-hero-lead, .h2-hero-actions, .h2-hero-meta > div",
          {
            y: 28,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform",
          }
        );

        // Hero portrait gentle vertical parallax on scroll
        gsap.fromTo(
          ".h2-main-img img",
          { scale: 1.1, yPercent: -4 },
          {
            scale: 1,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: ".h2-hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        // Manifesto horizontal editorial reveal
        gsap.from(".h2-manifesto-text", {
          x: -36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".h2-manifesto",
            start: "top 86%",
            once: true,
          },
        });

        // Service matrix staggered reveal
        gsap.from(".h2-matrix-cell", {
          y: 34,
          opacity: 0,
          duration: 0.65,
          stagger: { amount: 0.55, from: "start" },
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".h2-matrix-grid",
            start: "top 84%",
            once: true,
          },
        });

        // Sectors mosaic clip-path wipe reveal
        gsap.fromTo(
          ".h2-sector-tile",
          { clipPath: "inset(14% 0% 0% 0%)", opacity: 0.4, y: 24 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".h2-sectors-grid",
              start: "top 84%",
              once: true,
            },
          }
        );

        // Clients cards reveal
        gsap.from(".client-card", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".clients-grid",
            start: "top 86%",
            once: true,
          },
        });

        // Contact strip reveal
        gsap.from(".h2-contact-row", {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".h2-contact-strip",
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} data-no-text-reveal="true">
      {children}
    </div>
  );
}
