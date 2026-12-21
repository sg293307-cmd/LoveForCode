"use client";

import { useEffect, useState } from "react";
import { EVENT_START, TIMELINE } from "@/lib/data";
import { Reveal } from "./Reveal";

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

const INITIAL: TimeLeft = { days: "--", hours: "--", mins: "--", secs: "--" };

export function Timeline() {
  const [time, setTime] = useState<TimeLeft>(INITIAL);

  useEffect(() => {
    setTime(getTimeLeft());
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="section section-timeline" id="timeline">
      <div className="container-x">
        <div className="timeline-head">
          <Reveal>
            <span className="section-eyebrow">
              <span className="num">04</span> — The Countdown
            </span>
            <h2 className="section-title">
              THE ROAD TO
              <span className="line gold-text">ZERO HOUR.</span>
            </h2>
            <p className="section-lede">
              Every great night has a beginning. Here is how the second edition
              unfolds — from first sign-up to the final spotlight.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="timeline-countdown" aria-label="Time remaining until Zero Hour">
              <span className="cd-label">Zero Hour approaches in</span>
              <div className="cd-cell">
                <strong>{time.days}</strong>
                <span>Days</span>
              </div>
              <div className="cd-cell">
                <strong>{time.hours}</strong>
                <span>Hours</span>
              </div>
              <div className="cd-cell">
                <strong>{time.mins}</strong>
                <span>Minutes</span>
              </div>
              <div className="cd-cell">
                <strong>{time.secs}</strong>
                <span>Seconds</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="timeline-list">
          {TIMELINE.map((item, i) => (
            <Reveal key={item.phase} delay={(i % 2) * 80}>
              <div className="tl-item">
                <div className="tl-card">
                  <span className="tl-date">{item.date}</span>
                  <div className="tl-phase">{item.phase}</div>
                  <h3 className="tl-title">{item.title}</h3>
                  <p className="tl-desc">{item.desc}</p>
                </div>
                <span className="tl-marker" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
