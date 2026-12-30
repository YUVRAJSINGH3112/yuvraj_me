"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

// The existing provider advances Lenis in Motion's update phase. Do not
// install a second animation loop or take over wheel/touch scrolling.
const syncScroll = () => ScrollTrigger.update();

export default function HomeScroll() {
  const reduced = usePrefersReducedMotion();
  useLenis(reduced ? undefined : syncScroll, [reduced]);

  useLayoutEffect(() => {
    const main = document.getElementById("main-content");
    if (!main || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const scrub = (trigger: string | Element, start: string, end: string) => ({
        trigger, start, end, scrub: true,
      });
      gsap.timeline({ scrollTrigger: scrub("[data-experience-heading]", "top bottom", "top 80%") })
        .from("[data-experience-heading]", { opacity: 0, duration: 1, ease: "none" })
        .from("[data-experience-underline]", { scaleX: 0, transformOrigin: "left", duration: 0.65, ease: "none" }, 0.35);

      // The same viewport position drives the tip of the line and each node.
      // Its length comes from the actual card, including wrapped mobile rows.
      gsap.fromTo("[data-experience-line]", { clipPath: "inset(0 0 100% 0)" }, {
        clipPath: "inset(0 0 0% 0)", ease: "none",
        scrollTrigger: scrub("[data-experience-line]", "top 76%", "bottom 76%"),
      });
      main.querySelectorAll("#experience article").forEach(card => {
        const node = card.querySelector("[data-experience-node]")!;
        const body = card.querySelector("[data-experience-body]")!;
        const company = card.querySelector("[data-experience-company]")!;
        gsap.timeline({ scrollTrigger: scrub(node, "center 76%", "center 65%") })
          .fromTo(node, { opacity: 0, filter: "brightness(1)" },
            { opacity: 1, filter: "brightness(1.7)", duration: 0.4, ease: "none" })
          .to(node, { filter: "brightness(1)", duration: 0.6, ease: "none" });
        // Only mask vertically. The existing right-aligned date can extend
        // past the card box at the narrow end of the desktop breakpoint.
        gsap.fromTo(body, { clipPath: "inset(0 -100% 100%)" }, {
          clipPath: "inset(0 -100% 0%)", ease: "none",
          scrollTrigger: scrub(body, "top 68%", "bottom 76%"),
        });
        gsap.from(company.querySelectorAll("[data-experience-detail]"), {
          opacity: 0, stagger: 0.14, duration: 0.58, ease: "none",
          scrollTrigger: scrub(company, "top 67%", "bottom 59%"),
        });
      });

      // Keep all later reveals on the existing elements. Opacity leaves grid
      // measurements, pointer transforms and the cards' hover styles intact.
      // The skill cards normally transition all properties. Keep their hover
      // transitions, without making CSS ease a second time after each scroll.
      const skills = "#skills > .grid > div";
      gsap.set(skills, { transitionProperty: "border-color, box-shadow, translate" });
      main.querySelectorAll(`[data-scroll-reveal], #skills > div:first-child, ${skills}`).forEach(element => {
        gsap.from(element, {
          opacity: 0.18, ease: "none",
          scrollTrigger: scrub(element, "top bottom", "top 80%"),
        });
      });
    }, main);

    const observer = new ResizeObserver(() => ScrollTrigger.refresh());
    observer.observe(main);
    return () => {
      observer.disconnect();
      context.revert();
    };
  }, [reduced]);
  return null;
}
