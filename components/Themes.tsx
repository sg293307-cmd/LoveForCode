import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { THEMES } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Themes() {
  return (
    <section className="section section-themes" id="themes">
      <div className="container-x">
        <div className="themes-head">
          <Reveal>
            <span className="section-eyebrow">
              <span className="num">02</span> — The Signals
            </span>
            <h2 className="section-title">
              FOUR THEMES.
              <span className="line gold-text">NO DISTRACTIONS.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lede">
              Loose directions, sharp intent. Use them as a starting point or a
              provocation — the best ideas usually live somewhere between two of
              them.
            </p>
          </Reveal>
        </div>

        <div className="themes-grid">
          {THEMES.map((theme, i) => (
            <Reveal key={theme.index} delay={(i % 2) * 120} className="theme-item">
              <article className="theme-card">
                <div className="theme-media">
                  <Image
                    src={theme.image}
                    alt={theme.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 55vw"
                    style={{ objectPosition: theme.position }}
                  />
                </div>
                <div className="theme-tint" aria-hidden="true" />
                <div className="theme-shade" aria-hidden="true" />
                <div className="theme-grain" aria-hidden="true" />
                <div className="theme-content">
                  <div className="theme-top">
                    <span className="theme-num">/ {theme.index}</span>
                    <span className="theme-tag">{theme.tag}</span>
                  </div>
                  <div className="theme-bottom">
                    <span className="theme-kicker">{theme.kicker}</span>
                    <h3 className="theme-title">{theme.title}</h3>
                    <p className="theme-desc">{theme.desc}</p>
                    <span className="theme-cta">
                      Explore the theme <ArrowUpRight aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
