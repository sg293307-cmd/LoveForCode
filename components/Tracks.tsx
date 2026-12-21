import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Coins,
  HeartPulse,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { TRACKS } from "@/lib/data";
import { Reveal } from "./Reveal";

const ICONS = {
  ai: BrainCircuit,
  web: Code2,
  cyber: ShieldAlert,
  fintech: Coins,
  health: HeartPulse,
  open: Sparkles,
} as const;

export function Tracks() {
  return (
    <section className="section section-tracks" id="tracks">
      <div className="container-x">
        <div className="tracks-head">
          <Reveal>
            <span className="section-eyebrow">
              <span className="num">01</span> — The Arenas
            </span>
            <h2 className="section-title">
              SIX TRACKS.
              <span className="line gold-text">ONE NIGHT.</span>
            </h2>
          </Reveal>
          <Reveal className="tracks-lede" delay={120}>
            <p className="section-lede">
              Pick your battlefield. Every track is an open invitation to build
              something that outlives the night — with mentors, APIs and prize
              money waiting on the other side.
            </p>
          </Reveal>
        </div>

        <div className="tracks-grid">
          {TRACKS.map((track, i) => {
            const Icon = ICONS[track.icon];
            return (
              <Reveal key={track.index} delay={(i % 3) * 90}>
                <article className="track-card">
                  <span className="track-watermark" aria-hidden="true">
                    {track.index}
                  </span>
                  <div className="track-top">
                    <span className="track-index">TRACK / {track.index}</span>
                    <span className="track-icon" aria-hidden="true">
                      <Icon strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="track-name">{track.name}</h3>
                  <p className="track-desc">{track.desc}</p>
                  <div className="track-foot">
                    <span>Build here</span>
                    <ArrowUpRight aria-hidden="true" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
