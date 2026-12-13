"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/expanding-about.css";

export function ExpandingAboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

          // Center image smoothly expands to full-screen viewport
          if (frameRef.current) {
            tl.to(
              frameRef.current,
              {
                width: "100vw",
                height: "100svh",
                duration: 1,
                ease: "power2.inOut",
              },
              0
            );
          }

          if (imgRef.current) {
            tl.fromTo(
              imgRef.current,
              { scale: 1.12 },
              { scale: 1, duration: 1, ease: "power2.out" },
              0
            );
          }

          if (scrimRef.current) {
            tl.to(
              scrimRef.current,
              { opacity: 0.92, duration: 0.45, ease: "power1.out" },
              0.52
            );
          }

        // Minimal About Us text reveals once image fills viewport
        if (overlayRef.current) {
          tl.to(
            overlayRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power3.out",
            },
            0.62
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about-expand"
      className="expand-section"
      aria-label="About KBM Manpower Supply"
    >
      <div className="expand-stage">
        <div ref={frameRef} className="expand-frame">
          <Image
            ref={imgRef}
            src={assetPath("/images/about-team.jpg")}
            alt="KBM Manpower Supply supervisors and engineers inside a manufacturing facility"
            fill
            sizes="100vw"
          />
          <div ref={scrimRef} className="expand-scrim" />

          <div ref={overlayRef} className="expand-overlay" data-no-text-reveal="true">
            <h2 className="expand-title">About Us</h2>
            <p className="expand-copy">
              Founded in {COMPANY.foundedYear} in Hyderabad. Dependable manpower
              and facility management for industrial, corporate and commercial
              operations.
            </p>
            <Link href="/about" className="btn-brass expand-link">
              Our story
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
