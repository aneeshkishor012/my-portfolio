"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);
const all = <T extends HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);
const sections = ["about", "focus", "work", "experience", "projects", "skills", "blog", "contact"];

export default function Animations() {
  const pathname=usePathname();
  useGSAP(() => {
    const home = !!document.querySelector("#top");
    all<HTMLAnchorElement>("[data-nav]").forEach(a=>a.toggleAttribute("data-active", !home && a.dataset.nav==="blog" && pathname.startsWith("/blog")));
    sections.filter(id => home && document.getElementById(id)).forEach((id) => ScrollTrigger.create({
      trigger: `#${id}`,
      start: "top 42%",
      end: "bottom 42%",
      onToggle: (state) => state.isActive && all<HTMLAnchorElement>("[data-nav]").forEach((anchor) => {
        anchor.toggleAttribute("data-active", anchor.dataset.nav === id);
      }),
    }));

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Keep the profile image visible from the first paint. Only decorative movement is enhanced.
      if (home) {
      gsap.fromTo(".hero-copy-block > *", { y: 16, opacity: 0.65 }, {
        y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: "power2.out", delay: 0.08,
      });
      gsap.fromTo(".hero-visual", { y: 12, scale: 0.985 }, {
        y: 0, scale: 1, duration: 0.85, ease: "power3.out", delay: 0.12,
      });
      gsap.to(".hero-visual", {
        yPercent: -4,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      });

      }
      // Reveal elements as they enter, without hiding content when JavaScript is unavailable.
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (elements) => gsap.fromTo(elements,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.72, stagger: 0.09, ease: "power3.out", overwrite: true },
        ),
      });

      all<HTMLElement>("[data-count]").forEach((element) => {
        const raw = element.dataset.count ?? "";
        const match = raw.match(/^(\d+)(.*)$/);
        if (!match) return;
        const target = Number(match[1]);
        const suffix = match[2];
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.25,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
          onUpdate: () => { element.textContent = `${Math.round(state.value)}${suffix}`; },
        });
      });

      if(document.querySelector("[data-line]")) gsap.fromTo("[data-line]", { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: "[data-line-wrap]", start: "top 65%", end: "bottom 65%", scrub: true },
      });

      all<HTMLElement>(".skill-tags").forEach((group) => gsap.from(group.children, {
        opacity: 0, y: 9, scale: 0.97, duration: 0.35, stagger: 0.035, ease: "power2.out",
        scrollTrigger: { trigger: group, start: "top 92%", once: true },
      }));
    });

    return () => media.revert();
  }, {dependencies:[pathname],revertOnUpdate:true});

  return null;
}
