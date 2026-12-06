import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);

export const GSAP_EASE = {
  button: "power2.out",
  ui: "power3.out",
  cinematic: "power4.inOut",
  ambient: "sine.inOut",
} as const;

export function refreshScrollTriggers() {
  if (typeof window !== "undefined") {
    ScrollTrigger.refresh();
  }
}

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
