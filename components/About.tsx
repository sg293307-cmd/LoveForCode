import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import aboutHall from "../public/images/about-hall.jpg";
import aboutCrowd from "../public/images/about-crowd.jpg";
import themeAgents from "../public/images/theme-agents.jpg";
import themeTime from "../public/images/theme-time.jpg";
import themeShadow from "../public/images/theme-shadow.jpg";
import themeHuman from "../public/images/theme-human.jpg";
import { Starburst } from "./BrandShapes";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    index: "01",
    title: "36 Hours",
    desc: "One unbroken sprint from dusk to final demo.",
  },
  {
    index: "02",
    title: "Mentors",
    desc: "Engineers and founders on the floor all night.",
  },
  {
    index: "03",
    title: "The Stage",
    desc: "Ship a working build and pitch it under the lights.",
  },
];

const STATS = [
  { value: "36", unit: "H", label: "Hours non-stop" },
  { value: "06", unit: "", label: "Tracks to conquer" },
  { value: "17K", unit: "", prefix: "₹", label: "Prize pool" },
  { value: "500", unit: "+", label: "Builders in the room" },
];

const MARQUEE_IMAGES: Array<{
  src: StaticImageData;
  alt: string;
  shape: "is-portrait" | "is-square" | "is-wide";
}> = [
  { src: aboutHall, alt: "Final pitch stage at NIT Patna", shape: "is-wide" },
  { src: themeAgents, alt: "Autonomous AI showcase", shape: "is-portrait" },
  { src: aboutCrowd, alt: "Builders collaborating overnight", shape: "is-square" },
  { src: themeTime, alt: "Countdown hourglass mood", shape: "is-portrait" },
  { src: themeShadow, alt: "Late-night code sprint", shape: "is-wide" },
  { src: themeHuman, alt: "Human-centered VR build", shape: "is-square" },
];

export function About() {
  return (
    <section
      className="band band-dark"
      id="about"
    >
      <div className="wrap">
        <Reveal className="about-head">
          <span className="label">
            <span className="label-dot" /> 07 — The Story
          </span>
          <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
            We come alive{" "}
            <span className="kw accent-dark">after midnight.</span>{" "}
            <span className="star-mark">
              <Starburst size={32} />
            </span>
          </h2>
        </Reveal>

        <div className="about-split">
          <Reveal className="about-copy-col" delay={80}>
            <p className="lead">
              Zero Hour is the flagship hackathon by Web &amp; Coding Club, NIT
              Patna.
            </p>
            <p className="body-copy">
              Thirty-six hours of building, breaking and rebuilding until the
              final demo.
            </p>
            <Link href="/register" className="lnk" style={{ alignSelf: "flex-start", marginTop: 6 }}>
              Join the second edition <ArrowUpRight size={16} />
            </Link>

            <div className="about-pillars">
              {PILLARS.map((pillar) => (
                <div className="pillar" key={pillar.index}>
                  <small>{pillar.index}</small>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="about-stats-col" delay={140}>
            <div className="stat-matrix">
              {STATS.map((stat) => (
                <div className="stat-cell" key={stat.label}>
                  <div className="stat-num">
                    {stat.prefix ? <em>{stat.prefix}</em> : null}
                    {stat.value}
                    {stat.unit ? <em>{stat.unit}</em> : null}
                  </div>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed horizontal photo strip marquee (pauses on hover) */}
      <div className="about-marquee-wrap" aria-label="Event atmosphere gallery">
        <div className="about-marquee-track">
          {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, i) => {
            const isDuplicate = i >= MARQUEE_IMAGES.length;
            return (
              <div
                className={`marquee-tile ${img.shape}`}
                key={`${img.src.src}-${i}`}
                aria-hidden={isDuplicate || undefined}
              >
                <Image
                  src={img.src}
                  alt={isDuplicate ? "" : img.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 768px) 75vw, 32vw"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
