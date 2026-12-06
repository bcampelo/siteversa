import Image from "next/image";
import { Hand, Pen, cssVars } from "@/components/v3/ink";
import { SERVICOS } from "@/lib/content-v3";
import { Palco, camada, palcoSizes, viewBox } from "./Palco";

const { passos, tela, codigo, deploy, tag, stageLabel } = SERVICOS.items.sites;

const COR = { k: "text-accent", s: "text-brand-soft", o: "text-fog" } as const;

const NUM =
  "mb-1.5 flex items-center gap-2 text-[12px] text-fog-dim before:grid before:size-[18px] before:place-items-center before:rounded-full before:border before:border-line-dark before:text-[11px] before:text-chalk before:content-[attr(data-n)]";

/**
 * O caminho de ponta a ponta em três passos que entram em sequência: a tela
 * (print real do site da Sampaio e Gonçalves), o código de uma rota de API e
 * a linha de deploy com o domínio. O atraso de cada passo vem de `--d`.
 */
export function PalcoSites() {
  return (
    <Palco label={stageLabel}>
      <div className="adin absolute top-7 left-7 w-[200px]" style={cssVars({ "--d": "0.4s" })}>
        <p className={NUM} data-n="1">{passos[0]}</p>
        <div className="overflow-hidden rounded-[10px] border border-line-dark bg-ink">
          <Image src={tela.src} alt={tela.alt} width={968} height={885} sizes={palcoSizes(200)} className="block h-auto w-full" />
        </div>
      </div>

      <div className="adin absolute top-7 left-[250px] w-[338px]" style={cssVars({ "--d": "1s" })}>
        <p className={NUM} data-n="2">{passos[1]}</p>
        <div className="rounded-[10px] border border-line-dark bg-ink p-3 font-mono text-[10.5px] leading-[1.6]">
          <div className="mb-2 text-[10px] text-fog-dim">{codigo.arquivo}</div>
          <pre className="m-0 overflow-hidden font-[inherit] whitespace-pre">
            {codigo.linhas.map((ln, i) => (
              <div key={i} className="min-h-[1.6em]">
                {ln.map(([t, txt], j) => (
                  <span key={j} className={COR[t as keyof typeof COR]}>{txt}</span>
                ))}
              </div>
            ))}
          </pre>
        </div>
      </div>

      <div className="adin absolute top-[296px] left-[250px] w-[338px]" style={cssVars({ "--d": "1.6s" })}>
        <p className={NUM} data-n="3">{passos[2]}</p>
        <div className="flex items-center gap-2.5 rounded-[10px] border border-line-dark bg-ink px-3 py-2.5 text-[13px]">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
          <b className="font-medium whitespace-nowrap text-chalk">{deploy.status}</b>
          <span className="text-fog">{deploy.dominio}</span>
        </div>
      </div>

      <svg className={`${camada} pointer-events-none z-[2]`} viewBox={viewBox} aria-hidden="true">
        <Pen d="M226 140 H 240 M240 140 L 234 135 M240 140 L 234 145" delay={0.9} />
      </svg>
      <Hand delay={1.9} rotate={-3} className="absolute top-[262px] left-[34px] z-[2] text-[24px] whitespace-nowrap">
        {tag}
      </Hand>
    </Palco>
  );
}
