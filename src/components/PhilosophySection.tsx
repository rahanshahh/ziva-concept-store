"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      // Setup initial state for wipe reveal
      gsap.set(imageRef.current, { clipPath: "inset(0 100% 0 0)" });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 70%", // Triggers when top of section hits 70% down viewport
        once: true,
        onEnter: () => {
          gsap.to(imageRef.current, {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "power3.out",
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="w-full bg-[var(--blush)] py-[var(--section-gap-mobile)] md:py-[var(--section-gap)] px-[4%]"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0">
        
        {/* Left: Erase-reveal Image */}
        <div className="w-full md:w-[48%] relative">
          <div ref={imageRef} className="w-full aspect-[4/5] relative">
            <Image 
              src="/images/631616637_17894035209406917_326473365199244873_n.jpg"
              alt="Philosophy"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right: Text Content */}
        <div className="w-full md:w-[48%] flex flex-col items-center text-center px-[4%] md:px-[6%]">
          <div className="w-[60px] h-[1px] bg-[var(--gold)] mb-8" />
          
          <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-6 font-[300]">
            Our Philosophy
          </span>
          
          <h2 className="font-[family-name:var(--font-serif)] italic text-[clamp(2.5rem,4.5vw,4.5rem)] font-light leading-[1.1] mb-10 text-[var(--espresso)]">
            A store built on intention.
          </h2>
          
          <div className="font-[family-name:var(--font-sans)] text-[1.05rem] font-[300] leading-[1.9] text-[var(--espresso)] max-w-[420px] mx-auto opacity-85">
            <p className="mb-6">
              Ziva is not a shop. It is a point of view made physical. Every piece is chosen. Nothing is on the floor by accident.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
