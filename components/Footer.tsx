"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Starburst, TrackBadge } from "./BrandShapes";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const WORDMARK_LINES = ["LOVE", "FOR", "CODE"];

const EXPLORE = [
  { label: "Tracks", href: "/#tracks" },
  { label: "Themes", href: "/#themes" },
  { label: "Prizes", href: "/#prizes" },
  { label: "Timeline", href: "/#timeline" },
];

const PARTICIPATE = [
  { label: "ID Card Generator", href: "/#id-card" },
  { label: "Team Status", href: "/#status" },
  { label: "Register", href: "/register" },
  { label: "Sponsors", href: "/#sponsors" },
];

const TRIPTYCH = [
  {
    tag: "Edition 02",
    title: "Zero Hour",
    desc: "36 hours of relentless building, midnight demos and live mentorship under the lights.",
    href: "/#about",
    cta: "Read the story",
  },
  {
    tag: "Organizers",
    title: "Web & Coding Club",
    desc: "NIT Patna's student collective for engineers, designers and open-source builders.",
    href: "/#tracks",
    cta: "Explore arenas",
  },
  {
    tag: "Pass",
    title: "Participant ID",
    desc: "Generate your official high-resolution Zero Hour pass ready for check-in and socials.",
    href: "/#id-card",
    cta: "Create yours",
  },
];

export function Footer({ compact = false }: { compact?: boolean }) {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  // Scroll-assembled monumental wordmark (letters straighten, lift, and brighten)
  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = Array.from(el.querySelectorAll(".fw-letter, .fw-star"));
    const tween = gsap.fromTo(
      letters,
      {
        y: (i: number) => 36 + (i % 4) * 18,
        rotation: (i: number) => ((i % 2 === 0 ? -1 : 1) * (8 + (i % 3) * 5)),
        opacity: 0.18,
      },
      {
        y: 0,
        rotation: 0,
        opacity: 1,
        stagger: 0.035,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          end: "bottom 96%",
          scrub: 0.65,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <footer className="footer-shell" data-surface="dark">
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
                  Seats are limited and the clock is already moving. Grab your
                  team, pick your arena and register before doors close on 20
                  January 2027.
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

        {/* Hairline broken cleanly in center by 4 pastel geometric badges */}
        <div className="badge-divider" aria-hidden="true">
          <span className="badge-divider-line" />
          <div className="badge-divider-icons">
            <TrackBadge variant="ai" size={28} />
            <TrackBadge variant="web" size={28} />
            <TrackBadge variant="cyber" size={28} />
            <TrackBadge variant="fintech" size={28} />
          </div>
          <span className="badge-divider-line" />
        </div>

        {/* 3-Card Hairline Triptych */}
        {compact ? null : (
          <div className="footer-triptych">
            {TRIPTYCH.map((card, i) => (
              <div key={card.title} style={{ display: "contents" }}>
                <article className="triptych-card">
                  <div>
                    <div className="triptych-top">
                      <span className="h4" style={{ color: "var(--ink-light)" }}>
                        {card.title}
                      </span>
                      <span className="label">{card.tag}</span>
                    </div>
                    <p style={{ marginTop: 12 }}>{card.desc}</p>
                  </div>
                  <a href={card.href} className="lnk" style={{ alignSelf: "flex-start" }}>
                    {card.cta} <ArrowUpRight size={15} />
                  </a>
                </article>
                {i < TRIPTYCH.length - 1 ? (
                  <span className="triptych-plus" aria-hidden="true">
                    +
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        )}

        {/* 4-Column Sitemap */}
        <div className="footer-sitemap">
          <div className="footer-col">
            <Link href="/" className="nav-brand" style={{ marginBottom: 14 }}>
              <span className="nav-brand-dot" aria-hidden="true">
                <Starburst size={14} />
              </span>
              <span className="nav-brand-word">
                Love For Code <span className="nav-brand-ver">2.0</span>
              </span>
            </Link>
            <p className="body-copy" style={{ fontSize: 14.5, maxWidth: "34ch" }}>
              The second edition of the flagship hackathon by Web &amp; Coding
              Club, NIT Patna. Thirty-six hours of building after dark.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {EXPLORE.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Participate</h4>
            <ul>
              {PARTICIPATE.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>Web &amp; Coding Club</li>
              <li>NIT Patna, Bihar 800005</li>
              <li>
                <a href="mailto:hello@loveforcode.in">hello@loveforcode.in</a>
              </li>
              <li style={{ color: "var(--goldlight)" }}>12–14 February 2027</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Monumental Scroll-Assembled Wordmark */}
      <div className="footer-wordmark-wrap" aria-hidden="true">
        <div ref={wordmarkRef} className="footer-wordmark">
          {WORDMARK_LINES.map((word, wIdx) => (
            <span key={word} style={{ display: "inline-flex" }}>
              {word.split("").map((ch, cIdx) => (
                <span key={`${wIdx}-${cIdx}`} className="fw-letter">
                  {ch}
                </span>
              ))}
              {wIdx < WORDMARK_LINES.length - 1 ? <span className="fw-space" /> : null}
            </span>
          ))}
          <span className="fw-star">
            <Starburst size="0.58em" />
          </span>
        </div>
      </div>

      <div className="wrap">
        <div className="footer-legal">
          <span>© 2027 Web &amp; Coding Club · NIT Patna</span>
          <span>Love For Code 2.0 · Zero Hour · Second Edition</span>
        </div>
      </div>
    </footer>
  );
}
