"use client";

import { useEffect } from "react";

/**
 * Liga a entrada dos blocos de texto (`.rise`, ver ink.css): marca
 * `data-in` na primeira vez que o bloco chega perto da tela e desiste de
 * observar, então cada bloco entra uma vez só.
 *
 * Escolha de projeto: não uso `animation-timeline: view()`. Ela amarra a
 * animação à rolagem, então o bloco sumiria de novo ao rolar para cima e
 * não entraria "uma vez só". O observer faz o que se pediu, em qualquer
 * navegador. Sem JS, ou com `?still`, ou com movimento reduzido, o CSS
 * nunca esconde o bloco.
 */
export function RiseObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".rise");
    const still = window.location.search.includes("still");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8%" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
