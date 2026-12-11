"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import BeanArt from "@/components/BeanArt";
import { ArrowIcon } from "@/components/Icons";
import { MOTION_OK, gsap } from "@/lib/gsap";

const FRAGMENTS = [
  { left: "12%", top: "30%", size: 28, rot: -30, speed: 1.6 },
  { left: "82%", top: "26%", size: 22, rot: 40, speed: 1.2 },
  { left: "22%", top: "70%", size: 20, rot: 15, speed: 2.1 },
  { left: "76%", top: "66%", size: 32, rot: -55, speed: 1.8 },
  { left: "90%", top: "48%", size: 16, rot: 70, speed: 2.4 },
  { left: "6%", top: "52%", size: 18, rot: -10, speed: 1.4 },
];

// Immersive hero: a pinned stage (CSS sticky) scrubbed by scroll.
//   panel A: headline + 3D bean that spins and grows, loose beans drift at different speeds (parallax)
//   panel B: the bean dissolves and the photo is unmasked with the real hero copy.
// Without JS or with reduced motion both panels are simply stacked and visible.
export default function HeroScene() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = (s: string) => el.querySelector<HTMLElement>(s);
    const all = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      el.style.setProperty("--scrub-h", mobile ? "210svh" : "270svh");
      el.classList.add("is-scrub");

      gsap.set("[data-hero-b]", { autoAlpha: 0 });
      gsap.set("[data-hero-photo]", { clipPath: "inset(100% 0% 0% 0% round 2rem)" });

      // entrance (time-based, plays once on load)
      gsap.from("[data-hero-in]", { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
      gsap.from("[data-bean-wrap]", { y: -140, autoAlpha: 0, rotation: -25, duration: 1.3, ease: "back.out(1.2)", delay: 0.15 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7 },
      });

      // panel A
      tl.to("[data-hero-in]", { yPercent: -40, autoAlpha: 0, duration: 0.3 }, 0)
        .to("[data-cue]", { autoAlpha: 0, duration: 0.08 }, 0)
        .fromTo(
          "[data-bean]",
          { rotationY: 0, rotationZ: -12, scale: 1 },
          { rotationY: mobile ? 180 : 340, rotationZ: 16, scale: mobile ? 1.5 : 1.75, duration: 0.45 },
          0,
        )
        .to("[data-bean]", { scale: 0.35, yPercent: -30, autoAlpha: 0, duration: 0.3 }, 0.45)
        .to("[data-bean-shadow]", { scaleX: 1.8, autoAlpha: 0, duration: 0.45 }, 0);

      if (mobile) {
        tl.to("[data-frag]", { autoAlpha: 0, duration: 0.3 }, 0.1);
      } else {
        all("[data-frag]").forEach((f) => {
          const speed = Number(f.dataset.speed);
          tl.to(f, { yPercent: -260 * speed, rotation: `+=${120 * speed}`, duration: 0.6 }, 0);
        });
      }

      // panel B
      tl.to("[data-hero-b]", { autoAlpha: 1, duration: 0.12 }, 0.42)
        .to("[data-hero-photo]", { clipPath: "inset(0% 0% 0% 0% round 2rem)", duration: 0.35 }, 0.45)
        .fromTo("[data-hero-photo] img", { scale: 1.3 }, { scale: 1, duration: 0.4 }, 0.45)
        .fromTo("[data-hero-b-copy] > *", { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.22, stagger: 0.07 }, 0.55);

      return () => {
        el.classList.remove("is-scrub");
        el.style.removeProperty("--scrub-h");
        ["[data-bean]", "[data-bean-shadow]", "[data-hero-in]", "[data-bean-wrap]", "[data-cue]", "[data-hero-b]", "[data-hero-photo]", "[data-hero-photo] img", "[data-hero-b-copy] > *", "[data-frag]"].forEach(
          (s) => gsap.set(el.querySelectorAll(s), { clearProps: "all" }),
        );
      };
    });

    void q;
    return () => mm.revert();
  }, []);

  return (
    <section id="top" ref={root} aria-label="Welcome" className="scrub-root relative overflow-x-clip bg-gradient-to-b from-mist via-white to-cream">
      <div className="scrub-stage">
        {/* Panel A: bean reveal */}
        <div className="scrub-panel relative flex min-h-[88svh] flex-col items-center justify-center px-5 pb-20 pt-24 text-center">
          <p
            data-hero-in
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Zamalek, Cairo
          </p>
          <h1
            data-hero-in
            className="mt-5 max-w-3xl text-balance text-[2.4rem] font-semibold leading-[1.04] sm:text-6xl lg:text-7xl"
          >
            Every great morning starts with a <span className="text-accent">bean.</span>
          </h1>

          <div className="relative mt-6 flex h-[30svh] w-full items-center justify-center sm:mt-8 sm:h-[34svh]" style={{ perspective: "900px" }}>
            {FRAGMENTS.map((f, i) => (
              <span
                key={i}
                data-frag
                data-speed={f.speed}
                aria-hidden="true"
                className={`absolute ${i > 3 ? "hidden sm:block" : ""}`}
                style={{ left: f.left, top: f.top, width: f.size, transform: `rotate(${f.rot}deg)` }}
              >
                <BeanArt className="h-auto w-full drop-shadow-md" />
              </span>
            ))}
            <div data-bean-wrap className="relative">
              <div data-bean style={{ transformStyle: "preserve-3d" }} className="will-change-transform">
                <BeanArt className="h-[26svh] w-auto drop-shadow-[0_24px_28px_rgba(42,20,10,0.35)] sm:h-[30svh]" />
              </div>
              <div
                data-bean-shadow
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 h-4 w-3/4 -translate-x-1/2 rounded-full bg-ink/25 blur-md"
              />
            </div>
          </div>

          <p data-hero-in className="mt-6 max-w-md text-lg text-muted">
            Small-batch espresso, ceremonial matcha and French-butter pastries, crafted daily in Cairo.
          </p>

          <div data-cue className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
            Scroll
            <span className="h-10 w-px animate-cue bg-accent" aria-hidden="true" />
          </div>
        </div>

        {/* Panel B: the real hero */}
        <div
          data-hero-b
          className="scrub-panel mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 pt-24 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:px-12"
        >
          <div data-hero-b-copy>
            <h2 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              Coffee worth <span className="whitespace-nowrap text-accent">a second cup.</span>
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
              Espresso, lattes, fresh pastries and our house beans. Order online and we will bring it to your door.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#menu" className="press btn btn-primary">
                Order now
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a href="#story" className="press btn btn-ghost">
                Our craft
              </a>
            </div>
          </div>
          <div data-hero-photo className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-lift lg:aspect-[4/3]">
            <Image
              src="/images/hero.webp"
              alt="A mug of coffee next to a golden croissant on a bright table"
              fill
              preload
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
