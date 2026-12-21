"use client";

import Image from "next/image";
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
  { text: "arenas." },
  { text: "One" },
  { text: "room", serif: true },
  { text: "built" },
  { text: "for" },
  { text: "builders", serif: true },
  { text: "who" },
  { text: "come" },
  { text: "alive" },
  { text: "at" },
  { text: "zero hour.", serif: true, accent: true },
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
  const portalStageRef = useRef<HTMLDivElement>(null);
  const portalCardRef = useRef<HTMLDivElement>(null);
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

  // Entrance + Sticky Scroll Scrub + Spring-Damper Card Drag/Tilt
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 901px)").matches;
    const track = trackRef.current;
    const portalStage = portalStageRef.current;
    const portalCard = portalCardRef.current;
    if (!track || !portalStage || !portalCard) return;

    const ctx = gsap.context(() => {
      if (reduced) return;

      const playEntrance = () => {
        const tl = gsap.timeline();
        tl.fromTo(
          lockupRef.current,
          { scale: 0.86, opacity: 0 },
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
            ".hero-plate, .hero-portal-card",
            { y: "-55vh", rotation: -12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              rotation: (i: number) => [-10, 8, -6, 5, -2.5, 3.5][i] ?? 0,
              duration: 1.05,
              stagger: 0.05,
              ease: "power4.out",
            },
            "<0.12"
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

      // Desktop Sticky Scroll Scrub: zoom portal full-bleed & reveal manifesto word-by-word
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
          .to(stripRef.current, { y: 40, opacity: 0, ease: "none" }, 0)
          .to(leadRef.current, { y: -48, opacity: 0, ease: "none" }, 0)
          .to(lockupRef.current, { y: -110, opacity: 0, scale: 0.94, ease: "none" }, 0.04)
          .to(".hero-plate", { opacity: 0, scale: 0.75, ease: "none" }, 0.05)
          .to(
            portalStage,
            {
              scale: () => {
                const rect = portalStage.getBoundingClientRect();
                const sx = window.innerWidth / Math.max(rect.width, 1);
                const sy = window.innerHeight / Math.max(rect.height, 1);
                return Math.max(sx, sy) * 1.08;
              },
              ease: "power2.inOut",
            },
            0.05
          )
          .to(
            portalCard,
            {
              rotation: 0,
              borderRadius: "4px",
              ease: "power2.inOut",
            },
            0.05
          )
          .to(scrimRef.current, { opacity: 1, ease: "none" }, 0.28)
          .to(
            ".hero-m-word",
            {
              opacity: 1,
              y: 0,
              stagger: 0.03,
              duration: 0.22,
              ease: "power3.out",
            },
            0.38
          );
      }
    }, trackRef);

    // Interactive Spring-Damper Drag + Velocity Tilt on the Portal Card Stack
    const fine = window.matchMedia("(pointer: fine)").matches;
    const plates = Array.from(portalStage.querySelectorAll(".hero-plate")) as HTMLElement[];
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let px = 0;
    let py = 0;
    let vx = 0;
    let vy = 0;
    let tx = 0;
    let ty = 0;
    let rafId = 0;

    const tick = () => {
      const K = 260;
      const C = 10.5;
      const dt = 0.016;

      if (!dragging) {
        const ax = -K * (px - tx) - C * vx;
        const ay = -K * (py - ty) - C * vy;
        vx += ax * dt;
        vy += ay * dt;
        px += vx * dt;
        py += vy * dt;
      }

      const moved = Math.abs(px) > 0.05 || Math.abs(py) > 0.05 || Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05;
      if (moved) {
        portalCard.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${(3.5 + px * 0.06).toFixed(2)}deg)`;
        plates.forEach((plate, idx) => {
          const factor = 0.18 + (plates.length - idx) * 0.11;
          const baseRot = [-10, 8, -6, 5, -2.5][idx] ?? 0;
          const baseX = [-18, 16, -10, 12, -4][idx] ?? 0;
          const baseY = [14, 10, -10, -8, 4][idx] ?? 0;
          plate.style.transform = `translate3d(${(baseX + px * factor).toFixed(1)}px, ${(baseY + py * factor).toFixed(1)}px, 0) rotate(${(baseRot + px * factor * 0.05).toFixed(2)}deg)`;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX - px;
      startY = e.clientY - py;
      portalStage.setPointerCapture(e.pointerId);
    };
    const onPointerMoveStage = (e: PointerEvent) => {
      if (!dragging) return;
      const rawX = e.clientX - startX;
      const rawY = e.clientY - startY;
      // Elastic resistance
      px = rawX * 0.72;
      py = rawY * 0.72;
    };
    const onPointerUp = () => {
      dragging = false;
      tx = 0;
      ty = 0;
    };

    const onWindowMove = (e: PointerEvent) => {
      if (!fine || dragging || window.scrollY > 180) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      tx = nx * 14;
      ty = ny * 10;
    };

    if (!reduced) {
      rafId = requestAnimationFrame(tick);
      portalStage.addEventListener("pointerdown", onPointerDown);
      portalStage.addEventListener("pointermove", onPointerMoveStage);
      portalStage.addEventListener("pointerup", onPointerUp);
      portalStage.addEventListener("pointercancel", onPointerUp);
      window.addEventListener("pointermove", onWindowMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      portalStage.removeEventListener("pointerdown", onPointerDown);
      portalStage.removeEventListener("pointermove", onPointerMoveStage);
      portalStage.removeEventListener("pointerup", onPointerUp);
      portalStage.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointermove", onWindowMove);
      ctx.revert();
    };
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
        {/* Expanding Stacked Showreel Portal */}
        <div className="hero-expand-media">
          <div
            ref={portalStageRef}
            className="hero-portal-stage"
            data-cursor="Drag"
            aria-label="Interactive showcase card"
          >
            <div className="hero-plate hero-plate-1" aria-hidden="true" />
            <div className="hero-plate hero-plate-2" aria-hidden="true" />
            <div className="hero-plate hero-plate-3" aria-hidden="true" />
            <div className="hero-plate hero-plate-4" aria-hidden="true" />
            <div className="hero-plate hero-plate-5" aria-hidden="true" />
            <div ref={portalCardRef} className="hero-portal-card">
              <Image
                src="/images/poster-lfc.jpg"
                alt="Love For Code 2.0 Zero Hour stage atmosphere"
                fill
                priority
                sizes="(max-width: 900px) 75vw, 310px"
              />
              <div className="hero-portal-tint" aria-hidden="true" />
              <span className="hero-portal-badge">36H · Live Sprint</span>
            </div>
          </div>
          <span className="hero-tilt-hint">Drag to tilt</span>
        </div>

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
              The second edition of our flagship 36-hour hackathon. Think. Build. Innovate.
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
              Prize Pool <em>₹2,50,000+</em>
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
