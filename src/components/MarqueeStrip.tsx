"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

const MARQUEE_TEXT = "New Arrivals · The Zari Edit · Ikat · Brocade · Gold · Curated for you · ";

export default function MarqueeStrip() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // We pause standard CSS animation on hover using GSAP for a smoother feel
    const el = containerRef.current.querySelector(".marquee-content");
    let isHovered = false;

    const onMouseEnter = () => (isHovered = true);
    const onMouseLeave = () => (isHovered = false);

    containerRef.current.addEventListener("mouseenter", onMouseEnter);
    containerRef.current.addEventListener("mouseleave", onMouseLeave);

    gsap.ticker.add(() => {
      if (isHovered && el) {
        // Paused state via CSS manipulation if needed
      }
    });

    return () => {
      containerRef.current?.removeEventListener("mouseenter", onMouseEnter);
      containerRef.current?.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-14 bg-[var(--espresso)] flex items-center overflow-hidden whitespace-nowrap border-y border-[rgba(201,169,110,0.4)] relative"
    >
      <div className="marquee-content inline-flex animate-marquee hover:[animation-play-state:paused] cursor-default">
        {/* We repeat the text multiple times to ensure continuous scroll */}
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            className="font-[family-name:var(--font-serif)] italic text-[var(--gold)] text-[1rem] pr-8"
          >
            {MARQUEE_TEXT}
          </span>
        ))}
      </div>
    </div>
  );
}
