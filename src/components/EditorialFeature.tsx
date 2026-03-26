"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSplitTextAnimation } from "@/hooks/useSplitTextAnimation";

export default function EditorialFeature() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Apply SplitType word-reveal on the heading
  useSplitTextAnimation(containerRef, { delay: 0 });

  return (
    <section ref={containerRef} className="w-full bg-[var(--espresso)] text-[var(--ivory)] overflow-hidden">
      <div className="w-full flex flex-col lg:flex-row min-h-[80vh]">
        
        {/* Left: 55% Editorial Image */}
        <div className="w-full lg:w-[55%] relative aspect-[3/2] lg:aspect-auto">
          <Image
            src="/images/631559320_17894035200406917_17988818428208525_n.jpg"
            alt="The Edit"
            fill
            className="object-cover object-center"
          />
        </div>

        {/* Right: 45% Text block */}
        <div className="w-full lg:w-[45%] flex flex-col justify-center px-[6%] lg:px-[8%] py-16 lg:py-0">
          <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-6 font-normal">
            The Edit
          </span>
          
          <h2 
            className="font-[family-name:var(--font-serif)] italic text-[clamp(3.5rem,5.5vw,5.5rem)] font-light leading-[1.0] mb-8"
            data-split="true"
          >
            Ziva in the wild.
          </h2>

          <p className="font-[family-name:var(--font-sans)] text-[1rem] font-light leading-[1.9] text-[var(--blush)] max-w-[340px] mb-12">
            A curated lookbook. Shot in the interiors of modern India.
          </p>

          <a 
             href="/lookbook"
             className="inline-block self-start border border-[var(--ivory)] text-[var(--ivory)] font-[family-name:var(--font-sans)] text-[0.75rem] uppercase tracking-[0.2em] px-10 py-4 hover:bg-[var(--ivory)] hover:text-[var(--espresso)] transition-colors duration-500"
          >
            View the Lookbook
          </a>
        </div>

      </div>
    </section>
  );
}
