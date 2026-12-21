"use client";

import { useEffect, useState } from "react";
import { EVENT_START, TIMELINE } from "@/lib/data";
import { Starburst } from "./BrandShapes";
import { HelixTimeline, type HelixTimelineEvent } from "./HelixTimeline";
import { Reveal } from "./Reveal";

type TimeLeft = { days: string; hours: string; mins: string; secs: string };

const PHASE_IMAGES = [
  "/images/poster-lfc.jpg",
  "/images/theme-time.jpg",
  "/images/theme-agents.jpg",
  "/images/theme-shadow.jpg",
  "/images/about-crowd.jpg",
  "/images/about-hall.jpg",
];

const HELIX_EVENTS: HelixTimelineEvent[] = TIMELINE.map((item, idx) => ({
  id: item.phase,
  phase: item.phase,
  date: item.date,
  title: item.title,
  desc: item.desc,
  image: PHASE_IMAGES[idx % PHASE_IMAGES.length],
}));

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

  useEffect(() => {
    setTime(getTimeLeft());
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      className="band band-dark sheet-top sheet-overlap timeline-helix-section"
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
              Every great night has a beginning. Scroll through the orbital
              timeline — from first sign-up to the final spotlight at NIT Patna.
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
      </div>

      {/* 3D Cylindrical Helix Ribbon Timeline */}
      <HelixTimeline events={HELIX_EVENTS} />
    </section>
  );
}
