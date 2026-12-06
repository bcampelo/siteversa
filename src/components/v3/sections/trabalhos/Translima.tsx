import { Burst, Engraving, Hand, Parallax } from "@/components/v3/ink";
import { CASES } from "@/lib/content-v3";
import { cn } from "@/lib/utils";
import { CaseFrame, stageSizes } from "./CaseFrame";
import { PainelDados, ReelsTranslima } from "./DadosTranslima";

const c = CASES.translima;

const TEMP = "absolute z-[3] text-[24px] whitespace-nowrap";

/**
 * Case de dados: o antes e agora do relatório da Meta (gráfico de barras em
 * SVG) e as capas dos dois Reels que mais renderam. A estátua fica ao fundo,
 * como nos outros cases.
 */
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
            className="top-[20px] -right-[70px] h-[520px] w-[334px]"
          />
          <Parallax>
            <Engraving
              src="/v3/atlas.webp"
              alt={c.statueAlt}
              width={360}
              height={560}
              className="absolute top-[20px] -right-[70px] h-[520px] w-[334px]"
            />
          </Parallax>
          <Hand delay={1} className={cn(TEMP, "top-[30px] right-[24px]")}>
            {c.note}
          </Hand>
          <PainelDados className="absolute top-[56px] left-[48px] z-[2] w-[470px]" />
          <ReelsTranslima
            className="absolute top-[110px] left-[540px] z-[2]"
            largura="170px"
            sizes={stageSizes(170)}
          />
        </>
      }
      mobile={
        <div className="grid gap-8 p-5 pb-6">
          {/* Nota acima da estátua e dentro do card: ao lado dela saía pela direita no celular */}
          <div className="grid justify-items-center gap-3">
            <Hand delay={1} className="max-w-[16ch] text-center text-[20px]">
              {c.note}
            </Hand>
            <div className="relative h-[190px] w-[122px]">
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
                  src="/v3/atlas-m.webp"
                  alt={c.statueAlt}
                  width={360}
                  height={560}
                  className="absolute inset-0 h-full w-full"
                />
              </Parallax>
            </div>
          </div>
          <PainelDados />
          <ReelsTranslima className="pt-8" largura="140px" />
        </div>
      }
    />
  );
}
