import Image from "next/image";
import { Burst, Engraving, Hand, Parallax, ScaleBox, cssVars } from "@/components/v3/ink";
import { CASES } from "@/lib/content-v3";
import { cn } from "@/lib/utils";
import { CaseFrame, stageSizes } from "./CaseFrame";

const c = CASES.sampaio;

/*
  Mesma lógica do Translima: o leque usa as propriedades individuais
  `translate`, `rotate` e `scale` (Tailwind 4), para a animação `adin`, que
  mexe só em `transform`, não desfazer a posição durante a entrada.
*/
const TELA =
  "absolute overflow-hidden rounded-[12px] border border-line-dark shadow-[0_30px_60px_-24px_var(--color-ink)]";

function Tela({
  s,
  className,
  w,
  compact,
  delay,
  priority,
}: {
  s: { src: string; alt: string };
  className: string;
  /** Largura em px do elemento, para o `sizes`. */
  w: number;
  /** Palco do celular: 760px dentro do card, com 12px de respiro de cada lado. */
  compact?: boolean;
  delay?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(TELA, "adin", className)}
      style={{ width: w, ...(delay ? cssVars({ "--d": delay }) : {}) }}
    >
      <Image
        src={s.src}
        alt={s.alt}
        width={968}
        height={885}
        sizes={compact ? `calc((100vw - 74px) * ${+(w / 760).toFixed(4)})` : stageSizes(w)}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

/**
 * As três telas reais do site e a nota à mão. A principal (hero) fica na
 * frente e maior; sócios e áreas abrem atrás, em leque. `compact` é a caixa
 * do celular (760x520); o desktop usa o palco de 1120x600.
 */
function Pecas({ compact }: { compact?: boolean }) {
  const { hero, socios, areas } = c.screens;
  return compact ? (
    <>
      <Tela s={socios} w={400} compact delay=".45s" className="top-[40px] left-[10px] z-[1] -rotate-[5deg]" />
      <Tela s={areas} w={400} compact delay=".55s" className="top-[60px] left-[350px] z-[1] rotate-[5deg]" />
      <Tela s={hero} w={500} compact className="top-[30px] left-[130px] z-[2]" />
      <Hand delay={1} className="absolute top-[480px] left-[500px] z-[3] text-[24px] whitespace-nowrap">
        {c.note}
      </Hand>
    </>
  ) : (
    <>
      <Tela s={areas} w={440} delay=".45s" className="top-[150px] left-[20px] z-[1] -rotate-[5deg]" />
      <Tela s={socios} w={440} delay=".55s" className="top-[40px] left-[340px] z-[1] rotate-[5deg]" />
      <Tela s={hero} w={520} className="top-[60px] left-[140px] z-[2]" />
      <Hand delay={1} className="absolute top-[540px] left-[600px] z-[3] text-[24px] whitespace-nowrap">
        {c.note}
      </Hand>
    </>
  );
}

export function Sampaio() {
  return (
    <CaseFrame
      label={c.stageLabel}
      name={c.name}
      description={c.description}
      link={c.url ? { href: c.url, label: c.linkLabel } : undefined}
      desk={
        <>
          <Burst
            viewBox="0 0 440 600"
            cx={220}
            cy={250}
            r={180}
            n={72}
            min={20}
            max={90}
            seed={13}
            ring
            opacity={0.45}
            delay={0.2}
            dur={1.8}
            className="top-0 right-0 h-[600px] w-[440px]"
          />
          <Parallax>
            <Engraving
              src="/v3/justica.webp"
              alt={c.statueAlt}
              width={440}
              height={600}
              className="absolute top-0 right-0 h-[600px] w-[440px]"
            />
          </Parallax>
          <Pecas />
        </>
      }
      mobile={
        <>
          <div className="relative mx-auto h-[320px] w-[235px]">
            <Burst
              viewBox="0 0 440 600"
              cx={220}
              cy={250}
              r={180}
              n={72}
              min={20}
              max={90}
              seed={13}
              ring
              opacity={0.45}
              delay={0.2}
              dur={1.8}
              className="inset-0 h-full w-full"
            />
            <Parallax>
              <Engraving
                src="/v3/justica-m.webp"
                alt={c.statueAlt}
                width={440}
                height={600}
                className="absolute inset-0 h-full w-full"
              />
            </Parallax>
          </div>
          <div className="px-3 pb-3">
            <ScaleBox w={760} h={520}>
              <Pecas compact />
            </ScaleBox>
          </div>
        </>
      }
    />
  );
}
