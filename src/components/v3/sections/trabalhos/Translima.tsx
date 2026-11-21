import Image from "next/image";
import {
  Burst,
  Engraving,
  Hand,
  Parallax,
  ScaleBox,
  cssVars,
} from "@/components/v3/ink";
import { CASES } from "@/lib/content-v3";
import { cn } from "@/lib/utils";
import { CaseFrame } from "./CaseFrame";

const c = CASES.translima;

/*
  Os slides abrem em leque. Deslocamento, rotação e escala usam as
  propriedades individuais `translate`, `rotate` e `scale` (é o que o
  Tailwind 4 escreve). Assim a animação `adin`, que mexe só em `transform`,
  não desfaz o leque durante a entrada.
*/
const SLIDE =
  "adin absolute z-[1] aspect-[4/5] w-[272px] overflow-hidden rounded-[16px] shadow-[0_30px_60px_-24px_var(--color-ink)]";
const TEMP = "absolute z-[3] text-[24px] whitespace-nowrap";

function Slide({ s, className, delay }: { s: { src: string; alt: string }; className: string; delay?: string }) {
  return (
    <div className={cn(SLIDE, className)} style={delay ? cssVars({ "--d": delay }) : undefined}>
      <Image src={s.src} alt={s.alt} width={600} height={750} sizes="272px" className="h-full w-full object-cover" />
    </div>
  );
}

/**
 * Três slides reais do case. `compact` é a caixa do celular (820x400), sem a
 * estátua; o desktop usa as medidas da referência.
 */
function Pecas({ compact }: { compact?: boolean }) {
  const anchor = compact ? "left-[274px]" : "left-1/2 -ml-[320px]";
  const top = compact ? "top-[30px]" : "top-[140px]";

  return (
    <>
      <Slide s={c.slides.left} delay=".45s" className={cn(anchor, top, "-translate-x-[240px] -rotate-[7deg] scale-[.86]")} />
      <Slide s={c.slides.right} delay=".55s" className={cn(anchor, top, "translate-x-[240px] rotate-[7deg] scale-[.86]")} />
      <Slide s={c.slides.center} className={cn(anchor, top)} />
    </>
  );
}

export function Translima() {
  return (
    <CaseFrame
      label={c.stageLabel}
      name={c.name}
      description={c.description}
      desk={
        <>
          <Burst
            viewBox="0 0 360 560"
            cx={180}
            cy={190}
            r={150}
            n={72}
            min={20}
            max={90}
            seed={17}
            opacity={0.45}
            delay={0.2}
            dur={1.8}
            className="top-[20px] right-[20px] h-[560px] w-[360px]"
          />
          <Parallax>
            <Engraving
              src="/v3/atlas.webp"
              alt={c.statueAlt}
              width={360}
              height={560}
              className="absolute top-[20px] right-[20px] h-[560px] w-[360px]"
            />
          </Parallax>
          <Hand
            delay={1}
            className={cn(TEMP, "top-[30px] right-[70px]")}
          >
            {c.note}
          </Hand>
          <Pecas />
        </>
      }
      mobile={
        <>
          <div className="relative h-[320px]">
            <div className="relative mx-auto h-[320px] w-[206px]">
              <Burst
                viewBox="0 0 360 560"
                cx={180}
                cy={190}
                r={150}
                n={72}
                min={20}
                max={90}
                seed={17}
                opacity={0.45}
                delay={0.2}
                dur={1.8}
                className="inset-0 h-full w-full"
              />
              <Parallax>
                <Engraving
                  src="/v3/atlas.webp"
                  alt={c.statueAlt}
                  width={360}
                  height={560}
                  className="absolute inset-0 h-full w-full"
                />
              </Parallax>
            </div>
            <Hand
              delay={1}
              className="absolute top-3 right-4 z-[3] text-[20px] whitespace-nowrap"
            >
              {c.note}
            </Hand>
          </div>
          <div className="px-3 pb-3">
            <ScaleBox w={820} h={400}>
              <Pecas compact />
            </ScaleBox>
          </div>
        </>
      }
    />
  );
}
