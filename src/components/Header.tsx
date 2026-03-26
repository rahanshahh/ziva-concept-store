"use client";

import { useState, useEffect } from "react";
import AnnouncementBar from "./AnnouncementBar";
import Navigation from "./Navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out flex flex-col m-0 p-0 ${
        scrolled ? "bg-[rgba(245,240,235,0.95)] backdrop-blur-md" : "bg-transparent"
      }`}
      style={{ 
        transform: scrolled ? "translateY(-40px)" : "translateY(0)" 
      }}
    >
      <div className="h-10 w-full shrink-0">
        <AnnouncementBar />
      </div>
      <div className="h-20 w-full shrink-0">
        <Navigation scrolled={scrolled} />
      </div>
    </header>
  );
}
