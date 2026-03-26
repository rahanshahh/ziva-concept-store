"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useSplitTextAnimation } from "@/hooks/useSplitTextAnimation";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);

  // Apply split text animations to any data-split="true" inside container
  useSplitTextAnimation(containerRef, { delay: 0 });

  useEffect(() => {
    if (!containerRef.current || !imageRef.current || !textContentRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Ken Burns Effect on Load
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08 },
        { scale: 1.0, duration: 1.8, ease: "power3.out" }
      );

      // 2. Text Content sequential entrance override
      const label = containerRef.current?.querySelector(".hero-label");
      const subtextWrapper = containerRef.current?.querySelector(".hero-subtext-wrapper");

      if (label && subtextWrapper) {
        gsap.fromTo(
          label,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: "power3.out" }
        );
        
        gsap.fromTo(
          subtextWrapper,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 1.1, ease: "power3.out" }
        );
      }

      // 3. Image Parallax on Scroll
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        animation: gsap.to(imageRef.current, {
          yPercent: 20, // Move image 20% down during the scroll
          ease: "none",
        }),
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full flex flex-col md:flex-row h-screen">
      {/* 60% Left Section - Image */}
      <div className="w-full md:w-[60%] h-[55vh] md:h-full relative overflow-hidden">
        <Image
          ref={imageRef}
          src="/images/628211640_17894278485406917_9139979630997303680_n.jpg"
          alt="Ziva SS 2025"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover object-top origin-center scale-[1.08]"
        />
      </div>

      {/* 40% Right Section - Text */}
      <div className="w-full md:w-[40%] h-auto md:h-full flex items-center justify-start px-[6%] py-16 md:py-0 bg-[var(--ivory)] z-10 relative">
        <div className="max-w-[500px]" ref={textContentRef}>
          <p className="hero-label uppercase text-[var(--gold)] text-[0.7rem] tracking-[0.25em] mb-4 opacity-0 font-normal">
            New Season
          </p>
          
          {/* Clamp: ~56px mobile, ~128px desktop -> text-[clamp(3.5rem,5.5vw,6rem)] */}
          <h2
            className="font-[family-name:var(--font-serif)] italic font-light leading-[1.0] text-[clamp(3.5rem,5.5vw,6rem)] text-[var(--espresso)] tracking-[0.04em] mb-8"
            data-split="true"
            style={{ fontWeight: 300 }}
          >
            Worn like a second skin.<br />Made to last a lifetime.
          </h2>

          <div className="hero-subtext-wrapper opacity-0 translate-y-[30px]">
            <p className="font-[family-name:var(--font-sans)] text-[0.9rem] font-light leading-[1.9] mb-10 text-[var(--espresso)] opacity-80 max-w-[380px]">
              Curated pieces for the modern Indian woman. Effortless. Intentional. Yours.
            </p>
            
            <a
              href="/collections"
              className="inline-block uppercase tracking-[0.2em] text-[0.75rem] text-[var(--espresso)] border-b border-[var(--espresso)] pb-[2px] transition-colors duration-400 hover:text-[var(--gold)] hover:border-[var(--gold)]"
            >
              Explore the Edit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
