"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { MagneticLink } from "@/components/animations/MagneticLink";
import { assetPath } from "@/lib/utils/asset";
import "@/styles/hero.css";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-min-anim", {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        });

        if (mediaRef.current) {
          gsap.fromTo(
            mediaRef.current,
            { scale: 1.06 },
            {
              scale: 1,
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="hero-section">
      <div ref={mediaRef} className="hero-video-wrap">
        <Image
          src={assetPath("/images/hero-industrial.jpg")}
          alt="KBM Manpower Supply industrial workforce"
          fill
          priority
          sizes="100vw"
          className="hero-poster-fallback"
          style={{ opacity: videoReady ? 0 : 1, transition: "opacity 0.6s ease" }}
        />

        {/* Drop your MP4 at public/videos/hero.mp4 to activate live background video */}
        <video
          className="hero-video-bg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assetPath("/images/hero-industrial.jpg")}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          aria-hidden="true"
        >
          <source src={assetPath("/videos/hero.mp4")} type="video/mp4" />
        </video>

        <div className="hero-video-scrim" />
      </div>

      <div className="hero-minimal-content">
        <div>
          <h1 className="hero-minimal-title hero-min-anim">
            People <em>Powering</em> Progress.
          </h1>
          <p className="hero-minimal-sub hero-min-anim">
            Manpower supply and facility management — Hyderabad.
          </p>
        </div>

        <div className="hero-minimal-actions hero-min-anim">
          <MagneticLink href="#services" className="btn-brass">
            Explore Services
            <ArrowRight size={16} aria-hidden="true" />
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}
