import Image from "next/image";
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
  { value: "₹2.5L", unit: "+", label: "Prize pool & credits" },
  { value: "500", unit: "+", label: "Builders in the room" },
];

export function About() {
  return (
    <section className="section-about" id="about">
      <div className="about-bg" aria-hidden="true">
        <Image
          src="/images/about-crowd.jpg"
          alt=""
          fill
          sizes="100vw"
          priority={false}
        />
      </div>
      <div className="about-shade" aria-hidden="true" />

      <div className="container-x">
        <div className="about-grid">
          <div>
            <Reveal>
              <span className="section-eyebrow">
                <span className="num">07</span> — The Story
              </span>
              <h2 className="about-title">
                WE COME ALIVE
                <span className="script-line script-gold">after midnight.</span>
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="about-copy">
                <p className="drop">
                  <strong>Love For Code 2.0 — Zero Hour</strong> is the second
                  edition of the flagship hackathon by the Web &amp; Coding Club,
                  NIT Patna. It is built for the ones who do their clearest
                  thinking when the rest of the world has logged off — thirty-six
                  hours of building, breaking and rebuilding until the first light
                  hits the final demo.
                </p>
                <p>
                  Love For Code began as a simple idea: that the best way to learn
                  to build is to build together, against the clock, with nothing
                  between you and the problem. That idea is now a room full of
                  designers, engineers, first-time hackers and night owls chasing
                  the same moment — the moment it finally works.
                </p>
                <p>
                  <strong>Web &amp; Coding Club, NIT Patna</strong> is the student
                  community for people who make things for the web. Through
                  workshops, open-source sprints and events like this one, the
                  club exists so that curiosity has somewhere to go at 2 a.m.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="about-pillars">
                {PILLARS.map((pillar) => (
                  <div className="pillar" key={pillar.index}>
                    <span>{pillar.index}</span>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="about-visual">
            <div className="about-frame corner-frame">
              <span className="cf cf-tl" aria-hidden="true" />
              <span className="cf cf-tr" aria-hidden="true" />
              <span className="cf cf-bl" aria-hidden="true" />
              <span className="cf cf-br" aria-hidden="true" />
              <div className="about-frame-inner">
                <Image
                  src="/images/about-hall.jpg"
                  alt="A packed auditorium watching a final pitch under warm stage lights"
                  fill
                  sizes="(max-width: 1020px) 90vw, 38vw"
                />
                <div className="about-frame-shade" aria-hidden="true" />
                <span className="about-frame-number" aria-hidden="true">
                  2.0
                </span>
                <div className="about-frame-caption">
                  <span>
                    The final stage
                    <br />
                    NIT Patna · Feb 2027
                  </span>
                  <em>Zero Hour</em>
                </div>
              </div>
            </div>
            <div className="about-quote">
              <span>Flagship event of</span>
              <strong>Web &amp; Coding Club · NIT Patna</strong>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="about-stats">
            {STATS.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <strong>
                  {stat.value}
                  <em>{stat.unit}</em>
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
