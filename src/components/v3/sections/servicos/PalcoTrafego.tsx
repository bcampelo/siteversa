"use client";

import { Hand, cssVars } from "@/components/v3/ink";
import { useEntrada } from "@/components/v3/useEntrada";
import { CASES, SERVICOS } from "@/lib/content-v3";
import { Palco } from "./Palco";

const { painel, tag, stageLabel } = SERVICOS.items.trafego;
const { metricas } = CASES.translima.dados;

const REAIS = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const INTEIRO = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const metrica = (id: string) => metricas.find((m) => m.id === id)!;

/** Linha do custo por seguidor: de R$ 5,47 (esquerda, alto) a R$ 1,13 (direita, baixo). */
const X0 = 24;
const X1 = 536;
const Y0 = 22;
const Y1 = 92;
const CAMINHO = `M${X0} ${Y0} C 200 ${Y0 + 6}, 340 ${Y1 - 6}, ${X1} ${Y1}`;

/**
 * Mini gerenciador de anúncios com os números reais da TransLima. Os valores
 * contam e a linha se desenha quando o painel entra na tela, uma vez só.
 */
export function PalcoTrafego() {
  const [ref, p] = useEntrada<HTMLDivElement>();
  const serie = metrica(painel.linha.serie);

  return (
    <Palco label={stageLabel}>
      <div
        ref={ref}
        className="final absolute inset-7 grid grid-rows-[auto_auto_1fr] gap-4 rounded-[14px] border border-line-dark bg-ink p-5"
        style={cssVars({ "--d": "0.3s" })}
      >
        <div className="flex items-baseline justify-between gap-3">
          <b className="font-display text-[17px] font-medium tracking-[-0.02em]">{painel.conta}</b>
          <span className="text-[12px] text-fog-dim">{painel.periodo}</span>
        </div>

        <div className="grid gap-px overflow-hidden rounded-[10px] bg-line-dark text-[13px]">
          <div className="grid grid-cols-[1fr_96px_112px] gap-3 bg-ink-3 px-3 py-1.5 text-[11px] text-fog-dim">
            <span>{painel.colunas.campanha}</span>
            <span className="text-right">{painel.colunas.resultado}</span>
            <span className="text-right">{painel.colunas.custo}</span>
          </div>
          {painel.linhas.map((l) => {
            const r = metrica(l.resultado);
            const c = metrica(l.custo);
            return (
              <div key={l.nome} className="grid grid-cols-[1fr_96px_112px] items-center gap-3 bg-ink-2 px-3 py-2.5">
                <span className="flex items-center gap-2 truncate">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
                  <span className="truncate text-chalk">{l.nome}</span>
                  <span className="text-[11px] text-fog-dim">{painel.status}</span>
                </span>
                <span className="text-right tabular-nums text-chalk">
                  {INTEIRO.format(Math.round(r.agora * p))}{" "}
                  <span className="text-[11px] text-fog-dim">{l.unidade}</span>
                </span>
                <span className="text-right tabular-nums text-chalk">{REAIS.format(c.agora * p)}</span>
              </div>
            );
          })}
        </div>

        <div className="relative min-h-0">
          <div className="flex items-baseline justify-between text-[12px] text-fog-dim">
            <span>{painel.linha.label}</span>
            <span className="tabular-nums">
              <span>{painel.linha.antesLabel} {REAIS.format(serie.antes)}</span>
              <span className="mx-2">·</span>
              <span className="text-chalk">{painel.linha.agoraLabel} {REAIS.format(serie.agora * p)}</span>
            </span>
          </div>
          <svg viewBox="0 0 560 110" preserveAspectRatio="none" aria-hidden="true" className="mt-1 h-[88px] w-full">
            <path d={CAMINHO} fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
            <circle cx={X0} cy={Y0} r="5" fill="var(--color-fog-dim)" />
            <circle cx={X1} cy={Y1} r="5" fill="var(--color-chalk)" opacity={p} />
          </svg>
        </div>
      </div>
      <Hand delay={1.1} rotate={-3} className="absolute top-[238px] left-[350px] z-[2] text-[24px]">
        {tag}
      </Hand>
    </Palco>
  );
}
