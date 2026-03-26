"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Search, ShoppingBag, Menu, X } from "lucide-react";

export default function Navigation({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLAnchorElement[]>([]);

  useEffect(() => {
    if (menuOpen) {
      gsap.to(menuRef.current, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.5,
        ease: "power2.out",
      });
      gsap.fromTo(
        linksRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.2,
        }
      );
    } else {
      gsap.to(menuRef.current, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.4,
        ease: "power2.inOut",
      });
    }
  }, [menuOpen]);

  // Utility to push ref
  const addToRefs = (el: HTMLAnchorElement) => {
    if (el && !linksRef.current.includes(el)) {
      linksRef.current.push(el);
    }
  };

  return (
    <>
    <nav
      className={`relative w-full h-20 z-[100] px-[4%] flex justify-between items-center transition-all duration-500 font-[family-name:var(--font-sans)] ${
        scrolled 
          ? "bg-[rgba(245,240,235,0.92)] backdrop-blur-md border-b border-[var(--border)]" 
          : "bg-transparent"
      }`}
    >
      {/* Left Links (Desktop) */}
      <div className="hidden md:flex items-center gap-8 w-1/3">
        <Link href="/collections" className="text-[0.85rem] uppercase tracking-[0.2em] hover:text-[var(--gold)] transition-colors">
          Collections
        </Link>
        <span className="text-[var(--gold)] opacity-50 text-[0.85rem]">·</span>
        <Link href="/new-in" className="text-[0.85rem] uppercase tracking-[0.2em] hover:text-[var(--gold)] transition-colors">
          New In
        </Link>
        <span className="text-[var(--gold)] opacity-50 text-[0.85rem]">·</span>
        <Link href="/accessories" className="text-[0.85rem] uppercase tracking-[0.2em] hover:text-[var(--gold)] transition-colors">
          Accessories
        </Link>
      </div>

      {/* Center Logo */}
      <div className="flex flex-col items-center justify-center w-auto md:w-1/3 text-center">
        <Link href="/" className="flex flex-col items-center justify-center group" data-cursor="view">
          <h1 className="font-[family-name:var(--font-serif)] italic font-light text-[2.2rem] md:text-[2.4rem] leading-none tracking-[0.15em] text-[var(--espresso)]">
            Ziva
          </h1>
          <p className="uppercase text-[0.65rem] tracking-[0.35em] text-[var(--gold)] leading-none mt-2 group-hover:tracking-[0.4em] transition-all duration-500">
            A Concept Store
          </p>
        </Link>
      </div>

        {/* Right Icons */}
        <div className="flex items-center justify-end gap-5 w-1/3 text-[var(--espresso)]">
          <button className="hidden sm:block hover:text-[var(--gold)] transition-colors">
            <Search size={22} strokeWidth={1.5} />
          </button>
          <button className="relative hover:text-[var(--gold)] transition-colors">
            <ShoppingBag size={22} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[var(--gold)] rounded-full"></span>
          </button>
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden block hover:text-[var(--gold)] transition-colors ml-2"
          >
            <Menu size={26} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className="fixed inset-0 w-full h-full bg-[var(--espresso)] z-[200] opacity-0 pointer-events-none flex flex-col pt-12"
      >
        <div className="px-[6%] flex justify-end">
          <button onClick={() => setMenuOpen(false)} className="text-[var(--ivory)] hover:text-[var(--gold)]">
            <X size={28} strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex-1 flex flex-col justify-center items-center gap-8 text-center">
          {["Collections", "New In", "Accessories", "About", "Contact"].map((item, i) => (
            <Link
              key={item}
              href={`/${item.toLowerCase().replace(" ", "-")}`}
              ref={addToRefs}
              onClick={() => setMenuOpen(false)}
              className="font-[family-name:var(--font-serif)] italic font-light text-4xl text-[var(--ivory)] hover:text-[var(--gold)] transition-colors opacity-0"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
