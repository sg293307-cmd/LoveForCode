"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { TRACKS } from "@/lib/data";
import { Starburst, TrackBadge } from "./BrandShapes";
import { Reveal } from "./Reveal";

const TRACK_VISUALS: Record<
  (typeof TRACKS)[number]["icon"],
  { image: string; color: string; keywords: string[] }
> = {
  ai: {
    image: "/images/theme-agents.jpg",
    color: "#FF9EB4",
    keywords: ["Agents", "Vision", "RAG"],
  },
  web: {
    image: "/images/theme-time.jpg",
    color: "#F2CD7C",
    keywords: ["Realtime", "Local-First", "UX"],
  },
  cyber: {
    image: "/images/theme-shadow.jpg",
    color: "#F4B6A8",
    keywords: ["Defense", "Crypto", "Zero-Trust"],
  },
  fintech: {
    image: "/images/poster-lfc.jpg",
    color: "#C9A4C4",
    keywords: ["Payments", "Rails", "DeFi"],
  },
  health: {
    image: "/images/theme-human.jpg",
    color: "#8ED19A",
    keywords: ["Diagnostics", "Edge Care", "Access"],
  },
  open: {
    image: "/images/about-hall.jpg",
    color: "#E82342",
    keywords: ["Hardware", "Space", "Climate"],
  },
};

const CYCLE_MS = 5200;

export function Tracks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % TRACKS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = TRACKS[active];
  const currentMeta = TRACK_VISUALS[current.icon];

  return (
    <section
      className="band band-paper sheet-top sheet-overlap"
      id="tracks"
      data-surface="paper"
    >
      <div className="wrap">
        <div className="tracks-head">
          <Reveal className="tracks-head-left">
            <span className="label">
              <span className="label-dot" /> 01 — The Arenas
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              Six tracks.{" "}
              <span className="kw accent-paper">One night.</span>{" "}
              <span className="star-mark">
                <Starburst size={32} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="tracks-head-right" delay={120}>
            <p className="body-copy">
              Pick your battlefield. Every track is an open invitation to build
              something that outlives the night — with mentors, APIs and prize
              money waiting on the other side.
            </p>
          </Reveal>
        </div>

        <div
          className="tracks-split"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left: Hairline Accordion */}
          <div className="tracks-accordion" role="tablist" aria-label="Hackathon tracks">
            {TRACKS.map((track, idx) => {
              const isOpen = idx === active;
              const meta = TRACK_VISUALS[track.icon];
              return (
                <div key={track.index} className={`track-row ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isOpen}
                    className="track-trigger"
                    onClick={() => setActive(idx)}
                  >
                    <span className="track-trigger-left">
                      <span className="track-badge-wrap">
                        <TrackBadge variant={track.icon} size={40} />
                      </span>
                      <span className="track-title">{track.name}</span>
                    </span>
                    <span className="track-toggle-icon" aria-hidden="true">
                      {isOpen ? <Minus size={17} strokeWidth={2.2} /> : <Plus size={17} strokeWidth={2.2} />}
                    </span>
                  </button>

                  <div className="track-panel">
                    <div className="track-panel-inner">
                      <div className="track-panel-body">
                        <div className="track-tags">
                          <span>TRACK {track.index}</span>
                          {meta.keywords.map((kw) => (
                            <span key={kw} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                              <i>/</i> {kw}
                            </span>
                          ))}
                        </div>
                        <p className="track-desc">{track.desc}</p>
                        <Link href="/register" className="lnk" style={{ alignSelf: "flex-start" }}>
                          Register for this track <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Preview Card + Circular Selector Dots w/ Progress Ring */}
          <div className="tracks-preview">
            <Link
              href="/register"
              className="preview-card"
              style={{ display: "block" }}
              data-cursor="Enter"
            >
              <div className="preview-media">
                <Image
                  key={current.index}
                  src={currentMeta.image}
                  alt={current.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </div>
              <div className="preview-scrim" aria-hidden="true" />
              <div className="preview-top">
                <span className="preview-pill">
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: currentMeta.color,
                    }}
                  />
                  Track {current.index} / 06
                </span>
              </div>
              <div className="preview-bottom">
                <div className="preview-copy">
                  <small>{currentMeta.keywords.join(" · ")}</small>
                  <h3>{current.name}</h3>
                </div>
                <span className="preview-fab" aria-hidden="true">
                  <ArrowUpRight size={22} strokeWidth={2.2} />
                </span>
              </div>
            </Link>

            <div className="preview-dots" aria-label="Select track preview">
              {TRACKS.map((track, idx) => {
                const isActive = idx === active;
                const color = TRACK_VISUALS[track.icon].color;
                return (
                  <button
                    key={track.index}
                    type="button"
                    className={`preview-dot-btn ${isActive ? "is-active" : ""}`}
                    aria-label={`Show ${track.name}`}
                    onClick={() => setActive(idx)}
                  >
                    <svg className="preview-dot-ring" viewBox="0 0 48 48" aria-hidden="true">
                      <circle
                        cx="24"
                        cy="24"
                        r="22"
                        fill="none"
                        stroke="rgba(22,5,9,0.12)"
                        strokeWidth="2"
                      />
                      {isActive ? (
                        <circle
                          key={`${active}-${paused}`}
                          cx="24"
                          cy="24"
                          r="22"
                          fill="none"
                          stroke="#C1122C"
                          strokeWidth="2.2"
                          strokeDasharray="138.2"
                          strokeDashoffset={paused ? "0" : "138.2"}
                          strokeLinecap="round"
                        >
                          {!paused ? (
                            <animate
                              attributeName="stroke-dashoffset"
                              from="138.2"
                              to="0"
                              dur={`${CYCLE_MS}ms`}
                              fill="freeze"
                            />
                          ) : null}
                        </circle>
                      ) : null}
                    </svg>
                    <span className="preview-dot-core" style={{ background: color }}>
                      {track.index}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
