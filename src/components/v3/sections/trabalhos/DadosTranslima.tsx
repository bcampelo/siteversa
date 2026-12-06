"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Hand } from "@/components/v3/ink";
import { CASES } from "@/lib/content-v3";
import { cn } from "@/lib/utils";

const { dados, reels } = CASES.translima;

const REAIS = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const INTEIRO = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });

type Metrica = (typeof dados.metricas)[number];
const fmt = (m: Metrica, v: number) => (m.tipo === "brl" ? REAIS.format(v) : INTEIRO.format(Math.round(v)));

/**
 * Progresso 0 -> 1 da entrada, uma vez só, quando 25% do bloco aparece.
 *
 * O HTML do servidor já traz os números finais (p = 1). No cliente, quem não
 * pediu menos movimento volta para 0 e anima ao entrar na tela; quem pediu
 * fica com tudo pronto.
 */
function useEntrada<T extends HTMLElement>() {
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

/** Barra horizontal em SVG; `pct` é a fração da largura (0 a 1). */
function Barra({ pct, agora, h = 10 }: { pct: number; agora?: boolean; h?: number }) {
  return (
    <svg width="100%" height={h} aria-hidden="true" className="block overflow-visible">
      <rect width="100%" height={h} rx={h / 2} className="fill-ink-5" />
      <rect
        width={`${Math.max(pct * 100, 0)}%`}
        height={h}
        rx={h / 2}
        className={agora ? "fill-accent" : "fill-fog-dim opacity-60"}
      />
    </svg>
  );
}

function Linha({ m, p, grande }: { m: Metrica; p: number; grande?: boolean }) {
  const max = Math.max(m.antes, m.agora);
  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className={cn("text-fog", grande ? "text-[15px]" : "text-[13px]")}>{m.label}</span>
        <span className="rounded-full border border-line-dark px-2 py-0.5 text-[12px] whitespace-nowrap text-accent">
          {m.delta}
        </span>
      </div>
      {(["antes", "agora"] as const).map((k) => {
        const agora = k === "agora";
        return (
          <div key={k} className="grid grid-cols-[44px_1fr_auto] items-center gap-3">
            <span className="text-[12px] text-fog-dim">{agora ? dados.agoraLabel : dados.antesLabel}</span>
            <Barra pct={(m[k] / max) * p} agora={agora} h={grande ? 14 : 10} />
            <span
              className={cn(
                "min-w-[72px] text-right tabular-nums",
                agora ? "text-chalk" : "text-fog-dim",
                grande ? "font-display text-[24px] leading-none font-medium" : "text-[14px]",
              )}
            >
              {fmt(m, agora ? m.agora * p : m.antes)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Gráfico de barras antes e agora, com o custo por seguidor em destaque. */
export function PainelDados({ className }: { className?: string }) {
  const [ref, p] = useEntrada<HTMLDivElement>();
  const destaque = dados.metricas.find((m) => "destaque" in m)!;
  const resto = dados.metricas.filter((m) => m !== destaque);

  return (
    <div ref={ref} className={cn("grid gap-5", className)}>
      <Linha m={destaque} p={p} grande />
      <div className="grid gap-4 border-t border-line-dark pt-4">
        {resto.map((m) => (
          <Linha key={m.id} m={m} p={p} />
        ))}
      </div>
      <p className="text-[12px] leading-[1.5] text-fog-dim">{dados.fonte}</p>
    </div>
  );
}

/** Dois cards 9:16 com a capa do Reel e as visualizações. Sem player, sem link. */
export function ReelsTranslima({ className, largura }: { className?: string; largura: string }) {
  const [ref, p] = useEntrada<HTMLDivElement>();

  return (
    <div ref={ref} className={cn("grid justify-items-center gap-3", className)}>
      <div className="flex items-start gap-4">
        {reels.itens.map((r) => (
          <div key={r.src} className="relative" style={{ width: largura }}>
            <div className="relative aspect-[9/16] overflow-hidden rounded-[14px] border border-line-dark bg-ink-3">
              <Image
                src={r.src}
                alt={r.alt}
                fill
                sizes="170px"
                loading="lazy"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/85 to-transparent"
              />
              <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 text-[14px] font-medium text-chalk tabular-nums">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span aria-hidden="true">{`${INTEIRO.format(Math.round(r.views * p))} ${reels.sufixo}`}</span>
                <span className="sr-only">{`${r.views} ${reels.sufixo} visualizações`}</span>
              </span>
            </div>
            {"nota" in r && (
              <Hand
                delay={1.2}
                rotate={-4}
                className="absolute -top-9 left-1/2 z-[3] w-max -translate-x-1/2 text-[20px] max-tab:-translate-x-[64%] max-tab:text-[18px]"
              >
                {r.nota}
              </Hand>
            )}
          </div>
        ))}
      </div>
      <p className="text-center text-[13px] text-fog">{reels.legenda}</p>
    </div>
  );
}
