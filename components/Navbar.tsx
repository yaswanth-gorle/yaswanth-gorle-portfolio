"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";

const LINKS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ name }: { name: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
      setScrolled(h.scrollTop > 24);
      if (isHome && h.scrollTop < 160) setActive("top");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, pathname]);

  useEffect(() => {
    if (!isHome) {
      setActive(pathname.startsWith("/projects") ? "projects" : "");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sectionHref = (id: string) => {
    if (isHome) return `#${id}`;
    return id === "top" ? "/" : `/#${id}`;
  };

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className={"nav" + (scrolled ? " scrolled" : "") + (open ? " menu-open" : "")}>
        <div className="wrap nav-inner">
          <Link className="brand" href={isHome ? "#top" : "/"} aria-label={`${name} home`}>
            <span className="brand-name">{name}</span>
          </Link>

          <nav className={"links" + (open ? " open" : "")} aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={sectionHref(l.id)}
                className={active === l.id ? "active" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              className="nav-resume-btn"
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
            <button
              className="icon-btn menu-btn"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
