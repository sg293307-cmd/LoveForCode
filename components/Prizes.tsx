"use client";

import { useState } from "react";
import { Starburst } from "./BrandShapes";
import { Reveal } from "./Reveal";

type PrizeItem = {
  rank: string;
  place: string;
  amount: string;
  note: string;
  winner: boolean;
  slot: "left" | "center" | "right";
  path: string;
};

// Shared viewBox="0 0 1200 440"
// Wide at top (total 1200), smoothly curving inward to narrow base (total 840),
// sharp rectangular corners, all 3 panels in continuous edge-to-edge contact.
const PODIUM: PrizeItem[] = [
  {
    rank: "02",
    place: "First Runner-Up",
    amount: "₹5,000",
    note: "A breath behind the champion.",
    winner: false,
    slot: "left",
    path: "M 0 64 L 390 64 C 392 240 409 365 450 440 L 180 440 C 56 365 6 240 0 64 Z",
  },
  {
    rank: "01",
    place: "Champion",
    amount: "₹7,000",
    note: "The last team standing.",
    winner: true,
    slot: "center",
    path: "M 390 0 L 810 0 L 810 64 C 808 240 791 365 750 440 L 450 440 C 409 365 392 240 390 64 Z",
  },
  {
    rank: "03",
    place: "Second Runner-Up",
    amount: "₹3,000",
    note: "On the podium, under the lights.",
    winner: false,
    slot: "right",
    path: "M 810 64 L 1200 64 C 1194 240 1144 365 1020 440 L 750 440 C 791 365 808 240 810 64 Z",
  },
];

// Display Champion first when stacked on mobile
const MOBILE_ORDER = [PODIUM[1], PODIUM[0], PODIUM[2]];

export function Prizes() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="band band-dark" id="prizes">
      <div className="wrap">
        <div className="prizes-head">
          <Reveal className="prizes-head-left">
            <span className="label">
              <span className="label-dot" /> 03 — The Spoils
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              The night <span className="kw accent-dark">pays off.</span>{" "}
              <span className="star-mark">
                <Starburst size={30} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="prizes-total" delay={100}>
            <div className="prizes-total-num">
              <em>₹</em>17,000
            </div>
            <span>Total prize pool</span>
          </Reveal>
        </div>

        {/* Desktop: Unified Curved-Taper Contact Podium */}
        <Reveal delay={100} y={28}>
          <div
            className="prize-podium"
            role="list"
            aria-label="Hackathon podium prizes"
            onMouseLeave={() => setHovered(null)}
          >
            <svg
              className="prize-podium-svg"
              viewBox="0 0 1200 440"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lfc-prize-win-glow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#27191c" />
                  <stop offset="56%" stopColor="#1c1215" />
                  <stop offset="100%" stopColor="#140e10" />
                </linearGradient>
                <linearGradient id="lfc-prize-side-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1a1214" />
                  <stop offset="100%" stopColor="#120c0e" />
                </linearGradient>
                <linearGradient id="lfc-prize-side-hover" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#24181b" />
                  <stop offset="100%" stopColor="#161012" />
                </linearGradient>
                <linearGradient id="lfc-prize-win-hover" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#311f23" />
                  <stop offset="58%" stopColor="#211619" />
                  <stop offset="100%" stopColor="#161012" />
                </linearGradient>
              </defs>

              {/* Render non-winner sides first, then Champion on top so gold seam strokes sit cleanly above */}
              {PODIUM.filter((p) => !p.winner).map((prize) => {
                const isActive = hovered === prize.rank;
                return (
                  <path
                    key={prize.rank}
                    d={prize.path}
                    className={`prize-panel-shape ${isActive ? "is-active" : ""}`}
                    fill={
                      isActive
                        ? "url(#lfc-prize-side-hover)"
                        : "url(#lfc-prize-side-fill)"
                    }
                    stroke={
                      isActive
                        ? "rgba(178, 65, 80, 0.52)"
                        : "rgba(237, 230, 220, 0.14)"
                    }
                    strokeWidth={isActive ? 2 : 1.25}
                    vectorEffect="non-scaling-stroke"
                    onMouseEnter={() => setHovered(prize.rank)}
                  />
                );
              })}

              {PODIUM.filter((p) => p.winner).map((prize) => {
                const isActive = hovered === prize.rank;
                return (
                  <path
                    key={prize.rank}
                    d={prize.path}
                    className={`prize-panel-shape is-winner ${isActive ? "is-active" : ""}`}
                    fill={
                      isActive
                        ? "url(#lfc-prize-win-hover)"
                        : "url(#lfc-prize-win-glow)"
                    }
                    stroke={
                      isActive
                        ? "rgba(204, 178, 126, 0.78)"
                        : "rgba(204, 178, 126, 0.38)"
                    }
                    strokeWidth={isActive ? 2.25 : 1.5}
                    vectorEffect="non-scaling-stroke"
                    onMouseEnter={() => setHovered(prize.rank)}
                  />
                );
              })}

              {/* Subtle top accent rules on each sharp rectangular edge */}
              <line
                x1="0"
                y1="64"
                x2="390"
                y2="64"
                stroke={hovered === "02" ? "#b24150" : "rgba(237, 230, 220, 0.24)"}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="390"
                y1="0"
                x2="810"
                y2="0"
                stroke="#ccb27e"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="810"
                y1="64"
                x2="1200"
                y2="64"
                stroke={hovered === "03" ? "#b24150" : "rgba(237, 230, 220, 0.24)"}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {PODIUM.map((prize) => {
              const isActive = hovered === prize.rank;
              return (
                <article
                  key={prize.rank}
                  role="listitem"
                  className={`prize-slot prize-slot--${prize.slot} ${
                    prize.winner ? "is-winner" : ""
                  } ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => setHovered(prize.rank)}
                  onFocus={() => setHovered(prize.rank)}
                >
                  <div className="prize-rank-row">
                    <span className="prize-rank">
                      Rank / {prize.rank} · {prize.place}
                    </span>
                    {prize.winner ? (
                      <span className="prize-star" aria-hidden="true">
                        <Starburst size={20} />
                      </span>
                    ) : null}
                  </div>
                  <p className="prize-amount">{prize.amount}</p>
                  <p className="prize-note">{prize.note}</p>
                </article>
              );
            })}
          </div>

          {/* Mobile: Stacked sharp rectangular panels touching edge-to-edge, tapering narrower below */}
          <div className="prize-mobile-stack" aria-label="Hackathon podium prizes">
            {MOBILE_ORDER.map((prize) => (
              <article
                key={prize.rank}
                className={`prize-mobile-card ${prize.winner ? "is-winner" : ""}`}
              >
                <div className="prize-rank-row">
                  <span className="prize-rank">
                    Rank / {prize.rank} · {prize.place}
                  </span>
                  {prize.winner ? (
                    <span className="prize-star" aria-hidden="true">
                      <Starburst size={18} />
                    </span>
                  ) : null}
                </div>
                <p className="prize-amount">{prize.amount}</p>
                <p className="prize-note">{prize.note}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="prize-best">
            <div>
              <span className="label">Special award</span>
              <h3 className="h3">Best 1st Year Team</h3>
            </div>
            <p className="prize-best-amount">₹2,000</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
