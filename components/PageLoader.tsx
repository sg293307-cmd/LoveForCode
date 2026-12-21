"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Starburst } from "./BrandShapes";

const TOP_WORDS = ["LOVE", "FOR", "CODE"];
const SESSION_KEY = "lfc-zh-loader-seen";

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (reduced || seen) {
      document.documentElement.dataset.loader = "done";
      window.dispatchEvent(new Event("lfc:loader-done"));
      setVisible(false);
      return;
    }

    document.documentElement.dataset.loader = "running";
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            /* ignore */
          }
          document.body.style.overflow = "";
          document.documentElement.dataset.loader = "done";
          window.dispatchEvent(new Event("lfc:loader-done"));
          setVisible(false);
        },
      });

      tl.to(".lfc-loader-kicker", {
        opacity: 1,
        y: 0,
        duration: 0.48,
        ease: "power3.out",
      })
        .to(
          ".lfc-loader-char",
          {
            y: "0%",
            duration: 0.62,
            stagger: 0.04,
            ease: "back.out(1.75)",
          },
          "-=0.26"
        )
        .to(
          ".lfc-loader-star",
          {
            scale: 1,
            rotate: 0,
            duration: 0.68,
            ease: "back.out(2.1)",
          },
          "-=0.45"
        )
        .to(
          {},
          { duration: 0.28 }
        )
        .to(rootRef.current, {
          yPercent: 105,
          duration: 0.68,
          ease: "power4.inOut",
        })
        .to(
          innerRef.current,
          {
            yPercent: -85,
            duration: 0.68,
            ease: "power4.inOut",
          },
          "<"
        );
    }, rootRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="lfc-loader" aria-hidden="true">
      <div ref={innerRef} className="lfc-loader-inner">
        <span className="lfc-loader-kicker">NIT Patna · 12–14 Feb 2027</span>
        <div className="lfc-loader-word">
          {TOP_WORDS.map((word) => (
            <span key={word} className="lfc-loader-row">
              {word.split("").map((ch, idx) => (
                <span key={`${word}-${idx}`} className="lfc-loader-char">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </div>
        <div className="lfc-loader-sub">
          <span className="lfc-loader-char">Zero Hour</span>
          <span className="lfc-loader-star">
            <Starburst size={34} />
          </span>
        </div>
      </div>
    </div>
  );
}
