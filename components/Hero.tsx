"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import { EVENT_START, THEMES, TRACKS } from "@/lib/data";
import { Starburst } from "./BrandShapes";
import { MagneticButton } from "./MagneticButton";

const BARCODE_PATTERN = [
  3, 1.5, 2, 1.5, 4, 2, 1.5, 3, 1.5, 2.5, 1.5, 3.5, 2, 1.5, 2, 4, 1.5, 2.5,
  1.5, 3, 2, 1.5, 3.5, 1.5, 2, 2.5, 1.5, 4, 1.5, 2, 3, 1.5, 2, 1.5, 3.5, 2,
];

const TICKER_ITEMS = [
  `${TRACKS.length} TRACKS`,
  `${THEMES.length} THEMES`,
  "₹17,000 PRIZE POOL",
  "ZERO HOUR",
  "12–14 FEB 2027",
  "NIT PATNA",
  "36 HOURS",
];

type CountdownParts = {
  days: [string, string, string];
  clock: string;
};

type PhysicsState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  theta: number; // degrees, pivoting around clip
  omega: number; // deg/s
  dragging: boolean;
  moved: boolean;
  grabX: number;
  grabY: number;
  startX: number;
  startY: number;
  lastPointerX: number;
  lastPointerY: number;
  lastPointerTime: number;
  rafId: number;
  lastFrameTime: number;
  anchorY: number;
};

const MAX_PULL_X = 240;
const MAX_PULL_Y = 210;
const SPRING_K = 145;
const SPRING_C = 10.5;
const ROT_K = 78;
const ROT_C = 5.4;

