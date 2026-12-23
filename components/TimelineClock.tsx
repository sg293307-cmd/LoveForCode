"use client";

import { useEffect, useState } from "react";
import { EVENT_START } from "@/lib/data";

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

export function TimelineClock() {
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
  );
}
