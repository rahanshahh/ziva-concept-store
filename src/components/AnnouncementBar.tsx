"use client";

import { useState, useEffect } from "react";
import gsap from "gsap";

const MESSAGES = [
  "Free shipping on orders above ₹2,500",
  "New Arrivals: The Zari Edit",
  "Crafted in India. Worn everywhere.",
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out current
      gsap.to(".announcement-text", {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          setCurrentIndex((prev) => (prev + 1) % MESSAGES.length);
          // Fade in new
          gsap.to(".announcement-text", { opacity: 1, duration: 0.5 });
        },
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-10 bg-[var(--espresso)] text-[var(--ivory)] font-[family-name:var(--font-sans)] text-[0.65rem] font-light tracking-[0.2em] flex items-center justify-center uppercase border-t border-[var(--gold)] z-[101] relative">
      <span className="announcement-text opacity-100">{MESSAGES[currentIndex]}</span>
    </div>
  );
}
