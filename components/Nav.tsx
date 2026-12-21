"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Tracks", id: "tracks" },
  { label: "Themes", id: "themes" },
  { label: "Prizes", id: "prizes" },
  { label: "Timeline", id: "timeline" },
  { label: "ID Card", id: "id-card" },
  { label: "Team Status", id: "status" },
  { label: "About", id: "about" },
  { label: "Sponsors", id: "sponsors" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
            <span className="nav-brand-mark" aria-hidden="true">
              <span>LF</span>
            </span>
            <span className="nav-brand-text">
              <strong>LOVE FOR CODE</strong>
              <em>Zero Hour · 2.0</em>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {LINKS.map((link, i) => (
              <span key={link.id} className="contents">
                <a href={hrefFor(link.id)} className="nav-link">
                  {link.label}
                </a>
                {i < LINKS.length - 1 && <span className="nav-sep" aria-hidden="true" />}
              </span>
            ))}
            <Link href="/register" className="nav-register">
              Register <ArrowRight size={13} strokeWidth={2.2} />
            </Link>
          </nav>

          <div className="nav-mobile-actions">
            <Link href="/register" className="nav-mobile-cta">
              Register
            </Link>
            <button
              type="button"
              className="nav-mobile-btn"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-bg" />
        <nav className="mobile-nav-list" aria-label="Mobile">
          {LINKS.map((link, i) => (
            <a
              key={link.id}
              href={hrefFor(link.id)}
              className="mobile-nav-link"
              onClick={() => setOpen(false)}
            >
              <span>0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <Link href="/register" className="btn btn-gold" onClick={() => setOpen(false)}>
            Register Now <ArrowRight size={15} />
          </Link>
          <p>Think · Build · Innovate</p>
        </div>
      </div>
    </>
  );
}
