"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { THEMES } from "@/lib/data";
import themeCommunity from "../public/images/theme-community.jpg";
import themeCyber from "../public/images/theme-cyber.jpg";
import themeDisaster from "../public/images/theme-disaster.jpg";
import themeFinance from "../public/images/theme-finance.jpg";
import themeFood from "../public/images/theme-food.jpg";
import themeHealth from "../public/images/theme-health2.jpg";
import themeLaw from "../public/images/theme-law.jpg";
import themeOpen from "../public/images/theme-open.jpg";
import { Starburst } from "./BrandShapes";

gsap.registerPlugin(ScrollTrigger);

// Static imports give us intrinsic dimensions + automatic blur placeholders
const THEME_IMAGES: Record<string, StaticImageData> = {
  "/images/theme-community.jpg": themeCommunity,
  "/images/theme-cyber.jpg": themeCyber,
  "/images/theme-disaster.jpg": themeDisaster,
  "/images/theme-finance.jpg": themeFinance,
  "/images/theme-food.jpg": themeFood,
  "/images/theme-health2.jpg": themeHealth,
  "/images/theme-law.jpg": themeLaw,
  "/images/theme-open.jpg": themeOpen,
};

const COUNT = THEMES.length;
const HALF = COUNT / 2;

/* Pose keyframes sampled at |distance| = 0, 1, 2, 3, 4 from the centre card. */
const POSE = {
  x: [0, 0.62, 1.0, 1.26, 1.43],
  y: [0, 5, 14, 26, 38],
  z: [0, -70, -150, -230, -300],
  scale: [1, 0.854, 0.718, 0.602, 0.518],
  rotateY: [0, 22, 30, 35, 38],
  rotateZ: [0, 2.2, 4.4, 6.4, 8],
  opacity: [1, 0.9, 0.68, 0.45, 0.3],
  saturate: [1, 0.72, 0.5, 0.36, 0.3],
  brightness: [1, 0.9, 0.82, 0.74, 0.7],
};

function sample(knots: number[], a: number): number {
  if (a >= 4) return knots[4];
  const i = Math.floor(a);
  const t = a - i;
  return knots[i] + (knots[i + 1] - knots[i]) * t;
}

