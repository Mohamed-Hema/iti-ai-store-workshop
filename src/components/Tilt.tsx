"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Wraps a card and tilts it in 3D towards the pointer. Only on devices with a real mouse and when
// the user has not asked for reduced motion. Only `transform` is animated.
export default function Tilt({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    let raf = 0;
    function move(e: PointerEvent) {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.dataset.tilting = "true";
        el.style.setProperty("--ry", `${(px * max * 2).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-py * max * 2).toFixed(2)}deg`);
      });
    }
    function leave() {
      cancelAnimationFrame(raf);
      if (!el) return;
      el.dataset.tilting = "false";
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);

  return (
    <div ref={ref} className={`tilt h-full rounded-[1.25rem] ${className}`}>
      {children}
    </div>
  );
}
