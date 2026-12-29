"use client";

import { useEffect } from "react";

function reveal(element: HTMLElement) {
  element.classList.add("is-visible");
}

/**
 * Observes every element carrying the `data-reveal` attribute and
 * adds the `is-visible` class when it enters the viewport.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const observed = new Set<HTMLElement>();
    let observer: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer?.unobserve(entry.target);
          }
        }
      }, { threshold: 0.15 });
    }

    const scan = () => {
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>("[data-reveal]")
      );
      for (const element of elements) {
        if (!observed.has(element)) {
          observed.add(element);
          if (observer) {
            observer.observe(element);
          } else {
            reveal(element);
          }
        }
      }
    };

    scan();

    // Pick up `data-reveal` elements rendered later (client-side).
    let mutationObserver: MutationObserver | undefined;
    if (typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(scan);
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  return null;
}
