"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Casca do palco da Arasuper: guarda só o estado do botão Pausar.
 *
 * Quem de fato anda e pausa o laço é o ink.css (`data-run`, posto aqui quando
 * 25% do palco aparece, e `data-paused`, do botão, mais hover e foco). As colunas chegam como `children` já renderizadas no
 * servidor, então este componente não carrega conteúdo nenhum.
 *
 * Pausar não gera evento de medição (seção 4.6).
 */
export function LoopHost({
  className,
  pauseLabel,
  resumeLabel,
  children,
}: {
  className?: string;
  pauseLabel: string;
  resumeLabel: string;
  children: ReactNode;
}) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // O laço roda enquanto 25% do palco está na tela e para fora dela. Nada de
  // hover nem ponteiro: vale igual no toque. Sem IntersectionObserver, roda.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.run = "true";
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        el.dataset.run = String(e.isIntersecting);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("loop-host", className)} data-paused={paused}>
      {children}
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        className="absolute right-3 bottom-3 z-10 h-11 min-w-11 cursor-pointer tab:right-4 tab:bottom-4 tab:h-9 rounded-full border border-line-dark bg-ink px-4 text-[13px] text-chalk [transition-property:scale,border-color] [transition-duration:.12s,.22s] hover:border-fog active:scale-[0.97]"
      >
        {paused ? resumeLabel : pauseLabel}
      </button>
    </div>
  );
}
