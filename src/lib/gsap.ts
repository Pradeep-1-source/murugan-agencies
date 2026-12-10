"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let isRegistered = false;

/**
 * Registers GSAP core plugins once in the browser.
 * Complex scroll animations will be added in a subsequent step.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  isRegistered = true;
}

export { gsap, ScrollTrigger, useGSAP };
