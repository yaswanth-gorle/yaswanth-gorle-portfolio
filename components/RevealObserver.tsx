"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Smoothly reveals `.reveal` elements as they enter the viewport. */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!els.length) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("in");
      } else {
        io.observe(el);
      }
    });

    // Safety net so elements never stay permanently hidden after rapid jumps
    const fallback = setTimeout(() => {
      els.forEach((el) => el.classList.add("in"));
    }, 1800);

    return () => {
      clearTimeout(fallback);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
