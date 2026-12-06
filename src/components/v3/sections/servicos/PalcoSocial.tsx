import Image from "next/image";
import { VersaMark } from "@/components/brand/VersaMark";
import { Hand, Pen, cssVars } from "@/components/v3/ink";
import { SERVICOS } from "@/lib/content-v3";
import { cn } from "@/lib/utils";
import { Palco, camada, palcoSizes, viewBox } from "./Palco";

const { handle, bio, grade, tag, stageLabel } = SERVICOS.items.social;

/**
 * Perfil de Instagram simplificado: cabeçalho com @ e bio, e a grade 3x2 com
 * artes reais da Lastro. Sem número de seguidores. Um post da grade sobe e
 * ganha a nota à mão. As imagens são miniaturas de 108px, daí o `sizes`.
 */
export function PalcoSocial() {
  return (
    <Palco label={stageLabel}>
      <div
        className="final absolute inset-7 grid grid-cols-[170px_auto] justify-between gap-6 rounded-[14px] border border-line-dark bg-ink p-5"
        style={cssVars({ "--d": "0.3s" })}
      >
        <div className="flex flex-col gap-3 pt-1">
          <span className="grid size-[56px] place-items-center rounded-full border border-line-dark bg-ink-3">
            <VersaMark className="h-7 w-7" />
          </span>
          <b className="font-display text-[19px] leading-none font-medium tracking-[-0.02em]">{handle}</b>
          <p className="text-[13px] leading-[1.45] text-fog">{bio}</p>
        </div>
        <div className="grid aspect-[3/2] w-[312px] grid-cols-3 grid-rows-2 gap-1 self-center">
          {grade.map((g) => {
            const destaque = "destaque" in g;
            return (
              <div
                key={g.src}
                className={cn(
                  "relative size-full overflow-hidden bg-ink-3",
                  destaque && "z-[1] scale-[1.12] rounded-[4px] shadow-[0_0_0_2px_var(--color-accent),0_12px_28px_-8px_var(--color-ink)]",
                )}
              >
                <Image src={g.src} alt={g.alt} fill sizes={palcoSizes(destaque ? 114 : 102)} className="object-cover object-top" />
              </div>
            );
          })}
        </div>
      </div>
      <svg className={`${camada} pointer-events-none z-[2]`} viewBox={viewBox} aria-hidden="true">
        <Pen d="M150 276 C 190 280, 236 262, 262 226 M262 226 L 252 232 M262 226 L 262 238" delay={1.2} />
      </svg>
      <Hand delay={1.1} rotate={-4} className="absolute top-[250px] left-[44px] z-[2] w-[112px] text-[22px] leading-[1]">
        {tag}
      </Hand>
    </Palco>
  );
}
