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
import { Starburst } from "./BrandShapes";
import { MagneticButton } from "./MagneticButton";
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

function SponsorCell({
  sponsor,
  title = false,
}: {
  sponsor: Sponsor;
  title?: boolean;
}) {
  const Icon = ICONS[sponsor.icon];
  return (
    <div className={`sponsor-cell ${title ? "is-title" : ""}`}>
      <div className="sponsor-logo">
        <Icon size={title ? 34 : 22} strokeWidth={1.5} aria-hidden="true" />
        <span className={`sponsor-name ${sponsor.style === "serif" ? "serif" : ""}`}>
          {sponsor.name}
        </span>
      </div>
      <small>{sponsor.tier}</small>
    </div>
  );
}

export function Sponsors() {
  return (
    <section
      className="band band-paper sponsors-band sheet-bottom"
      id="sponsors"
      data-surface="paper"
    >
      <div className="wrap">
        <div className="sponsors-head">
          <Reveal className="sponsors-head-left">
            <span className="label">
              <span className="label-dot" /> 08 — The Enablers
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              Powered by the{" "}
              <span className="kw accent-paper">best in the room.</span>{" "}
              <span className="star-mark">
                <Starburst size={28} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="sponsors-head-right" delay={100}>
            <p className="body-copy">
              Zero Hour runs on the generosity of companies and communities who
              believe the next great build is already out there.
            </p>
          </Reveal>
        </div>

        <div className="sponsor-tier-label">Title &amp; Powered By</div>
        <div className="sponsor-matrix tier-title">
          {SPONSORS.title.map((sponsor) => (
            <SponsorCell key={sponsor.name} sponsor={sponsor} title />
          ))}
        </div>

        <div className="sponsor-tier-label">Gold Partners</div>
        <div className="sponsor-matrix tier-gold">
          {SPONSORS.gold.map((sponsor) => (
            <SponsorCell key={sponsor.name} sponsor={sponsor} />
          ))}
        </div>

        <div className="sponsor-tier-label">Community &amp; Tooling</div>
        <div className="sponsor-matrix tier-community">
          {SPONSORS.community.map((sponsor) => (
            <SponsorCell key={sponsor.name} sponsor={sponsor} />
          ))}
        </div>

        <Reveal delay={90}>
          <div className="sponsor-cta">
            <div>
              <h3 className="h3">Want your name in lights?</h3>
              <p className="body-copy" style={{ marginTop: 8 }}>
                Reach hundreds of India&apos;s sharpest student builders for
                thirty-six hours straight. Title, gold and community packages
                available.
              </p>
            </div>
            <MagneticButton
              as="a"
              href="mailto:sponsorship@loveforcode.in?subject=Love%20For%20Code%202.0%20Sponsorship"
              variant="outline-dark"
              arrow={false}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                Become a Sponsor <ArrowRight size={16} />
              </span>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
