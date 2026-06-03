"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    function observeAll() {
      document
        .querySelectorAll<HTMLElement>(".fade-up:not(.is-visible)")
        .forEach((el) => observer.observe(el));
    }

    // Run in three waves to catch elements at different render stages
    observeAll();
    const t1 = setTimeout(observeAll, 100);
    const t2 = setTimeout(observeAll, 400);

    // Catch any dynamically added elements
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      observer.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
