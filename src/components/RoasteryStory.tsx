"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { MOTION_OK, ScrollTrigger, gsap } from "@/lib/gsap";

const STEPS = [
  { n: "01", title: "High-altitude green Arabica", text: "Single-origin beans picked by hand and sorted before they ever reach Zamalek." },
  { n: "02", title: "Small-batch slow roast", text: "We roast every week in small drums, so your beans are never older than a few days." },
  { n: "03", title: "Dialled in every morning", text: "Grind, dose and time are tuned each dawn, then pulled fresh for your cup." },
  { n: "04", title: "Poured, baked and delivered", text: "Real milk, real butter, real chocolate. Hot or iced, right to your door in Cairo." },
];

// Pinned storytelling section: the photo scales and tilts while the active step advances with scroll.
// Without JS or with reduced motion all four steps are shown, nothing is pinned.
export default function RoasteryStory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null); // null = not scrubbing, show all equally

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      el.classList.add("is-scrub");
      el.style.setProperty("--scrub-h", "320svh");
      setActive(0);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => setActive(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))),
        },
      });
      tl.fromTo("[data-story-photo]", { scale: 0.78, rotationY: -14, rotationX: 6 }, { scale: 1, rotationY: 8, rotationX: 0, duration: 1 }, 0)
        .fromTo("[data-story-img]", { scale: 1.3 }, { scale: 1, duration: 1 }, 0)
        .fromTo("[data-story-badge]", { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.25 }, 0.1)
        .to("[data-story-progress]", { scaleY: 1, duration: 1 }, 0);
      return () => {
        el.classList.remove("is-scrub");
        el.style.removeProperty("--scrub-h");
        setActive(null);
        gsap.set(el.querySelectorAll("[data-story-photo],[data-story-img],[data-story-badge],[data-story-progress]"), { clearProps: "all" });
      };
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return (
    <section id="story" ref={root} aria-labelledby="story-heading" className="scrub-root relative bg-mist">
      <div className="scrub-stage">
        <div className="scrub-panel mx-auto grid max-w-7xl content-center items-center gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">The roastery story</p>
            <h2 id="story-heading" className="mt-2 text-balance text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Small shop. Big care for every cup.
            </h2>
            <div className="relative mt-6 sm:mt-8">
              <span aria-hidden="true" className="absolute bottom-2 left-[1.05rem] top-2 hidden w-px bg-line sm:block" />
              <span
                aria-hidden="true"
                data-story-progress
                className="absolute bottom-2 left-[1.05rem] top-2 hidden w-px origin-top scale-y-0 bg-accent sm:block"
              />
              <ol className="space-y-3 sm:space-y-5">
                {STEPS.map((s, i) => {
                  const on = active === null || active === i;
                  return (
                    <li
                      key={s.n}
                      aria-current={active === i ? "step" : undefined}
                      className={`flex gap-4 rounded-2xl border p-3 transition duration-300 sm:border-transparent sm:p-0 ${
                        on ? "border-accent/40 bg-white shadow-soft sm:bg-transparent sm:shadow-none" : "border-line opacity-60 sm:opacity-40"
                      }`}
                    >
                      <span
                        className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold transition duration-300 ${
                          active === i || active === null ? "bg-accent text-white" : "border border-line bg-white text-muted"
                        }`}
                      >
                        {s.n}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold">{s.title}</h3>
                        <p className={`mt-1 text-sm leading-relaxed text-muted ${active !== null && active !== i ? "max-sm:hidden" : ""}`}>{s.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none" style={{ perspective: "1200px" }}>
            <div data-story-photo className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[4/5]" style={{ transformStyle: "preserve-3d" }}>
              <Image
                data-story-img
                src="/images/story.webp"
                alt="A latte with leaf-shaped latte art next to a vase of flowers"
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
            </div>
            <div
              data-story-badge
              className="absolute -bottom-3 left-3 flex items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-soft backdrop-blur sm:-left-4"
            >
              <span className="font-display text-2xl font-semibold text-accent">93°C</span>
              <span className="text-sm leading-tight text-muted">brew temperature,
                <br />every single shot</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
