"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EVENT_START, TIMELINE } from "@/lib/data";
import { Starburst } from "./BrandShapes";
import { Reveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger);

type TimeLeft = { days: string; hours: string; mins: string; secs: string };

function pad(value: number) {
  return String(Math.max(0, value)).padStart(2, "0");
}

function getTimeLeft(): TimeLeft {
  const diff = new Date(EVENT_START).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: "00", hours: "00", mins: "00", secs: "00" };
  }
  return {
    days: pad(Math.floor(diff / 86_400_000)),
    hours: pad(Math.floor((diff / 3_600_000) % 24)),
    mins: pad(Math.floor((diff / 60_000) % 60)),
    secs: pad(Math.floor((diff / 1000) % 60)),
  };
}

export function Timeline() {
  const [time, setTime] = useState<TimeLeft>({
    days: "--",
    hours: "--",
    mins: "--",
    secs: "--",
  });
  const listRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(fill, { scaleY: 1 });
      return;
    }

    const tween = gsap.to(fill, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: list,
        start: "top 75%",
        end: "bottom 65%",
        scrub: 0.5,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      className="band band-dark sheet-top sheet-overlap"
      id="timeline"
      data-surface="dark"
    >
      <div className="wrap">
        <div className="timeline-head">
          <Reveal className="timeline-head-left">
            <span className="label">
              <span className="label-dot" /> 04 — The Countdown
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              The road to{" "}
              <span className="kw accent-dark">zero hour.</span>{" "}
              <span className="star-mark">
                <Starburst size={30} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="timeline-head-right" delay={100}>
            <p className="body-copy">
              Every great night has a beginning. Here is how the second edition
              unfolds — from first sign-up to the final spotlight at NIT Patna.
            </p>
          </Reveal>
        </div>

        {/* 5-Column Vertical-Hairline Live Clock Strip */}
        <div className="clock-strip" aria-label="Time remaining until Zero Hour">
          <div className="clock-cell">
            <span className="clock-cell-label">Days</span>
            <span className="clock-cell-num">{time.days}</span>
          </div>
          <div className="clock-cell">
            <span className="clock-cell-label">Hours</span>
            <span className="clock-cell-num">{time.hours}</span>
          </div>
          <div className="clock-cell">
            <span className="clock-cell-label">Minutes</span>
            <span className="clock-cell-num">{time.mins}</span>
          </div>
          <div className="clock-cell">
            <span className="clock-cell-label">Seconds</span>
            <span className="clock-cell-num is-accent">{time.secs}</span>
          </div>
          <div className="clock-cell">
            <span className="clock-cell-label">NIT Patna Status</span>
            <span className="clock-status-pill">
              <i aria-hidden="true" /> Registrations Open
            </span>
          </div>
        </div>

        {/* Hairline Phase Rows with Scroll-Drawn Crimson Rail */}
        <div ref={listRef} className="tl-wrap">
          <div className="tl-rail" aria-hidden="true">
            <div ref={fillRef} className="tl-rail-fill" />
          </div>
          {TIMELINE.map((item, i) => (
            <Reveal key={item.phase} delay={(i % 3) * 60}>
              <div className="tl-row">
                <span className="tl-phase">{item.phase}</span>
                <span className="tl-date">{item.date}</span>
                <div className="tl-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
