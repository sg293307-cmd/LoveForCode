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

function Trophy() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M20 8h24v14c0 9-5.2 15.4-12 16.8C25.2 37.4 20 31 20 22V8Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 12H11c0 8 3.5 12 9.5 13M44 12h9c0 8-3.5 12-9.5 13M32 39v9M22 54h20M25 54c0-4 3-6 7-6s7 2 7 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m32 16 1.7 3.6 3.9.5-2.9 2.7.8 3.9-3.5-2-3.5 2 .8-3.9-2.9-2.7 3.9-.5L32 16Z" fill="currentColor" />
    </svg>
  );
}

export function Prizes() {
  return (
    <section className="section section-prizes" id="prizes">
      <div className="container-x">
        <div className="prizes-head">
          <Reveal>
            <span className="section-eyebrow">
              <span className="num">03</span> — The Spoils
            </span>
            <h2 className="section-title">
              THE NIGHT
              <span className="line gold-text">PAYS OFF.</span>
            </h2>
          </Reveal>
          <Reveal delay={120} className="prizes-total">
            <strong>₹2,50,000+</strong>
            <span>Total prize pool · cash, credits &amp; more</span>
          </Reveal>
        </div>

        <div className="prize-stage">
          {PODIUM.map((prize, i) => (
            <Reveal key={prize.rank} delay={i * 110} className={`prize-reveal ${prize.winner ? "is-winner-reveal" : ""}`}>
              <article className={`prize-card ${prize.winner ? "is-winner" : ""}`}>
                {prize.winner && (
                  <div className="prize-trophy">
                    <Trophy />
                  </div>
                )}
                <span className="prize-rank">RANK / {prize.rank}</span>
                <p className="prize-place">{prize.place}</p>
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
          <Reveal>
            <div className="prize-strip">
              <div>
                <span className="prize-strip-label">Best in each track</span>
                <h3>Six track winners. ₹10,000 each.</h3>
                <p>
                  Six arenas, six winners — one for every track on the roster.
                </p>
              </div>
              <div className="prize-chips">
                <span className="prize-chip">AI / ML</span>
                <span className="prize-chip">Web &amp; App</span>
                <span className="prize-chip">Cybersecurity</span>
                <span className="prize-chip">Fintech</span>
                <span className="prize-chip">HealthTech</span>
                <span className="prize-chip">Open Innovation</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <div className="prize-strip">
              <div>
                <span className="prize-strip-label">Special awards</span>
                <h3>Stand out, even in the dark.</h3>
                <p>
                  Best UI/UX · Best Freshman Team · Best Use of AI ·
                  People&apos;s Choice — across a ₹15,000 pool.
                </p>
              </div>
              <div className="prize-chips">
                <span className="prize-chip">₹15,000 pool</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
