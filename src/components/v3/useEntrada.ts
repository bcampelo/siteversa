"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Progresso 0 -> 1 da entrada, uma vez só, quando 25% do bloco aparece.
 *
 * O HTML do servidor já traz os números finais (p = 1). No cliente, quem não
 * pediu menos movimento volta para 0 e anima ao entrar na tela; quem pediu
 * fica com tudo pronto.
 */
export function useEntrada<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setP(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / 1400);
          // Em t = 1 isto dá 1 exato: o último frame mostra o número do relatório, sem arredondar
          setP(1 - Math.pow(1 - t, 4));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return [ref, p] as const;
}
