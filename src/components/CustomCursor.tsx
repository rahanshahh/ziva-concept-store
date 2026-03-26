"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Quick setters for performance
    const xToDot = gsap.quickTo(dot, "x", { duration: 0, ease: "none" });
    const yToDot = gsap.quickTo(dot, "y", { duration: 0, ease: "none" });

    const xToRing = gsap.quickTo(ring, "x", { duration: 0.12, ease: "power2.out" });
    const yToRing = gsap.quickTo(ring, "y", { duration: 0.12, ease: "power2.out" });

    const onMouseMove = (e: MouseEvent) => {
      xToDot(e.clientX);
      yToDot(e.clientY);
      xToRing(e.clientX);
      yToRing(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);

    // Initial positioning off-screen
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 1 });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <>
      {/* Target for pointer events none */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[var(--gold)] rounded-full pointer-events-none z-[9999]"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 border border-[var(--gold)] text-[var(--gold)] text-[0.5rem] tracking-[0.15em] flex items-center justify-center rounded-full pointer-events-none z-[9998]"
      />
    </>
  );
}