/* Shortest signed distance on the ring, wrapped into [-4, 4). */
function wrapDelta(d: number): number {
  return ((((d + HALF) % COUNT) + COUNT) % COUNT) - HALF;
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export function Themes() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const activeRef = useRef(0);
  const controlRef = useRef({
    nudge: (_dir: number) => {},
    focus: (_index: number) => {},
  });
  const [active, setActive] = useState(0);
  const [isStatic, setIsStatic] = useState(false);

  /* Reduced motion (or a short landscape phone) skips the scroll-driven wheel
     and shows the plain vertical grid instead. */
  useEffect(() => {
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqShort = window.matchMedia("(max-width: 900px) and (max-height: 560px)");
    const apply = () => setIsStatic(mqReduce.matches || mqShort.matches);
    apply();
    mqReduce.addEventListener("change", apply);
    mqShort.addEventListener("change", apply);
    return () => {
      mqReduce.removeEventListener("change", apply);
      mqShort.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    if (isStatic) return;
    /* Skip the scroll stage on the first paint when the static grid applies. */
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 900px) and (max-height: 560px)").matches
    ) {
      return;
    }

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const cards = cardRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (cards.length !== COUNT) return;

    const clearPose = (el: HTMLElement) => {
      el.style.removeProperty("transform");
      el.style.removeProperty("opacity");
      el.style.removeProperty("z-index");
      el.style.removeProperty("visibility");
      el.style.removeProperty("pointer-events");
      el.style.removeProperty("--reveal");
      el.style.removeProperty("--veil");
      el.style.removeProperty("--sat");
      el.style.removeProperty("--br");
    };

    let stepPx = 0;
    let extra = 0;
    let cardW = 0;
    let spread = 1;
    let idleTimer = 0;
    let trigger: ScrollTrigger | undefined;

    const scrollP = { value: 0 };

    const applyHeight = () => {
      const vh = window.innerHeight;
      const compact = window.innerWidth <= 900;
      stepPx = compact
        ? gsap.utils.clamp(210, 290, vh * 0.33)
        : gsap.utils.clamp(300, 430, vh * 0.43);
      extra = stepPx * COUNT;
      section.style.setProperty("--themes-scroll", `${extra}px`);
    };

    const measure = () => {
      const stageW = stage.clientWidth || window.innerWidth;
      cardW = cards[0].offsetWidth || 340;
      /* Keep the widest visible side card inside the stage. */
      const allowed = stageW / 2 - 8 - 0.238 * cardW;
      spread = Math.min(
        1.1,
        Math.max(0.28, allowed / (1.362 * cardW))
      );
    };

    const pose = (p: number) => {
      let nearest = Math.round(p) % COUNT;
      if (nearest < 0) nearest += COUNT;

      for (let i = 0; i < COUNT; i++) {
        const el = cards[i];
        const d = wrapDelta(i - p);
        const a = Math.abs(d);
        const sign = d < 0 ? -1 : 1;

        const x = sign * sample(POSE.x, a) * cardW * spread;
        const y = sample(POSE.y, a);
        const z = sample(POSE.z, a);
        const scale = sample(POSE.scale, a);
        const ry = -sign * sample(POSE.rotateY, a);
        const rz = sign * sample(POSE.rotateZ, a);
        const fadeOut = clamp01((3.6 - a) / 0.45);
        const opacity = sample(POSE.opacity, a) * fadeOut;
        const reveal = clamp01(1 - a / 0.5);
        const veil = Math.min(0.3, Math.max(0, (a - 0.1) * 0.13));

        el.style.transform =
          `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) ` +
          `rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) ` +
          `scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(
          Math.round((10 - Math.min(a, 4)) * 100) + (a < 0.001 ? 50 : 0)
        );
        el.style.visibility = opacity <= 0.004 ? "hidden" : "visible";
        el.style.pointerEvents = opacity < 0.12 ? "none" : "auto";
        el.style.setProperty("--reveal", reveal.toFixed(3));
        el.style.setProperty("--veil", veil.toFixed(3));
        el.style.setProperty("--sat", sample(POSE.saturate, a).toFixed(3));
        el.style.setProperty("--br", sample(POSE.brightness, a).toFixed(3));
      }

      if (nearest !== activeRef.current) {
        cards[activeRef.current]?.classList.remove("is-active");
        cards[nearest]?.classList.add("is-active");
        activeRef.current = nearest;
        setActive(nearest);
      }
    };

    const scrollToY = (y: number, duration: number, immediate = false) => {
      const lenis = window.__lfcLenis;
      if (lenis) {
        if (immediate) {
          lenis.scrollTo(y, { immediate: true });
        } else {
          lenis.scrollTo(y, { duration, easing: easeOutQuart });
        }
        return;
      }
      window.scrollTo({
        top: y,
        behavior: immediate ? "auto" : "smooth",
      });
    };

    const scrollToStep = (k: number, duration: number) => {
      if (!trigger) return;
      scrollToY(trigger.start + k * stepPx, duration);
    };

    const jumpToStep = (k: number) => {
      if (!trigger) return;
      scrollToY(trigger.start + k * stepPx, 0, true);
    };

    /* Gently settle on the nearest card when scrolling pauses. */
    const queueSnap = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (!trigger) return;
        const p = scrollP.value;
        if (p <= 0.001 || p >= COUNT - 0.001) return;
        const nearest = Math.round(p);
        if (Math.abs(p - nearest) < 0.02) return;
        const y = window.scrollY;
        if (y <= trigger.start + 2 || y >= trigger.end - 2) return;
        scrollToStep(nearest, 0.42);
      }, 160);
    };

    const nudge = (dir: number) => {
      if (!trigger) return;
      const cur = Math.round(scrollP.value);
      let target = cur + dir;
      /* Seamlessly wrap at either end of the ring. */
      if (target > COUNT) {
        jumpToStep(0);
        target -= COUNT;
      } else if (target < 0) {
        jumpToStep(COUNT);
        target += COUNT;
      }
      scrollToStep(target, 0.62);
    };

    const focus = (index: number) => {
      if (!trigger) return;
      const p = scrollP.value;
      const cur = Math.round(p);

      /* Parked on the wrapped end (visually identical to step 0). */
      if (cur >= COUNT) {
        jumpToStep(0);
        if (index !== 0) {
          scrollToStep(index, Math.min(0.9, 0.5 + index * 0.055));
        }
        return;
      }

      let delta = index - cur;
      if (delta > HALF) delta -= COUNT;
      if (delta < -HALF) delta += COUNT;

      let target = cur + delta;
      if (target < 0) target += COUNT;
      if (target > COUNT) target -= COUNT;

      if (target === cur) {
        if (Math.abs(p - cur) > 0.03) scrollToStep(cur, 0.36);
        return;
      }
      scrollToStep(
        target,
        Math.min(0.9, 0.42 + Math.abs(target - cur) * 0.075)
      );
    };

    controlRef.current = { nudge, focus };

    applyHeight();
    measure();
    pose(0);
    stage.classList.add("is-ready");
    window.__lfcLenis?.resize();

    trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${extra}`,
      invalidateOnRefresh: true,
      onRefreshInit: () => {
        applyHeight();
        measure();
      },
      onRefresh: (self) => {
        scrollP.value = self.progress * COUNT;
        pose(scrollP.value);
      },
      onUpdate: (self) => {
        scrollP.value = self.progress * COUNT;
        pose(scrollP.value);
        if (self.isActive) queueSnap();
      },
    });

    scrollP.value = trigger.progress * COUNT;
    pose(scrollP.value);
    window.__lfcLenis?.resize();

    /* Late layout shifts (web-font swap, images above) move the trigger. */
    let alive = true;
    const refreshSoon = () => {
      if (alive) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refreshSoon).catch(() => {});
    const lateRefresh = window.setTimeout(refreshSoon, 700);
    const onWindowLoad = () => refreshSoon();
    if (document.readyState !== "complete") {
      window.addEventListener("load", onWindowLoad);
    }

    return () => {
      alive = false;
      window.clearTimeout(lateRefresh);
      window.removeEventListener("load", onWindowLoad);
      window.clearTimeout(idleTimer);
      trigger?.kill();
      stage.classList.remove("is-ready");
      cards.forEach(clearPose);
      section.style.removeProperty("--themes-scroll");
      controlRef.current = {
        nudge: () => {},
        focus: () => {},
      };
    };
  }, [isStatic]);

  return (
    <section
      ref={sectionRef}
      id="themes"
      className={`themes-section${isStatic ? " is-static" : ""}`}
      data-sticky-top
      aria-labelledby="themes-title"
    >
      <div className="themes-sticky">
        <div className="themes-backdrop" aria-hidden="true">
          <span className="themes-glow" />
          <svg
            className="themes-orbit"
            viewBox="0 0 800 800"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="400"
              cy="400"
              r="336"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
            <circle
              cx="400"
              cy="400"
              r="248"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <Starburst size={560} className="themes-sun" />
        </div>

        <div className="wrap themes-head">
          <div className="themes-head-left">
            <span className="label">
              <span className="label-dot" /> 02 — The Themes
            </span>
            <h2 id="themes-title" className="themes-title star-hover-parent">
              Eight themes.{" "}
              <span className="kw accent-dark">Start anywhere.</span>{" "}
              <span className="star-mark">
                <Starburst size={26} />
              </span>
            </h2>
          </div>
          <p className="themes-head-copy">
            Eight problem spaces. Scroll to spin the wheel — it loops forever.
          </p>
        </div>

        <div
          ref={stageRef}
          className="themes-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Hackathon themes"
        >
          <div className="themes-track">
            {THEMES.map((theme, idx) => {
              const isActive = active === idx;
              const themeImage = THEME_IMAGES[theme.image];
              return (
                <article
                  key={theme.index}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`theme-card${isActive ? " is-active" : ""}`}
                  aria-roledescription="slide"
                  aria-label={`${theme.index} — ${theme.title}`}
                >
                  <div className="theme-card-media" aria-hidden="true">
                    <Image
                      src={themeImage ?? theme.image}
                      alt={theme.alt}
                      fill
                      placeholder={themeImage ? "blur" : "empty"}
                      sizes="(max-width: 900px) 76vw, 420px"
                      style={{ objectPosition: theme.position }}
                      draggable={false}
                    />
                  </div>
                  <div className="theme-card-shade" aria-hidden="true" />
                  <div className="theme-card-veil" aria-hidden="true" />
                  <span className="theme-card-badge" aria-hidden="true">
                    {theme.index}
                  </span>
                  <span className="theme-card-mark" aria-hidden="true">
                    <Starburst size={22} />
                  </span>

                  <button
                    type="button"
                    className="theme-card-focus"
                    tabIndex={isActive || isStatic ? -1 : 0}
                    aria-label={`Bring ${theme.title} to the front`}
                    onClick={() => controlRef.current.focus(idx)}
                  />

                  <div className="theme-card-body">
                    <span className="theme-card-kicker">{theme.kicker}</span>
                    <h3 className="theme-card-title">{theme.title}</h3>
                    <p className="theme-card-desc">{theme.desc}</p>
                    <Link
                      href="/register"
                      className="theme-card-cta"
                      tabIndex={isActive || isStatic ? undefined : -1}
                    >
                      Claim this theme
                      <ArrowUpRight size={16} strokeWidth={2.2} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="wrap themes-controls">
          <div className="themes-arrows">
            <button
              type="button"
              className="themes-arrow"
              onClick={() => controlRef.current.nudge(-1)}
              aria-label="Previous theme"
            >
              <ArrowLeft size={19} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="themes-arrow"
              onClick={() => controlRef.current.nudge(1)}
              aria-label="Next theme"
            >
              <ArrowRight size={19} strokeWidth={2} />
            </button>
          </div>

          <div className="themes-dial">
            <div className="themes-dial-status" aria-live="polite">
              <span className="themes-dial-count">
                <strong>{THEMES[active].index}</strong>
                <span aria-hidden="true">
                  {" "}
                  / {String(COUNT).padStart(2, "0")}
                </span>
              </span>
              <span className="themes-dial-rule" aria-hidden="true" />
              <span className="themes-dial-title">{THEMES[active].title}</span>
            </div>
            <div className="themes-dial-dots" aria-label="Choose a theme">
              {THEMES.map((theme, idx) => (
                <button
                  key={theme.index}
                  type="button"
                  className={`themes-dial-dot${
                    active === idx ? " is-active" : ""
                  }`}
                  aria-label={`${theme.index} — ${theme.title}`}
                  aria-current={active === idx ? "true" : undefined}
                  onClick={() => controlRef.current.focus(idx)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>

          <Link
            href="/register"
            className="themes-cta"
            aria-label="Claim your theme"
          >
            <span className="themes-cta-full">Claim your theme</span>
            <ArrowUpRight size={17} strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
