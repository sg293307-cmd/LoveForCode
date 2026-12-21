import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const EXPLORE = [
  { label: "Tracks", href: "/#tracks" },
  { label: "Themes", href: "/#themes" },
  { label: "Prizes", href: "/#prizes" },
  { label: "Timeline", href: "/#timeline" },
];

const PARTICIPATE = [
  { label: "ID Card Generator", href: "/#id-card" },
  { label: "Team Status", href: "/#status" },
  { label: "Register", href: "/register" },
  { label: "Sponsors", href: "/#sponsors" },
];

export function Footer({ compact = false }: { compact?: boolean }) {
  return (
    <footer className="footer">
      {compact ? null : (
        <div className="footer-cta">
          <div className="container-x footer-cta-inner">
            <Reveal>
              <span className="section-eyebrow">
                <span className="num">09</span> — The Final Call
              </span>
              <h2>
                BE THERE AT <span className="script-gold">Zero Hour.</span>
              </h2>
              <p>
                Seats are limited and the clock is already moving. Grab your
                team, pick your track and register before the doors close on 20
                January 2027.
              </p>
              <Link href="/register" className="btn btn-gold">
                Register Now <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>
        </div>
      )}

      <div className="footer-main">
        <div className="container-x">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link href="/" className="nav-brand" aria-label="Love For Code 2.0 home">
                <span className="nav-brand-mark" aria-hidden="true">
                  <span>LF</span>
                </span>
                <span className="nav-brand-text">
                  <strong>LOVE FOR CODE</strong>
                  <em>Zero Hour · 2.0</em>
                </span>
              </Link>
              <p>
                The second edition of the flagship hackathon by Web &amp; Coding
                Club, NIT Patna. Thirty-six hours of building after dark.
              </p>
            </div>

            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                {EXPLORE.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Participate</h4>
              <ul>
                {PARTICIPATE.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li>Web &amp; Coding Club</li>
                <li>NIT Patna, Bihar 800005</li>
                <li>
                  <a href="mailto:hello@loveforcode.in">hello@loveforcode.in</a>
                </li>
                <li>12—14 February 2027</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2027 Web &amp; Coding Club · NIT Patna</span>
            <span>Love For Code 2.0 · Zero Hour · Second Edition</span>
          </div>
        </div>
        <div className="footer-watermark" aria-hidden="true">
          LOVE FOR CODE
        </div>
      </div>
    </footer>
  );
}
