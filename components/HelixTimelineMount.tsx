"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { HelixTimelineEvent } from "./HelixTimeline";

const HelixTimeline = dynamic(
  () => import("./HelixTimeline").then((mod) => mod.HelixTimeline),
  {
    ssr: false,
    loading: () => <HelixPlaceholder />,
  }
);

function HelixPlaceholder({
  events = [],
}: {
  events?: HelixTimelineEvent[];
}) {
  const first = events[0];
  return (
    <div className="helix-track is-loading" aria-hidden="true">
      <div className="helix-stage">
        <div className="helix-bg-grid" />
        <div className="helix-vignette" />
        {first ? (
          <div className="helix-overlay">
            <div className="helix-overlay-card">
              <div className="helix-overlay-top">
                <span className="helix-pill">{first.phase}</span>
                <span className="helix-date">{first.date}</span>
              </div>
              <h3 className="helix-title">{first.title}</h3>
              <p className="helix-desc">{first.desc}</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function HelixTimelineMount({ events }: { events: HelixTimelineEvent[] }) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el) return;

    // Defer loading three.js + WebGL until the timeline is near the viewport.
    if (typeof IntersectionObserver === "undefined") {
      setShouldMount(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={anchorRef} className="helix-mount">
      {shouldMount ? (
        <HelixTimeline events={events} />
      ) : (
        <HelixPlaceholder events={events} />
      )}
    </div>
  );
}
