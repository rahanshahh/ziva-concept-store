"use client";

import Image from "next/image";

const CATEGORIES = [
  { title: "Clothing", image: "/images/628211640_17894278485406917_9139979630997303680_n.jpg", href: "/collections/clothing" },
  { title: "Co-ords", image: "/images/631823123_17894278416406917_1760127682588830064_n.jpg", href: "/collections/co-ords" },
  { title: "Kaftans & Dresses", image: "/images/632066004_17894278425406917_2365319794285552214_n.jpg", href: "/collections/dresses" },
  { title: "Accessories", image: "/images/631682924_17894035227406917_6086286822434375710_n.jpg", href: "/collections/accessories" },
];

export default function CategoryCards() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-[4%] py-[var(--section-gap-mobile)] md:py-[var(--section-gap)]">
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-4">Explore</span>
        <h2 className="font-[family-name:var(--font-serif)] italic font-light text-[clamp(2.5rem,5vw,5rem)] leading-[1.1]">
          The Collections
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
        {CATEGORIES.map((cat, idx) => (
          <a
            key={idx}
            href={cat.href}
            className="group relative w-full aspect-[4/5] md:aspect-square overflow-hidden block"
          >
            <Image
              src={cat.image}
              alt={cat.title}
              fill
              className="object-cover transition-transform duration-[0.9s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-[var(--overlay)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            {/* Label Base */}
            <div className="absolute bottom-8 left-6 md:left-8 z-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
              <h3 className="font-[family-name:var(--font-sans)] text-[0.8rem] md:text-[0.9rem] uppercase tracking-[0.2em] text-[var(--ivory)] font-[300]">
                {cat.title}
              </h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
