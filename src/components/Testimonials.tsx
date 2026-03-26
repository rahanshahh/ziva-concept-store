"use client";

import { useState, useEffect } from "react";
import gsap from "gsap";

const TESTIMONIALS = [
  {
    quote: "I walked in looking for something special and left with a whole new feeling. Ziva is unlike anything in the city.",
    name: "Riya M., Mumbai"
  },
  {
    quote: "The ikat pieces are extraordinary. The quality, the drape, the detail — worth every rupee.",
    name: "Ananya S., Delhi"
  },
  {
    quote: "Their accessories alone are reason enough to visit. I wear my Luna disc earring everywhere.",
    name: "Priya K., Bangalore"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      gsap.to(".testimonial-content", {
        opacity: 0,
        y: -10,
        duration: 0.5,
        onComplete: () => {
          setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
          gsap.fromTo(
            ".testimonial-content",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, delay: 0.1, ease: "power2.out" }
          );
        }
      });
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full bg-[var(--espresso)] text-[var(--ivory)] py-[140px] px-[4%]">
      <div className="max-w-[800px] mx-auto text-center flex flex-col items-center">
        <div className="w-[40px] h-[1px] bg-[var(--gold)] mb-12" />
        
        <div className="testimonial-content min-h-[160px] md:min-h-[120px] flex flex-col justify-center items-center">
          <p className="font-[family-name:var(--font-serif)] italic text-[clamp(1.8rem,3vw,3rem)] font-light leading-[1.3] mb-8">
            "{TESTIMONIALS[index].quote}"
          </p>
          <p className="font-[family-name:var(--font-sans)] uppercase tracking-[0.2em] text-[0.7rem] text-[var(--gold)]">
            {TESTIMONIALS[index].name}
          </p>
        </div>
      </div>
    </section>
  );
}
