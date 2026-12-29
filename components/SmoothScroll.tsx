"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis should not hijack scrolling over form controls
 * or elements opted out via the `data-lenis-prevent` attribute.
 */
const prevent = (node: HTMLElement): boolean => {
  if (
    node.matches("input, textarea, select, [contenteditable='true']")
  ) {
    return true;
  }
  return node.closest("[data-lenis-prevent]") !== null;
};

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      lerp: 0.1,
      smoothWheel: true,
      anchors: { offset: 0 },
      prevent,
      autoRaf: true,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
