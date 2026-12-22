"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lfcLenis?: Lenis;
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      ScrollTrigger.refresh();
      return;
    }

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const lenis = new Lenis({
      duration: isTouch ? 0.9 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
    });

    window.__lfcLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Sync browser theme-color with visible band tone
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    let lastColor = "";
    const updateThemeColor = () => {
      const el = document.elementFromPoint(window.innerWidth * 0.5, 40);
      const band = el?.closest("[data-surface]") as HTMLElement | null;
      const surface = band?.getAttribute("data-surface");
      const nextColor = surface === "paper" ? "#F6EEE4" : "#0B0305";
      if (nextColor !== lastColor && metaTheme) {
        lastColor = nextColor;
        metaTheme.setAttribute("content", nextColor);
      }
    };
    lenis.on("scroll", updateThemeColor);

    // Smooth-scroll in-page anchor links through Lenis
    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a[href^='#'], a[href^='/#']") as
        | HTMLAnchorElement
        | null;
      if (!target) return;
      const href = target.getAttribute("href") ?? "";
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;
      const hash = href.slice(hashIndex);
      if (hash.length <= 1) return;
      const pathPart = href.slice(0, hashIndex);
      if (pathPart && pathPart !== "/" && pathPart !== window.location.pathname) return;
      if (window.location.pathname !== "/" && pathPart === "/") return;

      const dest = document.querySelector(hash);
      if (!dest) return;
      event.preventDefault();
      // Sticky-stage bands pad for the fixed nav themselves and cancel the
      // root `scroll-padding-top` via `scroll-margin-top`, so land flush.
      const offset = dest.hasAttribute("data-sticky-top") ? 0 : -72;
      lenis.scrollTo(dest as HTMLElement, { offset, duration: 1.05 });
    };
    document.addEventListener("click", onAnchorClick);

    const onRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", onRefresh);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("load", onRefresh);
      lenis.off("scroll", updateThemeColor);
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      delete window.__lfcLenis;
    };
  }, []);

  return null;
}
