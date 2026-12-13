"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "@/styles/splash.css";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const horizonPathRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    if (!overlayRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      // Draw outer gold SVG ring
      if (ringRef.current) {
        const length = ringRef.current.getTotalLength();
        gsap.set(ringRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        tl.to(
          ringRef.current,
          { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" },
          0
        );
      }

      // Trace industrial skyline path at bottom
      if (horizonPathRef.current) {
        const hLen = horizonPathRef.current.getTotalLength();
        gsap.set(horizonPathRef.current, {
          strokeDasharray: hLen,
          strokeDashoffset: hLen,
        });
        tl.to(
          horizonPathRef.current,
          { strokeDashoffset: 0, duration: 1.05, ease: "power2.out" },
          0.1
        );
      }

      // Reveal KBM monogram, stars, and wordmark
      tl.from(
        ".splash-monogram, .splash-star",
        {
          scale: 0.72,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "back.out(1.6)",
          transformOrigin: "center center",
        },
        0.35
      );

      tl.from(
        ".splash-wordmark, .splash-tagline",
        {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power3.out",
        },
        0.48
      );

      if (progressRef.current) {
        tl.to(
          progressRef.current,
          { scaleX: 1, duration: 1.05, ease: "power2.inOut" },
          0.15
        );
      }

      // Curtain wipe reveal upward
      tl.to(
        overlayRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.65,
          ease: "power4.inOut",
        },
        "+=0.22"
      );
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="splash-overlay"
      role="status"
      aria-label="Loading KBM Manpower Supply"
    >
      <svg
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="splash-svg-logo"
        aria-hidden="true"
      >
        {/* Slowly rotating dashed precision ring */}
        <circle
          cx="64"
          cy="64"
          r="58"
          stroke="rgba(212,168,42,0.35)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          className="splash-ring-dash"
        />

        {/* Animated stroke-draw gold emblem ring */}
        <circle
          ref={ringRef}
          cx="64"
          cy="64"
          r="48"
          stroke="#d4a82a"
          strokeWidth="2.4"
          transform="rotate(-90 64 64)"
        />

        {/* Inner subtle ring */}
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />

        {/* Two subtle gold stars echoing KBM emblem */}
        <polygon
          className="splash-star"
          points="28,64 30,68 34,68 31,70 32,74 28,72 24,74 25,70 22,68 26,68"
          fill="#d4a82a"
        />
        <polygon
          className="splash-star"
          points="100,64 102,68 106,68 103,70 104,74 100,72 96,74 97,70 94,68 98,68"
          fill="#d4a82a"
        />

        {/* KBM monogram */}
        <text
          x="64"
          y="71"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="24"
          fontWeight="800"
          letterSpacing="2"
          className="splash-monogram"
        >
          KBM
        </text>
      </svg>

      <div>
        <p className="splash-wordmark">KBM Manpower Supply</p>
        <p className="splash-tagline">The People Behind Every Operation</p>
      </div>

      <div className="splash-rail" aria-hidden="true">
        <div ref={progressRef} className="splash-progress" />
      </div>

      {/* Bottom animated SVG skyline line-trace */}
      <svg
        viewBox="0 0 1440 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="splash-horizon"
        aria-hidden="true"
      >
        <path
          ref={horizonPathRef}
          d="M0 98 H120 V56 L170 72 V56 L220 72 V34 H238 V72 H300 V98 H420 V42 H490 V98 H620 V64 H700 V98 H840 V30 L904 16 V98 H1010 V52 H1110 V98 H1230 V60 L1295 42 L1360 60 V98 H1440"
          stroke="#d4a82a"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
