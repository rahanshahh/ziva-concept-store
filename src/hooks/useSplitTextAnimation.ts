"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export function useSplitTextAnimation(
  containerRef: RefObject<HTMLElement | null>,
  options: { delay?: number; stagger?: number; duration?: number } = {}
) {
  useEffect(() => {
    if (!containerRef.current) return;

    // Use querySelectorAll to find elements with data-split="true"
    const elements = containerRef.current.querySelectorAll('[data-split="true"]');
    if (elements.length === 0) return;

    const splits: SplitType[] = [];
    const ctx = gsap.context(() => {
      elements.forEach((el) => {
        // Prepare text by splitting into words
        const split = new SplitType(el as HTMLElement, { types: "words" });
        splits.push(split);

        // Hide words initially
        gsap.set(split.words, { y: 60, opacity: 0 });

        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          onEnter: () => {
            gsap.to(split.words, {
              y: 0,
              opacity: 1,
              stagger: options.stagger ?? 0.06,
              duration: options.duration ?? 0.9,
              ease: "power3.out",
              delay: options.delay ?? 0,
            });
          },
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      splits.forEach((s) => s.revert());
    };
  }, [containerRef, options]);
}

export function useRevealAnimation(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const wipes = containerRef.current!.querySelectorAll('[data-reveal="wipe"]');
      wipes.forEach((wipe) => {
        gsap.fromTo(
          wipe,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wipe,
              start: "top 85%",
            },
          }
        );
      });

      const fades = containerRef.current!.querySelectorAll('[data-reveal="fade"]');
      fades.forEach((fade) => {
        gsap.fromTo(
          fade,
          { opacity: 0, scale: 1.05 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: fade,
              start: "top 85%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);
}
