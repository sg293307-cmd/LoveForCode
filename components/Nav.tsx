"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Equal, X } from "lucide-react";
import { Starburst } from "./BrandShapes";
import { MagneticButton } from "./MagneticButton";

const LINKS = [
  { label: "Tracks", id: "tracks" },
  { label: "Themes", id: "themes" },
  { label: "Prizes", id: "prizes" },
  { label: "Timeline", id: "timeline" },
  { label: "ID Card", id: "id-card" },
  { label: "Status", id: "status" },
  { label: "About", id: "about" },
  { label: "Sponsors", id: "sponsors" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [yieldCta, setYieldCta] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smart CTA de-duplication: flip solid nav CTA to outlined ghost when another primary CTA is visible
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-primary-cta='hero'], [data-primary-cta='footer']"));
    if (!targets.length || typeof IntersectionObserver === "undefined") {
      setYieldCta(false);
      return;
    }
    const visibleSet = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        }
        setYieldCta(visibleSet.size > 0);
      },
      { threshold: 0.25 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const hrefFor = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-shell">
          <Link href="/" className="nav-brand" aria-label="Love For Code 2.0 home">
            <span className="nav-brand-dot" aria-hidden="true">
              <Starburst size={14} />
            </span>
            <span className="nav-brand-word">
              Love For Code <span className="nav-brand-ver">2.0</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link.id} href={hrefFor(link.id)} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="nav-cta-wrap">
            <MagneticButton
              as="link"
              href="/register"
              size="sm"
              variant="primary"
              arrow={false}
              className={`nav-cta-btn ${yieldCta ? "nav-cta-ghost" : ""}`.trim()}
            >
              Register
            </MagneticButton>
          </div>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span>Menu</span>
            <span className="nav-mobile-toggle-icon" aria-hidden="true">
              {open ? <X size={16} strokeWidth={2.2} /> : <Equal size={16} strokeWidth={2.2} />}
            </span>
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-head">
          <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
            <span className="nav-brand-dot" aria-hidden="true">
              <Starburst size={14} />
            </span>
            <span className="nav-brand-word">
              Love For Code <span className="nav-brand-ver">2.0</span>
            </span>
          </Link>
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <span>Close</span>
            <span className="nav-mobile-toggle-icon" aria-hidden="true">
              <X size={16} strokeWidth={2.2} />
            </span>
          </button>
        </div>

        <nav className="mobile-nav-list" aria-label="Mobile">
          {LINKS.map((link, i) => (
            <a
              key={link.id}
              href={hrefFor(link.id)}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              <span>{link.label}</span>
              <small>0{i + 1}</small>
            </a>
          ))}
        </nav>

        <div className="mobile-menu-foot">
          <Link href="/register" className="btn btn-primary" onClick={() => setOpen(false)}>
            <span>Register Now</span>
            <span className="btn-arrow" aria-hidden="true">
              <ArrowRight size={17} />
            </span>
          </Link>
          <div className="mobile-menu-meta">
            <span>NIT Patna</span>
            <span>12–14 Feb 2027</span>
          </div>
        </div>
      </div>
    </>
  );
}
