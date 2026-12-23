import { TIMELINE } from "@/lib/data";
import { Starburst } from "./BrandShapes";
import { HelixTimelineMount } from "./HelixTimelineMount";
import type { HelixTimelineEvent } from "./HelixTimeline";
import { Reveal } from "./Reveal";
import { TimelineClock } from "./TimelineClock";

// Pre-cropped 1024x384 WebP textures for the WebGL helix panels (see public/images/helix)
const PHASE_IMAGES = [
  "/images/helix/poster-lfc.webp",
  "/images/helix/theme-time.webp",
  "/images/helix/theme-agents.webp",
  "/images/helix/theme-shadow.webp",
  "/images/helix/about-crowd.webp",
  "/images/helix/about-hall.webp",
];

const HELIX_EVENTS: HelixTimelineEvent[] = TIMELINE.map((item, idx) => ({
  id: item.phase,
  phase: item.phase,
  date: item.date,
  title: item.title,
  desc: item.desc,
  image: PHASE_IMAGES[idx % PHASE_IMAGES.length],
}));

export function Timeline() {
  return (
    <section
      className="band band-dark timeline-helix-section"
      id="timeline"
    >
      <div className="wrap">
        <div className="timeline-head">
          <Reveal className="timeline-head-left">
            <span className="label">
              <span className="label-dot" /> 04 — The Countdown
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              The road to{" "}
              <span className="kw accent-dark">zero hour.</span>{" "}
              <span className="star-mark">
                <Starburst size={30} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="timeline-head-right" delay={100}>
            <p className="body-copy">
              From first sign-up to the final spotlight at NIT Patna.
            </p>
          </Reveal>
        </div>

        {/* 5-Column Vertical-Hairline Live Clock Strip */}
        <TimelineClock />
      </div>

      {/* 3D Cylindrical Helix Ribbon Timeline (lazy-mounted near the viewport) */}
      <HelixTimelineMount events={HELIX_EVENTS} />
    </section>
  );
}
