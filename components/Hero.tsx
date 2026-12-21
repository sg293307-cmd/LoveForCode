"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  ClubMark,
  HeroGrunge,
  LoveWordmark,
  NitPatnaMark,
  StandingFigure,
} from "./PosterArt";

export function Hero() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="top" aria-label="Love For Code 2.0 — Zero Hour">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-clouds" ref={parallaxRef}>
          <span className="hero-cloud hero-cloud-a" />
          <span className="hero-cloud hero-cloud-b" />
          <span className="hero-cloud hero-cloud-c" />
          <span className="hero-cloud hero-cloud-d" />
          <span className="hero-cloud hero-cloud-e" />
        </div>
        <div className="hero-vignette" />
        <div className="hero-noise" />
        <HeroGrunge className="hero-grunge" />
      </div>

      <div className="hero-inner">
        {/* Presenters — lifted straight from the poster masthead */}
        <div className="hero-brands">
          <div className="hero-brand">
            <ClubMark className="hero-brand-club-mark" />
            <p className="hero-brand-club-name">
              <strong>Web &amp; Coding</strong>
              <strong>Club</strong>
            </p>
          </div>
          <span className="hero-brand-divider" aria-hidden="true" />
          <div className="hero-brand hero-brand-nit">
            <NitPatnaMark className="hero-brand-nit-mark" />
            <p className="hero-brand-motto" lang="hi">
              ज्ञानोन्निकी सर्वतं।
            </p>
            <p className="hero-brand-nit-name">NIT Patna</p>
            <p className="hero-brand-nit-sub">National Institute of Technology Patna</p>
          </div>
        </div>
        <p className="hero-presents">Presents</p>

        <div className="hero-stage">
          <div className="hero-title">
            <h1 className="hero-sr">Love For Code 2.0 — Zero Hour · Second Edition</h1>

            <div className="hero-love" aria-hidden="true">
              {/* Volumetric shaft spilling from the doorway of the O down to the floor pool */}
              <svg className="hero-shaft" viewBox="0 0 3614 1792" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient
                    id="hero-shaft-d"
                    x1="0"
                    y1="1640"
                    x2="0"
                    y2="3260"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0" stopColor="#fff7fa" stopOpacity="0.98" />
                    <stop offset="0.2" stopColor="#ffd2df" stopOpacity="0.82" />
                    <stop offset="0.55" stopColor="#ff8db0" stopOpacity="0.52" />
                    <stop offset="0.86" stopColor="#f0648d" stopOpacity="0.34" />
                    <stop offset="1" stopColor="#e14c7a" stopOpacity="0.18" />
                  </linearGradient>
                  <linearGradient
                    id="hero-shaft-m"
                    x1="0"
                    y1="1640"
                    x2="0"
                    y2="4160"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0" stopColor="#fff7fa" stopOpacity="0.98" />
                    <stop offset="0.3" stopColor="#ffd2df" stopOpacity="0.8" />
                    <stop offset="0.66" stopColor="#ff8db0" stopOpacity="0.5" />
                    <stop offset="0.9" stopColor="#f0648d" stopOpacity="0.34" />
                    <stop offset="1" stopColor="#e14c7a" stopOpacity="0.2" />
                  </linearGradient>
                  <filter
                    id="hero-shaft-blur"
                    x="-40%"
                    y="-10%"
                    width="180%"
                    height="120%"
                    colorInterpolationFilters="sRGB"
                  >
                    <feGaussianBlur stdDeviation="46" />
                  </filter>
                  <filter
                    id="hero-shaft-core"
                    x="-40%"
                    y="-10%"
                    width="180%"
                    height="120%"
                    colorInterpolationFilters="sRGB"
                  >
                    <feGaussianBlur stdDeviation="18" />
                  </filter>
                </defs>

                <g className="hero-shaft-desktop">
                  <polygon
                    points="1110,1672 1536,1640 5060,3160 3300,3250"
                    fill="url(#hero-shaft-d)"
                    filter="url(#hero-shaft-blur)"
                  />
                  <polygon
                    points="1130,1670 1512,1650 4520,3150 3740,3200"
                    fill="url(#hero-shaft-d)"
                    opacity="0.72"
                    filter="url(#hero-shaft-core)"
                  />
                </g>
                <g className="hero-shaft-mobile">
                  <polygon
                    points="1110,1672 1536,1640 3900,4060 1620,4170"
                    fill="url(#hero-shaft-m)"
                    filter="url(#hero-shaft-blur)"
                  />
                  <polygon
                    points="1130,1670 1512,1650 3290,4080 2060,4140"
                    fill="url(#hero-shaft-m)"
                    opacity="0.72"
                    filter="url(#hero-shaft-core)"
                  />
                </g>
              </svg>
              <LoveWordmark className="hero-love-svg" />
            </div>

            <div className="hero-subrow">
              <p className="hero-forcode" aria-label="For Code 2.0">
                <span aria-hidden="true">For Code</span>
                <span aria-hidden="true">2.0</span>
              </p>
              <p className="hero-presented">
                Web and Coding Club
                <br />
                Presents
              </p>
            </div>

            <div className="hero-script-wrap">
              <span className="hero-zerohour">Zero Hour</span>
            </div>

            <p className="hero-edition">
              <span aria-hidden="true" />
              <b>Second Edition</b>
              <span aria-hidden="true" />
            </p>
          </div>
        </div>

        <StandingFigure className="hero-floor" />

        <div className="hero-bottom">
          <p className="hero-tagline">
            <span>Think</span>
            <i aria-hidden="true">.</i>
            <span>Build</span>
            <i aria-hidden="true">.</i>
            <span>Innovate</span>
            <i aria-hidden="true">.</i>
          </p>
          <div className="hero-ctas">
            <Link href="/register" className="btn btn-gold">
              Register Now <ArrowRight size={15} />
            </Link>
            <a href="#tracks" className="btn btn-outline">
              Explore More <ArrowDown size={15} />
            </a>
          </div>
        </div>

        <p className="hero-credit">
          <span>Department of</span>
          <span>Computer Science and Engineering</span>
        </p>
      </div>
    </section>
  );
}
