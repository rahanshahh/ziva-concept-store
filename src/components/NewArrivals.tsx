"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  { name: "Brocade Flutter Mini", price: 18500, image: "/images/631989262_17894278467406917_3505837204578712711_n.jpg" },
  { name: "The Ikat Kaftan", price: 24000, image: "/images/632066004_17894278425406917_2365319794285552214_n.jpg" },
  { name: "Landscape Co-ord Set", price: 21000, image: "/images/631823123_17894278416406917_1760127682588830064_n.jpg" },
  { name: "The Slip — Midnight", price: 16500, image: "/images/631816664_17894278404406917_122305999532271708_n.jpg" },
];

export default function NewArrivals() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".product-card");
      
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full max-w-[1400px] mx-auto px-[4%] py-[var(--section-gap-mobile)] md:py-[var(--section-gap)]">
      <div className="flex flex-col mb-16 px-2">
        <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-4">Just In</span>
        <h2 className="font-[family-name:var(--font-serif)] italic font-light text-[clamp(2.5rem,5vw,5rem)] leading-[1.1]">
          The season's most considered pieces.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((prod, idx) => (
          <div key={idx} className="product-card opacity-0 relative cursor-pointer group flex flex-col items-start font-[family-name:var(--font-sans)]">
            <div className="w-full aspect-[3/4] overflow-hidden relative mb-4">
              <Image 
                src={prod.image}
                alt={prod.name}
                fill
                className="object-cover transition-transform duration-[0.9s] ease-[var(--ease-custom-out)] group-hover:scale-[1.04]"
              />
              <button aria-label="Add to wishlist" className="absolute top-4 right-4 text-[var(--gold)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 w-[18px] h-[18px]">
                <Heart strokeWidth={1.5} size={18} />
              </button>
            </div>
            
            <h4 className="font-[family-name:var(--font-serif)] italic text-xl font-light">{prod.name}</h4>
            
            <div className="w-full flex justify-between items-center mt-1 text-[0.85rem]">
              <p className="opacity-70">₹ {prod.price.toLocaleString("en-IN")}</p>
              
              {/* Fade in add to cart on hover */}
              <button className="uppercase text-[var(--gold)] tracking-[0.1em] text-[0.7rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pb-[2px]">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
