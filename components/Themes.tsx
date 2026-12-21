"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { THEMES } from "@/lib/data";
import { Starburst, TrackBadge, type BadgeVariant } from "./BrandShapes";

gsap.registerPlugin(ScrollTrigger);

const THEME_EXTRAS: Array<{
  badge: BadgeVariant;
  kpiNum: string;
  kpiUnit: string;
  kpiLabel: string;
  kpiDesc: string;
}> = [
  {
    badge: "web",
    kpiNum: "36",
    kpiUnit: "H",
    kpiLabel: "Unbroken build sprint",
    kpiDesc: "From Friday dusk until the final demo locks on Sunday morning.",
  },
  {
    badge: "ai",
    kpiNum: "06",
    kpiUnit: "×",
    kpiLabel: "Cross-track synergies",
    kpiDesc: "The boldest projects collide two themes together under pressure.",
  },
  {
    badge: "cyber",
    kpiNum: "500",
    kpiUnit: "+",
    kpiLabel: "Builders in the arena",
    kpiDesc: "Engineers, designers, researchers and first-time hackers at NIT Patna.",
  },
  {
    badge: "health",
    kpiNum: "₹2.5",
    kpiUnit: "L+",
    kpiLabel: "Total prize pool",
    kpiDesc: "Cash prizes, cloud credits, mentorship and the Zero Hour trophy.",
  },
];

export function Themes() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    const thumb = thumbRef.current;
    if (!section || !rail) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", () => {
      const getDistance = () => Math.max(0, rail.scrollWidth - window.innerWidth);

      gsap.to(rail, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance() + 300}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!thumb) return;
            const travel = 257; // moves 28% thumb smoothly across 100% track
            thumb.style.transform = `translate3d(${(self.progress * travel).toFixed(1)}%, 0, 0)`;
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="themes-section"
      id="themes"
      data-surface="dark"
    >
      <div className="themes-pin">
        <div className="themes-rail-viewport">
          <div ref={railRef} className="themes-rail">
            {/* Intro block anchored at start of horizontal rail */}
            <div className="themes-intro-card">
              <div>
                <span className="label">
                  <span className="label-dot" /> 02 — The Signals
                </span>
                <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
                  Four themes.{" "}
                  <span className="kw accent-dark">No distractions.</span>{" "}
                  <span className="star-mark">
                    <Starburst size={28} />
                  </span>
                </h2>
                <p className="body-copy" style={{ marginTop: 20 }}>
                  Loose directions, sharp intent. Use them as a starting point or
                  a provocation — the best ideas usually live somewhere between
                  two of them.
                </p>
              </div>
              <Link href="/register" className="lnk" style={{ alignSelf: "flex-start" }}>
                Claim your theme <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Alternating Photo Cards + Outlined Metric KPI Cards */}
            {THEMES.map((theme, idx) => {
              const extra = THEME_EXTRAS[idx];
              return (
                <div key={theme.index} style={{ display: "contents" }}>
                  <article className="theme-photo-card" data-cursor="Explore">
                    <div className="theme-photo-frame">
                      <Image
                        src={theme.image}
                        alt={theme.alt}
                        fill
                        sizes="(max-width: 900px) 100vw, 490px"
                        style={{ objectPosition: theme.position }}
                      />
                      <div className="theme-photo-tint" aria-hidden="true" />
                    </div>
                    <div className="theme-meta">
                      <TrackBadge variant={extra.badge} size={22} />
                      <span>{theme.index}</span>
                      <span className="theme-meta-dot" aria-hidden="true" />
                      <span>{theme.tag}</span>
                    </div>
                    <h3>{theme.title}</h3>
                    <p>{theme.desc}</p>
                  </article>

                  {idx < 3 ? (
                    <div className="theme-kpi-card">
                      <div className="theme-meta">
                        <TrackBadge variant={extra.badge} size={24} />
                        <span>Signal {theme.index}</span>
                      </div>
                      <div>
                        <div className="theme-kpi-num">
                          {extra.kpiNum}
                          <em>{extra.kpiUnit}</em>
                        </div>
                        <p className="theme-kpi-cap">{extra.kpiLabel}</p>
                      </div>
                      <p className="body-copy" style={{ fontSize: 15 }}>
                        {extra.kpiDesc}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}

            {/* Outro Card */}
            <div className="themes-outro-card">
              <span className="label">
                <span className="label-dot" /> Next Stop
              </span>
              <h3 className="h2" style={{ fontSize: "clamp(2rem, 3.2vw, 3.4rem)" }}>
                Ready to pick <span className="kw accent-dark">your lane?</span>
              </h3>
              <Link
                href="/register"
                className="themes-outro-btn"
                aria-label="Register for Love For Code 2.0"
                data-cursor="Join"
              >
                <ArrowRight size={30} strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom sliding progress bar */}
        <div className="themes-progress-wrap" aria-hidden="true">
          <div className="themes-progress-track">
            <div ref={thumbRef} className="themes-progress-thumb" />
          </div>
        </div>
      </div>
    </section>
  );
}
