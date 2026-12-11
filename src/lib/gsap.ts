"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once; every scroll scene imports from here.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

// All scroll scenes only run when the visitor has NOT asked for reduced motion.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
