"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENT_START } from "@/lib/data";
import { Starburst } from "./BrandShapes";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_WORDS: Array<{ text: string; serif?: boolean; accent?: boolean }> = [
  { text: "Thirty-six" },
  { text: "hours." },
  { text: "Six" },
  { text: "tracks." },
  { text: "One" },
  { text: "night", serif: true },
  { text: "built" },
  { text: "for" },
  { text: "zero", serif: true },
  { text: "hour.", serif: true, accent: true },
];

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function getCountdown() {
  const diff = new Date(EVENT_START).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return "00d 00h 00m 00s";
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff / 3_600_000) % 24);
  const m = Math.floor((diff / 60_000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return `${pad(d)}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}

export function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLSpanElement>(null);
  const [countdown, setCountdown] = useState("--d --h --m --s");
  const [istTime, setIstTime] = useState("--:--:--");

  // Live NIT Patna IST clock + countdown
  useEffect(() => {
    const update = () => {
      setCountdown(getCountdown());
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime("LIVE");
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Entrance + sticky scroll-scrub manifesto
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 901px)").matches;
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      if (reduced) return;

      const playEntrance = () => {
        const tl = gsap.timeline();
        tl.fromTo(
          lockupRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: "expo.out" }
        )
          .fromTo(
            ".hero-word-left",
            { x: 64 },
            { x: 0, duration: 0.95, ease: "power3.inOut" },
            "<0.08"
          )
          .fromTo(
            ".hero-word-right",
            { x: -64 },
            { x: 0, duration: 0.95, ease: "power3.inOut" },
            "<"
          )
          .fromTo(
            leadRef.current,
            { y: -14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
            "<0.15"
          )
          .fromTo(
            stripRef.current,
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
            "<0.12"
          );
      };

      if (document.documentElement.dataset.loader === "running") {
        const onLoaderDone = () => playEntrance();
        window.addEventListener("lfc:loader-done", onLoaderDone, { once: true });
      } else {
        playEntrance();
      }

      // Desktop sticky scrub: clear the foreground and reveal the manifesto.
      if (isDesktop) {
        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        scrubTl
          .to(stripRef.current, { y: 40, opacity: 0, duration: 0.35, ease: "none" }, 0)
          .to(leadRef.current, { y: -48, opacity: 0, duration: 0.35, ease: "none" }, 0)
          .to(
            lockupRef.current,
            { y: -110, opacity: 0, scale: 0.94, duration: 0.4, ease: "none" },
            0
          )
          .to(scrimRef.current, { opacity: 1, duration: 0.35, ease: "none" }, 0.15)
          .to(
            ".hero-m-word",
            {
              opacity: 1,
              y: 0,
              stagger: 0.03,
              duration: 0.22,
              ease: "power3.out",
            },
            0.48
          );
      }
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const spinStar = () => {
    if (!starRef.current) return;
    gsap.to(starRef.current, {
      rotation: "+=144",
      duration: 0.9,
      ease: "expo.out",
    });
  };

  return (
    <section
      ref={trackRef}
      className="hero-track"
      id="top"
      data-surface="dark"
      aria-label="Love For Code 2.0 — Zero Hour"
    >
      <div ref={stickyRef} className="hero-sticky">
        {/* Scrim & Scroll-Revealed Manifesto */}
        <div ref={scrimRef} className="hero-scrim" aria-hidden="true" />
        <div className="hero-manifesto" aria-hidden="true">
          <p className="hero-manifesto-text">
            {MANIFESTO_WORDS.map((word, idx) => (
              <span
                key={idx}
                className={`hero-m-word ${word.serif ? "kw" : ""} ${word.accent ? "accent-dark" : ""}`}
              >
                {word.text}
              </span>
            ))}
          </p>
        </div>

        {/* Foreground Split Display Lockup */}
        <div className="hero-fg">
          <div ref={leadRef} className="hero-lead-row">
            <span className="hero-lead-kicker">
              <span className="label-dot" />
              Web &amp; Coding Club · NIT Patna
            </span>
            <p className="hero-lead-sub">
              The flagship 36-hour hackathon. Think. Build. Innovate.
            </p>
          </div>

          <div ref={lockupRef} className="hero-lockup">
            <h1 className="hero-sr">Love For Code 2.0 — Zero Hour</h1>
            <div className="hero-row-top" aria-hidden="true">
              <span className="hero-word hero-word-left">LOVE</span>
              <span className="hero-word hero-word-right">CODE</span>
            </div>
            <div className="hero-row-bottom" aria-hidden="true">
              <span className="hero-script-word">Zero Hour</span>
              <span
                ref={starRef}
                className="hero-star"
                onClick={spinStar}
                onMouseEnter={spinStar}
                data-cursor="Spin"
              >
                <Starburst size="100%" />
              </span>
            </div>

            <div className="hero-actions">
              <MagneticButton
                as="link"
                href="/register"
                variant="primary"
                data-primary-cta="hero"
              >
                Register Now
              </MagneticButton>
              <MagneticButton as="a" href="#tracks" variant="ghost">
                Explore Tracks
              </MagneticButton>
            </div>
          </div>

          <div ref={stripRef} className="hero-bottom-strip">
            <span className="hero-meta-item">
              Dates <em>12–14 Feb 2027</em>
            </span>
            <span className="hero-meta-item is-gold">
              Prize Pool <em>₹17,000</em>
            </span>
            <span className="hero-meta-item">
              NIT Patna (IST) <em>{istTime}</em>
            </span>
            <span className="hero-meta-item">
              Tracks <em>06 Arenas</em>
            </span>
            <span className="hero-meta-item">
              Zero Hour In <em>{countdown}</em>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
