import {
  ArrowRight,
  CircleDot,
  Gem,
  Grid2x2,
  Hammer,
  Hexagon,
  Layers,
  Orbit,
  Radio,
  Sun,
} from "lucide-react";
import { SPONSORS, type Sponsor } from "@/lib/data";
import { Reveal } from "./Reveal";

const ICONS = {
  diamond: Gem,
  hex: Hexagon,
  sun: Sun,
  orbit: Orbit,
  signal: Radio,
  anvil: Hammer,
  pixel: Grid2x2,
  circle: CircleDot,
  stack: Layers,
} as const;

function SponsorTile({
  sponsor,
  title = false,
}: {
  sponsor: Sponsor;
  title?: boolean;
}) {
  const Icon = ICONS[sponsor.icon];
  const nameClass =
    sponsor.style === "serif"
      ? "sponsor-logo-name serif"
      : sponsor.style === "display"
        ? "sponsor-logo-name display"
        : "sponsor-logo-name";

  return (
    <div className={`sponsor-tile ${title ? "is-title" : ""}`}>
      <div className="sponsor-logo">
        <Icon size={title ? 36 : 24} strokeWidth={1.4} aria-hidden="true" />
        <span className={nameClass}>{sponsor.name}</span>
      </div>
      <small>{sponsor.tier}</small>
    </div>
  );
}

export function Sponsors() {
  return (
    <section className="section section-sponsors" id="sponsors">
      <div className="container-x">
        <div className="sponsors-head">
          <Reveal>
            <span className="section-eyebrow">
              <span className="num">08</span> — The Enablers
            </span>
            <h2 className="section-title">
              POWERED BY THE
              <span className="line gold-text">BEST IN THE ROOM.</span>
            </h2>
            <p className="section-lede">
              Zero Hour runs on the generosity of companies and communities who
              believe the next great build is already out there. Here are the
              ones keeping the lights on.
            </p>
          </Reveal>
        </div>

        <div className="sponsor-tier">
          <Reveal>
            <div className="sponsor-tier-label">Title &amp; Powered By</div>
          </Reveal>
          <div className="sponsor-grid tier-title">
            {SPONSORS.title.map((sponsor, i) => (
              <Reveal key={sponsor.name} delay={i * 90}>
                <SponsorTile sponsor={sponsor} title />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="sponsor-tier">
          <Reveal>
            <div className="sponsor-tier-label">Gold Partners</div>
          </Reveal>
          <div className="sponsor-grid tier-gold">
            {SPONSORS.gold.map((sponsor, i) => (
              <Reveal key={sponsor.name} delay={i * 80}>
                <SponsorTile sponsor={sponsor} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="sponsor-tier">
          <Reveal>
            <div className="sponsor-tier-label">Community &amp; Tooling</div>
          </Reveal>
          <div className="sponsor-grid tier-community">
            {SPONSORS.community.map((sponsor, i) => (
              <Reveal key={sponsor.name} delay={i * 60}>
                <SponsorTile sponsor={sponsor} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={100}>
          <div className="sponsor-cta">
            <div>
              <h3>Want your name in lights?</h3>
              <p>
                Reach hundreds of India&apos;s sharpest student builders for
                thirty-six hours straight. We have title, gold and community
                packages — and we are happy to tailor one.
              </p>
            </div>
            <a
              href="mailto:sponsorship@loveforcode.in?subject=Love%20For%20Code%202.0%20Sponsorship"
              className="btn btn-outline"
            >
              Become a Sponsor <ArrowRight size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
