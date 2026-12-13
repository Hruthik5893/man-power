"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";
import gsap from "gsap";

interface MagneticLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  strength?: number;
  ariaLabel?: string;
}

export function MagneticLink({
  href,
  className = "",
  children,
  strength = 0.22,
  ariaLabel,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    gsap.to(ref.current, {
      x,
      y,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.45)",
      overwrite: "auto",
    });
  };

  return (
    <Link
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </Link>
  );
}
