import { Starburst } from "./BrandShapes";
import { Reveal } from "./Reveal";

const PODIUM = [
  {
    rank: "02",
    place: "First Runner-Up",
    amount: "₹5,000",
    note: "A breath behind the champion.",
    winner: false,
  },
  {
    rank: "01",
    place: "Champion",
    amount: "₹7,000",
    note: "The last team standing.",
    winner: true,
  },
  {
    rank: "03",
    place: "Second Runner-Up",
    amount: "₹3,000",
    note: "On the podium, under the lights.",
    winner: false,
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
              <em>₹</em>17,000
            </div>
            <span>Total prize pool</span>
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
              </article>
            </Reveal>
          ))}
        </div>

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
