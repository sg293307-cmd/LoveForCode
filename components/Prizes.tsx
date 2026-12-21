import { Starburst } from "./BrandShapes";
import { Reveal } from "./Reveal";

const PODIUM = [
  {
    rank: "02",
    place: "First Runner-Up",
    amount: "₹50,000",
    note: "A breath behind the champion.",
    winner: false,
    perks: [
      "Cash prize of ₹50,000",
      "Cloud & API credits",
      "Mentor office hours",
      "Premium sponsor swag",
    ],
  },
  {
    rank: "01",
    place: "Champion",
    amount: "₹1,00,000",
    note: "The last team standing.",
    winner: true,
    perks: [
      "Cash prize of ₹1,00,000",
      "Six-month mentorship & incubation",
      "Cloud credits worth $10,000",
      "The Zero Hour trophy",
    ],
  },
  {
    rank: "03",
    place: "Second Runner-Up",
    amount: "₹25,000",
    note: "On the podium, under the lights.",
    winner: false,
    perks: [
      "Cash prize of ₹25,000",
      "Cloud credits & tooling",
      "Mentor session",
      "Swag kit",
    ],
  },
];

export function Prizes() {
  return (
    <section
      className="band band-paper sheet-top"
      id="prizes"
      data-surface="paper"
    >
      <div className="wrap">
        <div className="prizes-head">
          <Reveal className="prizes-head-left">
            <span className="label">
              <span className="label-dot" /> 03 — The Spoils
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              The night <span className="kw accent-paper">pays off.</span>{" "}
              <span className="star-mark">
                <Starburst size={30} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="prizes-total" delay={100}>
            <div className="prizes-total-num">
              <em>₹</em>2,50,000<em>+</em>
            </div>
            <span>Total prize pool · cash, credits &amp; more</span>
          </Reveal>
        </div>

        <div className="prize-stage">
          {PODIUM.map((prize, i) => (
            <Reveal key={prize.rank} delay={i * 90}>
              <article className={`prize-card ${prize.winner ? "is-winner" : ""}`}>
                <div className="prize-rank-row">
                  <span className="prize-rank">
                    Rank / {prize.rank} · {prize.place}
                  </span>
                  {prize.winner ? (
                    <span style={{ color: "var(--goldlight)" }}>
                      <Starburst size={22} />
                    </span>
                  ) : null}
                </div>
                <p className="prize-amount">{prize.amount}</p>
                <p className="prize-note">{prize.note}</p>
                <ul className="prize-perks">
                  {prize.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="prize-extras">
          <Reveal className="prize-strip">
            <span className="label">Best in each track</span>
            <h3 className="h3">Six track winners. ₹10,000 each.</h3>
            <p className="body-copy">
              Six arenas, six winners — one for every track on the roster.
            </p>
            <div className="prize-chips">
              <span className="prize-chip">AI / ML</span>
              <span className="prize-chip">Web &amp; App</span>
              <span className="prize-chip">Cybersecurity</span>
              <span className="prize-chip">Fintech</span>
              <span className="prize-chip">HealthTech</span>
              <span className="prize-chip">Open Innovation</span>
            </div>
          </Reveal>

          <Reveal className="prize-strip" delay={90}>
            <span className="label">Special awards</span>
            <h3 className="h3">Stand out, even in the dark.</h3>
            <p className="body-copy">
              Best UI/UX · Best Freshman Team · Best Use of AI · People&apos;s
              Choice.
            </p>
            <div className="prize-chips">
              <span className="prize-chip">₹15,000 pool</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
