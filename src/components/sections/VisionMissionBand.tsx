"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { COMPANY } from "@/config/company";
import "@/styles/sections.css";

export function VisionMissionBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".vm-block", {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="surface-mist section-py" style={{ backgroundColor: "var(--mist-deep)", borderBlock: "1px solid var(--hairline-dark)" }}>
      <div className="container-fluid">
        <div className="vm-grid">
          <div className="vm-block">
            <h2 className="vm-heading">Vision</h2>
            <p className="vm-quote">{COMPANY.vision}</p>
          </div>
          <div className="vm-block">
            <h2 className="vm-heading">Mission</h2>
            <p className="vm-quote">{COMPANY.mission}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
