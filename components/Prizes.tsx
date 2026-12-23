"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

type PrizeItem = {
  rank: string;
  place: string;
  amount: string;
  note: string;
  winner: boolean;
  slot: "left" | "center" | "right";
  tone: "crimson" | "gold" | "paper";
  path: string;
  fill: string;
  fillHover: string;
};

// Shared viewBox="0 0 1200 440"
// Wide at top (1200), sweeping INWARD (concave) to a narrow base (850),
// sharp rectangular corners, all 3 solid panels in direct contact with zero gap.
const PODIUM: PrizeItem[] = [
  {
    rank: "02",
    place: "First Runner-Up",
    amount: "₹5,000",
    note: "A breath behind the champion.",
    winner: false,
    slot: "left",
    tone: "crimson",
    path: "M 0 64 L 390 64 C 425 140 448 265 455 440 L 175 440 C 156 250 92 128 0 64 Z",
    fill: "#c1122c",
    fillHover: "#a80f26",
  },
  {
    rank: "01",
    place: "Champion",
    amount: "₹7,000",
    note: "The last team standing.",
    winner: true,
    slot: "center",
    tone: "gold",
    path: "M 390 0 L 810 0 L 810 64 C 775 140 752 265 745 440 L 455 440 C 448 265 425 140 390 64 Z",
    fill: "#f2cd7c",
    fillHover: "#e7be63",
  },
  {
    rank: "03",
    place: "Second Runner-Up",
    amount: "₹3,000",
    note: "On the podium, under the lights.",
    winner: false,
    slot: "right",
    tone: "paper",
    path: "M 810 64 L 1200 64 C 1108 128 1044 250 1025 440 L 745 440 C 752 265 775 140 810 64 Z",
    fill: "#f6eee4",
    fillHover: "#eae0d2",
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
            <h2 className="h2" style={{ marginTop: 18 }}>
              The night <span className="kw accent-dark">pays off.</span>
            </h2>
          </Reveal>
          <Reveal className="prizes-total" delay={100}>
            <div className="prizes-total-num">
              <em>₹</em>17,000
            </div>
            <span>Total prize pool</span>
          </Reveal>
        </div>

        {/* Desktop: Unified Inward-Curved Solid Contact Podium */}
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
              {PODIUM.map((prize) => {
                const isActive = hovered === prize.rank;
                return (
                  <path
                    key={prize.rank}
                    d={prize.path}
                    className={`prize-panel-shape ${isActive ? "is-active" : ""}`}
                    fill={isActive ? prize.fillHover : prize.fill}
                    stroke="#0b0305"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    onMouseEnter={() => setHovered(prize.rank)}
                  />
                );
              })}
            </svg>

            {PODIUM.map((prize) => {
              const isActive = hovered === prize.rank;
              return (
                <article
                  key={prize.rank}
                  role="listitem"
                  className={`prize-slot prize-slot--${prize.slot} prize-tone--${prize.tone} ${
                    prize.winner ? "is-winner" : ""
                  } ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => setHovered(prize.rank)}
                  onFocus={() => setHovered(prize.rank)}
                >
                  <div className="prize-rank-row">
                    <span className="prize-rank">
                      Rank / {prize.rank} · {prize.place}
                    </span>
                  </div>
                  <p className="prize-amount">{prize.amount}</p>
                  <p className="prize-note">{prize.note}</p>
                </article>
              );
            })}
          </div>

          {/* Mobile: Stacked solid sharp-rectangular panels in contact */}
          <div className="prize-mobile-stack" aria-label="Hackathon podium prizes">
            {MOBILE_ORDER.map((prize) => (
              <article
                key={prize.rank}
                className={`prize-mobile-card prize-tone--${prize.tone} ${
                  prize.winner ? "is-winner" : ""
                }`}
              >
                <div className="prize-rank-row">
                  <span className="prize-rank">
                    Rank / {prize.rank} · {prize.place}
                  </span>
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
