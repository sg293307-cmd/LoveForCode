"use client";

import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { Starburst } from "./BrandShapes";

const FOOTER_LINKS = [
  { label: "Tracks", href: "/#tracks" },
  { label: "Themes", href: "/#themes" },
  { label: "Prizes", href: "/#prizes" },
  { label: "ID Card", href: "/#id-card" },
  { label: "Register", href: "/register" },
];

export function Footer({ compact = false }: { compact?: boolean }) {
  return (
    <footer className="footer-shell">
      <div className="wrap">
        {compact ? null : (
          <div className="final-cta">
            <div className="final-cta-grid">
              <div className="final-cta-left">
                <span className="label">
                  <span className="label-dot" /> 09 — The Final Call
                </span>
                <h2
                  className="h1 star-hover-parent"
                  style={{ marginTop: 18, fontSize: "clamp(2.8rem, 6.2vw, 6.4rem)" }}
                >
                  Be there at{" "}
                  <span className="kw accent-dark">zero hour.</span>{" "}
                  <span className="star-mark">
                    <Starburst size={42} />
                  </span>
                </h2>
              </div>
              <div className="final-cta-right">
                <p className="body-copy">
                  Grab your team and register before 20 January 2027.
                </p>
                <MagneticButton
                  as="link"
                  href="/register"
                  variant="primary"
                  data-primary-cta="footer"
                >
                  Register Your Team
                </MagneticButton>
              </div>
            </div>
          </div>
        )}

        <div className="footer-minimal">
          <Link href="/" className="nav-brand" aria-label="Love For Code 2.0 home">
            <span className="nav-brand-dot" aria-hidden="true">
              <Starburst size={14} />
            </span>
            <span className="nav-brand-word">
              Love For Code <span className="nav-brand-ver">2.0</span>
            </span>
          </Link>

          <nav className="footer-mini-links" aria-label="Footer">
            {FOOTER_LINKS.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-legal">
          <span>© 2027 Web &amp; Coding Club · NIT Patna</span>
          <span>Love For Code 2.0 · 12–14 Feb 2027</span>
        </div>
      </div>
    </footer>
  );
}
