"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useSplitTextAnimation } from "@/hooks/useSplitTextAnimation";

gsap.registerPlugin(ScrollTrigger);

export default function AccessoriesHighlight() {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useSplitTextAnimation(containerRef);

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      // Very slow subtle parallax
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
        animation: gsap.fromTo(
          imageRef.current,
          { y: -30 },
          { y: 30, ease: "none" }
        ),
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="w-full bg-[var(--ivory)] py-[var(--section-gap-mobile)] md:py-[var(--section-gap)]"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-[4%] gap-12 md:gap-0">
        
        {/* Left: Text & Thumbnails */}
        <div className="w-full md:w-[45%] flex flex-col justify-center">
          <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-6 font-normal">
            Gold Edit
          </span>
          
          <h2 
            className="font-[family-name:var(--font-serif)] italic text-[clamp(2.5rem,4vw,4rem)] font-light leading-[1.1] mb-12 text-[var(--espresso)] max-w-[400px]"
            data-split="true"
          >
            Sculptural. Considered. Worn forever.
          </h2>

          {/* Product Teaser strip */}
          <div className="flex gap-4">
            {["/images/631682924_17894035227406917_6086286822434375710_n.jpg", "/images/631619807_17894035218406917_655678512407560625_n.jpg", "/images/631647520_17894035191406917_2584271592303568268_n.jpg"].map((src, i) => (
              <a href="/accessories" key={i} className="group relative w-[80px] h-[100px] overflow-hidden">
                <Image 
                  src={src} 
                  alt="Accessory Thumbnail" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Dramatic Jewelry Image with Parallax */}
        <div className="w-full md:w-[45%] flex justify-end">
          <div ref={imageRef} className="relative w-full aspect-[4/5] max-w-[500px] overflow-hidden bg-[#1a1a1a]">
            <Image
              src="/images/631559320_17894035200406917_17988818428208525_n.jpg"
              alt="Floating Jewel"
              fill
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
