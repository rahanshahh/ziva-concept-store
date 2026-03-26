"use client";

import Image from "next/image";

const INSTAGRAM_POSTS = [
  "/images/instagram/post-1.jpg",
  "/images/instagram/post-2.jpg",
  "/images/instagram/post-3.jpg",
  "/images/instagram/post-4.jpg",
  "/images/instagram/post-5.jpg",
  "/images/instagram/post-6.jpg"
];

export default function InstagramFeed() {
  return (
    <section className="w-full bg-[var(--ivory)] py-[100px] md:py-[140px] overflow-hidden">
      <div className="flex flex-col items-center mb-12">
        <span className="text-[0.7rem] uppercase tracking-[0.25em] text-[var(--gold)] mb-4">
          Follow @ziva.aconceptstore
        </span>
      </div>

      <div className="w-full flex overflow-x-auto no-scrollbar gap-[2px]">
        {INSTAGRAM_POSTS.map((src, i) => (
          <a
            key={i}
            href="https://instagram.com/ziva.aconceptstore"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex-none w-[200px] md:w-[280px] aspect-square overflow-hidden bg-[var(--blush)] cursor-pointer"
          >
            <Image
              src={src}
              alt="Instagram Post"
              fill
              className="object-cover transition-all duration-[0.8s] group-hover:scale-105 group-hover:opacity-60"
            />
            
            {/* Overlay Icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none text-[var(--espresso)]">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
