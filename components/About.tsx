import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Starburst } from "./BrandShapes";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    index: "01",
    title: "36 Hours",
    desc: "One unbroken sprint from dusk till the final demo — fueled by chai, code and stubborn belief.",
  },
  {
    index: "02",
    title: "Mentors",
    desc: "Engineers and founders on the floor through the night to pressure-test your ideas.",
  },
  {
    index: "03",
    title: "The Stage",
    desc: "Ship a working build, pitch it under the lights and let the room decide.",
  },
];

const STATS = [
  { value: "36", unit: "H", label: "Hours non-stop" },
  { value: "06", unit: "", label: "Tracks to conquer" },
  { value: "2.5L", unit: "+", prefix: "₹", label: "Prize pool & credits" },
  { value: "500", unit: "+", label: "Builders in the room" },
];

const MARQUEE_IMAGES: Array<{
  src: string;
  alt: string;
  shape: "is-portrait" | "is-square" | "is-wide";
}> = [
  { src: "/images/about-hall.jpg", alt: "Final pitch stage at NIT Patna", shape: "is-wide" },
  { src: "/images/theme-agents.jpg", alt: "Autonomous AI showcase", shape: "is-portrait" },
  { src: "/images/about-crowd.jpg", alt: "Builders collaborating overnight", shape: "is-square" },
  { src: "/images/theme-time.jpg", alt: "Countdown hourglass mood", shape: "is-portrait" },
  { src: "/images/theme-shadow.jpg", alt: "Late-night code sprint", shape: "is-wide" },
  { src: "/images/theme-human.jpg", alt: "Human-centered VR build", shape: "is-square" },
];

export function About() {
  return (
    <section
      className="band band-paper sheet-top sheet-overlap"
      id="about"
      data-surface="paper"
    >
      <div className="wrap">
        <Reveal className="about-head">
          <span className="label">
            <span className="label-dot" /> 07 — The Story
          </span>
          <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
            We come alive{" "}
            <span className="kw accent-paper">after midnight.</span>{" "}
            <span className="star-mark">
              <Starburst size={32} />
            </span>
          </h2>
        </Reveal>

        <div className="about-split">
          <Reveal className="about-copy-col" delay={80}>
            <p className="lead">
              Love For Code 2.0 — Zero Hour is the flagship hackathon by the Web
              &amp; Coding Club, NIT Patna.
            </p>
            <p className="body-copy">
              Built for the ones who do their clearest thinking when the rest of
              the world has logged off — thirty-six hours of building, breaking
              and rebuilding until the first light hits the final demo.
            </p>
            <p className="body-copy">
              What began as a simple idea — learn to build by building together
              against the clock — is now a room full of designers, engineers,
              first-time hackers and night owls chasing the moment it finally
              works.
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
          {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, i) => (
            <div className={`marquee-tile ${img.shape}`} key={`${img.src}-${i}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 75vw, 32vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
