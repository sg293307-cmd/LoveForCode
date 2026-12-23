"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { TRACKS } from "@/lib/data";
import themeTime from "../public/images/theme-time.jpg";
import themeHuman from "../public/images/theme-human.jpg";
import themeFinance from "../public/images/theme-finance.jpg";
import themeAgents from "../public/images/theme-agents.jpg";
import themeShadow from "../public/images/theme-shadow.jpg";
import themeOpen from "../public/images/theme-open.jpg";
import { Starburst } from "./BrandShapes";
import { Reveal } from "./Reveal";

const TRACK_VISUALS: Record<
  (typeof TRACKS)[number]["icon"],
  {
    image: StaticImageData;
    color: string;
    keywords: string[];
    spine: string;
    position: string;
  }
> = {
  web: {
    image: themeTime,
    color: "#F2CD7C",
    keywords: ["Frontend", "Full-stack", "Realtime"],
    spine: "Web",
    position: "center 50%",
  },
  app: {
    image: themeHuman,
    color: "#8ED19A",
    keywords: ["iOS", "Android", "Cross-platform"],
    spine: "App",
    position: "center 32%",
  },
  blockchain: {
    image: themeFinance,
    color: "#C9A4C4",
    keywords: ["Web3", "DeFi", "Smart Contracts"],
    spine: "Blockchain",
    position: "center 55%",
  },
  ai: {
    image: themeAgents,
    color: "#FF9EB4",
    keywords: ["Agents", "Vision", "ML"],
    spine: "AI / ML",
    position: "center 38%",
  },
  cyber: {
    image: themeShadow,
    color: "#F4B6A8",
    keywords: ["Defense", "Crypto", "Zero-Trust"],
    spine: "Cyber",
    position: "center 46%",
  },
  open: {
    image: themeOpen,
    color: "#E82342",
    keywords: ["Hardware", "Space", "Climate"],
    spine: "Open",
    position: "center 52%",
  },
};

export function Tracks() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section
      className="band band-dark"
      id="tracks"
    >
      <div className="wrap">
        <div className="tracks-head">
          <Reveal className="tracks-head-left">
            <span className="label">
              <span className="label-dot" /> 01 — The Arenas
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              Six tracks.{" "}
              <span className="kw accent-dark">One night.</span>{" "}
              <span className="star-mark">
                <Starburst size={32} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="tracks-head-right" delay={120}>
            <p className="body-copy">
              Pick your arena. Mentors and prize money on the line.
            </p>
          </Reveal>
        </div>

        <Reveal delay={140} y={40}>
          <div className="tracks-rail" role="list" aria-label="Hackathon tracks">
            {TRACKS.map((track, idx) => {
              const isOpen = active === idx;
              const meta = TRACK_VISUALS[track.icon];

              return (
                <article
                  key={track.index}
                  role="listitem"
                  className={`track-panel ${isOpen ? "is-open" : ""}`}
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                >
                  <div className="track-panel-media" aria-hidden="true">
                    <Image
                      src={meta.image}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes="(max-width: 900px) 100vw, 56vw"
                      style={{ objectPosition: meta.position }}
                    />
                  </div>
                  <div className="track-panel-scrim" aria-hidden="true" />

                  <span className="track-panel-num" aria-hidden="true">
                    {track.index}
                  </span>

                  <button
                    type="button"
                    className="track-panel-toggle"
                    aria-expanded={isOpen}
                    aria-label={`Show ${track.name} track`}
                    onClick={() => setActive(idx)}
                  />

                  {isOpen ? (
                    <button
                      type="button"
                      className="track-panel-close"
                      aria-label={`Close ${track.name}`}
                      onClick={() => setActive(null)}
                    >
                      <X size={21} strokeWidth={2} />
                    </button>
                  ) : null}

                  <div className="track-panel-spine" aria-hidden="true">
                    <span className="track-panel-spine-word">{meta.spine}</span>
                    <span className="track-panel-plus">+</span>
                  </div>

                  <div
                    className="track-panel-open"
                    aria-hidden={!isOpen}
                  >
                    <div className="track-panel-open-inner">
                      <span className="track-panel-kicker">
                        <span
                          className="track-panel-kicker-dot"
                          style={{ background: meta.color }}
                        />
                        {meta.keywords.join(" · ")}
                      </span>
                      <h3 className="track-panel-title">{track.name}</h3>
                      <p className="track-panel-desc">{track.desc}</p>
                      <Link
                        href="/register"
                        className="track-panel-link"
                        tabIndex={isOpen ? undefined : -1}
                      >
                        Explore track
                        <ArrowUpRight size={17} strokeWidth={2.2} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