function rubberBand(value: number, limit: number) {
  const abs = Math.abs(value);
  return Math.sign(value) * ((limit * abs) / (limit + abs * 0.85));
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function pad(n: number, len = 2) {
  return String(Math.max(0, n)).padStart(len, "0");
}

function getCountdownParts(): CountdownParts {
  const diff = new Date(EVENT_START).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: ["0", "0", "0"], clock: "00:00:00" };
  }
  const totalDays = Math.min(999, Math.floor(diff / 86_400_000));
  const h = Math.floor((diff / 3_600_000) % 24);
  const m = Math.floor((diff / 60_000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const dStr = pad(totalDays, 3);
  return {
    days: [dStr[0], dStr[1], dStr[2]],
    clock: `${pad(h)}:${pad(m)}:${pad(s)}`,
  };
}

function FlipTile({ digit, size = "md" }: { digit: string; size?: "md" | "sm" }) {
  return (
    <span className={`hero-flip hero-flip--${size}`} aria-hidden="true">
      <span className="hero-flip-digit tabular">{digit}</span>
    </span>
  );
}

function ScallopSeal({ className = "" }: { className?: string }) {
  return (
    <div className={`hero-seal ${className}`} aria-label="36 hours duration">
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-seal-svg"
        aria-hidden="true"
      >
        <path
          d="M60 4L71.2 15.8L87.5 13.3L91.6 29.2L106.7 35.1L103 51.1L114.2 63L103.5 75.3L107.6 91.2L92.1 96.4L88.3 112.4L71.9 109.7L60 120L48.1 109.7L31.7 112.4L27.9 96.4L12.4 91.2L16.5 75.3L5.8 63L17 51.1L13.3 35.1L28.4 29.2L32.5 13.3L48.8 15.8L60 4Z"
          className="hero-seal-shape"
        />
      </svg>
      <div className="hero-seal-text" aria-hidden="true">
        <strong className="tabular">36</strong>
        <span>Hours</span>
      </div>
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRigRef = useRef<HTMLDivElement>(null);
  const badgeMoverRef = useRef<HTMLDivElement>(null);
  const badgePivotRef = useRef<HTMLDivElement>(null);
  const badgeCardRef = useRef<HTMLDivElement>(null);
  const strapBackRef = useRef<HTMLDivElement>(null);
  const strapFrontRef = useRef<HTMLDivElement>(null);

  const physicsRef = useRef<PhysicsState>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    theta: 0,
    omega: 0,
    dragging: false,
    moved: false,
    grabX: 0,
    grabY: 0,
    startX: 0,
    startY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastPointerTime: 0,
    rafId: 0,
    lastFrameTime: 0,
    anchorY: 460,
  });

  const [countdown, setCountdown] = useState<CountdownParts>({
    days: ["-", "-", "-"],
    clock: "--:--:--",
  });
  const [istTime, setIstTime] = useState("--:--:--");
  const [isDragging, setIsDragging] = useState(false);

  // Sync strap geometry & badge transforms without React re-renders
  const applyPhysicsToDom = () => {
    const p = physicsRef.current;
    const mover = badgeMoverRef.current;
    const pivot = badgePivotRef.current;
    const strapFront = strapFrontRef.current;
    const strapBack = strapBackRef.current;

    if (mover) {
      mover.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
    }
    if (pivot) {
      pivot.style.transform = `rotate(${p.theta.toFixed(2)}deg)`;
    }

    const baseLen = p.anchorY;
    // Fixed top anchors relative to resting clip position
    const frontAnchorX = -baseLen * 0.07; // matches resting ~-4deg tilt
    const backAnchorX = baseLen * 0.12; // matches resting ~+7deg tilt

    if (strapFront) {
      const dx = frontAnchorX - p.x;
      const dy = -baseLen - p.y;
      const dist = Math.max(48, Math.hypot(dx, dy));
      const deg = Math.atan2(dx, -dy) * (180 / Math.PI);
      strapFront.style.height = `${(dist + 14).toFixed(1)}px`;
      strapFront.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    }

    if (strapBack) {
      const dx = backAnchorX - p.x;
      const dy = -baseLen - p.y;
      const dist = Math.max(48, Math.hypot(dx, dy));
      const deg = Math.atan2(dx, -dy) * (180 / Math.PI);
      strapBack.style.height = `${(dist + 14).toFixed(1)}px`;
      strapBack.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    }
  };

  const stopLoop = () => {
    const p = physicsRef.current;
    if (p.rafId) {
      window.cancelAnimationFrame(p.rafId);
      p.rafId = 0;
    }
  };

  const tickPhysics = (now: number) => {
    const p = physicsRef.current;
    const dt = p.lastFrameTime
      ? Math.min(0.032, (now - p.lastFrameTime) / 1000)
      : 1 / 60;
    p.lastFrameTime = now;

    if (p.dragging) {
      // Gently swing badge toward equilibrium beneath the lanyard anchor while held
      const pullAngle = clamp(-Math.atan2(p.x, p.anchorY + p.y) * (180 / Math.PI) * 1.15, -24, 24);
      const velTilt = clamp(p.vx * -0.011, -12, 12);
      const targetTheta = clamp(pullAngle + velTilt, -28, 28);
      const alpha = ROT_K * (targetTheta - p.theta) - ROT_C * 1.45 * p.omega;
      p.omega += alpha * dt;
      p.theta += p.omega * dt;
      // Decay instantaneous drag velocity when pointer pauses
      p.vx *= Math.pow(0.04, dt);
      p.vy *= Math.pow(0.04, dt);
      applyPhysicsToDom();
      p.rafId = window.requestAnimationFrame(tickPhysics);
      return;
    }

    // Continuous subtle organic idle sway when not dragged
    const t = now * 0.001;
    const ambientX = Math.sin(t * 1.15) * 10 + Math.sin(t * 0.53) * 4;
    const ambientY = Math.sin(t * 1.65) * 5 + Math.cos(t * 0.78) * 2;
    const ambientTheta =
      Math.sin(t * 1.15 - 0.55) * 3.1 + Math.cos(t * 0.62) * 1.2;

    // Damped spring return toward ambient hanging sway (with pendulum-coupled rotation)
    const ax = -SPRING_K * (p.x - ambientX) - SPRING_C * p.vx;
    const ay = -SPRING_K * (p.y - ambientY) - SPRING_C * p.vy;
    p.vx += ax * dt;
    p.vy += ay * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;

    const restAngle = clamp(
      ambientTheta -
        Math.atan2(p.x - ambientX, p.anchorY + p.y) * (180 / Math.PI) * 1.1 -
        ax * 0.0085,
      -34,
      34
    );
    const alpha = ROT_K * (restAngle - p.theta) - ROT_C * p.omega;
    p.omega += alpha * dt;
    p.theta += p.omega * dt;

    applyPhysicsToDom();
    p.rafId = window.requestAnimationFrame(tickPhysics);
  };

  const ensureLoop = () => {
    const p = physicsRef.current;
    if (!p.rafId) {
      p.lastFrameTime = 0;
      p.rafId = window.requestAnimationFrame(tickPhysics);
    }
  };

  // Match strap anchor length to breakpoint + start living ambient sway
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const updateAnchor = () => {
      physicsRef.current.anchorY = window.innerWidth <= 1024 ? 112 : 460;
      applyPhysicsToDom();
    };
    updateAnchor();

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!reduced) {
        ensureLoop();
      }
    };

    if (!reduced) {
      ensureLoop();
    }

    window.addEventListener("resize", updateAnchor);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("resize", updateAnchor);
      document.removeEventListener("visibilitychange", onVisibility);
      stopLoop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live NIT Patna IST clock + Zero Hour countdown
  useEffect(() => {
    const update = () => {
      setCountdown(getCountdownParts());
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

  // Entrance animations respecting PageLoader lifecycle
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = sectionRef.current;
    if (!section || reduced) return;

    const ctx = gsap.context(() => {
      const playEntrance = () => {
        const tl = gsap.timeline();

        tl.fromTo(
          ".hero-anim-left",
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.08,
            ease: "expo.out",
          }
        )
          .fromTo(
            badgeRigRef.current,
            { y: -72, opacity: 0, rotation: -6 },
            {
              y: 0,
              opacity: 1,
              rotation: 0,
              duration: 1.05,
              ease: "elastic.out(1, 0.72)",
            },
            "<0.08"
          )
          .fromTo(
            ".hero-sticker-pop",
            { scale: 0.4, opacity: 0, rotation: -18 },
            {
              scale: 1,
              opacity: 1,
              rotation: (i: number) => (i === 0 ? 8 : -10),
              duration: 0.7,
              stagger: 0.1,
              ease: "back.out(1.9)",
            },
            "-=0.58"
          )
          .fromTo(
            ".hero-ticker-wrap",
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.68, ease: "power3.out" },
            "-=0.65"
          );
      };

      if (document.documentElement.dataset.loader === "running") {
        const onLoaderDone = () => playEntrance();
        window.addEventListener("lfc:loader-done", onLoaderDone, { once: true });
      } else {
        playEntrance();
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Drag & pull handlers on the ID card
  const handlePassPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    e.stopPropagation();

    const p = physicsRef.current;
    const card = badgeCardRef.current;
    if (card) {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    }

    p.dragging = true;
    p.moved = false;
    p.grabX = e.clientX;
    p.grabY = e.clientY;
    p.startX = p.x;
    p.startY = p.y;
    p.lastPointerX = e.clientX;
    p.lastPointerY = e.clientY;
    p.lastPointerTime = performance.now();
    p.vx = 0;
    p.vy = 0;

    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    ensureLoop();
  };

  const handlePassPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging) return;
    e.stopPropagation();

    const now = performance.now();
    const dt = Math.max(0.008, (now - p.lastPointerTime) / 1000);
    const rawX = p.startX + (e.clientX - p.grabX);
    const rawY = p.startY + (e.clientY - p.grabY);

    if (Math.hypot(e.clientX - p.grabX, e.clientY - p.grabY) > 5) {
      p.moved = true;
    }

    const nextX = rubberBand(rawX, MAX_PULL_X);
    const nextY = rubberBand(Math.max(-90, rawY), MAX_PULL_Y);

    p.vx = clamp((nextX - p.x) / dt, -2200, 2200);
    p.vy = clamp((nextY - p.y) / dt, -2200, 2200);
    p.x = nextX;
    p.y = nextY;
    p.lastPointerX = e.clientX;
    p.lastPointerY = e.clientY;
    p.lastPointerTime = now;

    applyPhysicsToDom();
  };

  const handlePassPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging) return;
    e.stopPropagation();

    p.dragging = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      p.x = 0;
      p.y = 0;
      p.vx = 0;
      p.vy = 0;
      p.theta = 0;
      p.omega = 0;
      applyPhysicsToDom();
      stopLoop();
      return;
    }

    // Playful bounce/tug impulse on a quick tap/click
    if (!p.moved) {
      p.vy += 320;
      p.omega += (Math.random() > 0.5 ? 1 : -1) * 140;
    }

    ensureLoop();
  };

  // Gentle brush nudge when cursor first enters the hanging card
  const handlePassPointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (
      p.dragging ||
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const fromLeft = e.clientX < rect.left + rect.width / 2;
    p.vx += fromLeft ? 95 : -95;
    p.vy += 45;
    p.omega += fromLeft ? -48 : 48;
    ensureLoop();
  };

  // Subtle interactive badge 3D tilt when hovering (paused while dragging)
  const handleStageMove = (e: PointerEvent<HTMLDivElement>) => {
    const card = badgeCardRef.current;
    if (
      !card ||
      physicsRef.current.dragging ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--rx", `${(-ny * 8).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${(nx * 10).toFixed(2)}deg`);
  };

  const handleStageLeave = () => {
    const card = badgeCardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  const countdownSrText =
    countdown.clock === "--:--:--"
      ? "Countdown to Zero Hour"
      : `${countdown.days.join("")} days and ${countdown.clock} until Zero Hour`;

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      id="top"
      aria-label="Love For Code 2.0 — Zero Hour"
    >
      {/* Subtle ambient background glow using existing theme tokens */}
      <div className="hero-ambient" aria-hidden="true" />

      <div className="wrap hero-main">
        {/* Left Column: Kicker, Display Title, Flip-Date, CTA + Summary */}
        <div className="hero-col-left">
          <div className="hero-eyebrow hero-anim-left">
            <span className="hero-eyebrow-ring" aria-hidden="true" />
            <span className="label">Web &amp; Coding Club · NIT Patna</span>
          </div>

          <h1 className="h1 hero-title hero-anim-left">
            <span className="hero-title-line">Love For</span>
            <span className="hero-title-line hero-title-accent">Code 2.0</span>
          </h1>

          <div
            className="hero-date-row hero-anim-left"
            aria-label="12 to 14 February 2027, NIT Patna, India"
          >
            <div className="hero-date-tiles" aria-hidden="true">
              <div className="hero-date-pair">
                <FlipTile digit="1" />
                <FlipTile digit="2" />
              </div>
              <span className="hero-date-dash">—</span>
              <div className="hero-date-pair">
                <FlipTile digit="1" />
                <FlipTile digit="4" />
              </div>
            </div>
            <div className="hero-date-meta" aria-hidden="true">
              <span className="hero-date-month">Feb</span>
              <span className="hero-date-year tabular">2027</span>
              <span className="hero-date-loc">NIT Patna, IN</span>
            </div>
          </div>

          <div className="hero-action-row hero-anim-left">
            <MagneticButton
              as="link"
              href="/register"
              variant="primary"
              data-primary-cta="hero"
            >
              Register Now
            </MagneticButton>
            <div className="hero-action-copy">
              <p className="body-copy">
                The flagship 36-hour hackathon. Think. Build. Innovate.
              </p>
              <a href="#tracks" className="lnk hero-action-link">
                Explore tracks
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Concentric Rings, Lanyard Strap, Draggable Pass Badge & Seals */}
        <div
          className="hero-col-right"
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
        >
          <div className="hero-rings" aria-hidden="true">
            <span className="hero-ring hero-ring--outer" />
            <span className="hero-ring hero-ring--inner" />
            <span className="hero-ring-glow" />
            <span className="hero-accent-dot" />
          </div>

          {/* Stationary ghost pass peeking behind for drag depth */}
          <div className="hero-badge-ghost" aria-hidden="true">
            <span className="hero-badge-ghost-bar" />
          </div>

          {/* GSAP entrance container */}
          <div ref={badgeRigRef} className="hero-badge-rig">
            {/* Physics translation container (moves clip + card together) */}
            <div ref={badgeMoverRef} className="hero-badge-mover">
              {/* Hanging lanyard ribbons dynamically stretching to top anchors */}
              <div className="hero-lanyard" aria-hidden="true">
                <div ref={strapBackRef} className="hero-strap hero-strap--back">
                  <span>
                    Zero Hour · Think · Build · Innovate · Zero Hour · Think ·
                    Build · Innovate ·
                  </span>
                </div>
                <div ref={strapFrontRef} className="hero-strap hero-strap--front">
                  <span>
                    NIT Patna · Love For Code 2.0 · NIT Patna · Love For Code
                    2.0 ·
                  </span>
                </div>
                <div
                  className={`hero-clip ${isDragging ? "is-pulling" : ""}`}
                >
                  <span className="hero-clip-loop" />
                  <span className="hero-clip-body" />
                  <span className="hero-clip-prong" />
                </div>
              </div>

              {/* Pendulum pivot container anchored at the clip slot */}
              <div ref={badgePivotRef} className="hero-pass-pivot">
                {/* Main tilted draggable ID pass card */}
                <div
                  ref={badgeCardRef}
                  className={`hero-pass ${isDragging ? "is-dragging" : ""}`}
                  onPointerEnter={handlePassPointerEnter}
                  onPointerDown={handlePassPointerDown}
                  onPointerMove={handlePassPointerMove}
                  onPointerUp={handlePassPointerUp}
                  onPointerCancel={handlePassPointerUp}
                  aria-roledescription="Draggable badge"
                >
                  <div className="hero-pass-slot" aria-hidden="true" />

                  <div className="hero-pass-body">
                    <div className="hero-pass-kicker">Zero Hour 2.0</div>
                    <div className="hero-pass-sub">Hello, I&apos;m a</div>
                    <div className="hero-pass-role">Builder</div>

                    <div
                      className="hero-pass-countdown"
                      aria-label={countdownSrText}
                    >
                      <div className="hero-pass-days" aria-hidden="true">
                        {countdown.days.map((d, i) => (
                          <FlipTile key={i} digit={d} size="sm" />
                        ))}
                      </div>
                      <div className="hero-pass-clock-meta" aria-hidden="true">
                        <span className="hero-pass-clock-label">
                          Days
                          <br />
                          to go
                        </span>
                        <span className="hero-pass-clock tabular">
                          {countdown.clock}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="hero-pass-foot">
                    <div className="hero-pass-barcode" aria-hidden="true">
                      {BARCODE_PATTERN.map((w, idx) => (
                        <span key={idx} style={{ width: `${w}px` }} />
                      ))}
                    </div>
                    <div className="hero-pass-foot-meta">
                      <span>All Access · Zero Hour</span>
                      <span className="tabular">
                        0{TRACKS.length} Arenas · IST {istTime}
                      </span>
                    </div>
                  </div>

                  {/* Circular Prize Pool Sticker overlapping top-right */}
                  <div className="hero-sticker-prize hero-sticker-pop">
                    <span>Prize Pool</span>
                    <strong className="tabular">₹17,000</strong>
                  </div>

                  {/* Scalloped 36 Hours Seal overlapping bottom-left */}
                  <ScallopSeal className="hero-sticker-hours hero-sticker-pop" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Perforated Divider & Full-Bleed Accent Ticker */}
      <div className="hero-ticker-wrap">
        <div className="hero-perforation" aria-hidden="true" />
        <div className="hero-ticker" aria-label="Event highlights">
          <div className="hero-ticker-track">
            {[0, 1].map((dup) => (
              <div
                className="hero-ticker-group"
                key={dup}
                aria-hidden={dup === 1 ? "true" : undefined}
              >
                {TICKER_ITEMS.map((item) => (
                  <span className="hero-ticker-item" key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <Starburst size={18} className="hero-ticker-star" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
