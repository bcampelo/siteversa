import Image from "next/image";
import { Burst, Engraving, Hand, Parallax } from "@/components/v3/ink";
import { CASES } from "@/lib/content-v3";
import { cn } from "@/lib/utils";
import { CaseFrame, stageSizes } from "./CaseFrame";

const c = CASES.arasuper;

/** Some nas bordas de cima e de baixo para as colunas não terminarem num corte seco. */
const FADE =
  "linear-gradient(transparent, var(--color-ink) 16%, var(--color-ink) 84%, transparent)";
const fadeStyle = { maskImage: FADE, WebkitMaskImage: FADE };

function Tile({
  tile,
  compact,
}: {
  tile: { src: string; width: number; height: number; alt: string };
  compact?: boolean;
}) {
  return (
    <Image
      src={tile.src}
      alt={tile.alt}
      width={tile.width}
      height={tile.height}
      // Desktop: 3 colunas em 632px do palco. Celular: 2 colunas no card, com 16px de respiro e 12px de vão
      sizes={compact ? "calc(50vw - 48px)" : stageSizes(198)}
      className="block h-auto w-full rounded-[14px]"
    />
  );
}

/**
 * Colunas de artes em laço de 30s. Cada coluna repete as três artes uma vez
 * para o laço fechar sem salto, e o `pb-5` completa o intervalo entre a
 * última arte e a primeira repetida: o deslocamento de -50% fica exato.
 */
function Colunas({
  cols,
  compact,
}: {
  cols: readonly (typeof c.columns)[number][];
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid",
        cols.length === 3 ? "grid-cols-3 gap-5" : "grid-cols-2 gap-3",
      )}
    >
      {cols.map((col, i) => (
        <div
          key={i}
          className={cn(
            "loop-col flex min-w-0 flex-col gap-5 pb-5",
            col.reverse && "rev",
          )}
          style={{ marginTop: compact ? col.marginTop / 2 : col.marginTop }}
        >
          {[...col.tiles, ...col.tiles].map((t, j) => (
            <Tile key={j} tile={t} compact={compact} />
          ))}
        </div>
      ))}
    </div>
  );
}

const BURST = {
  viewBox: "0 0 360 560",
  cx: 180,
  cy: 190,
  r: 150,
  n: 72,
  min: 20,
  max: 90,
  seed: 19,
  tone: "accent",
  opacity: 0.4,
  delay: 0.2,
  dur: 1.8,
} as const;

export function Arasuper() {
  return (
    <CaseFrame
      label={c.stageLabel}
      name={c.name}
      description={c.description}
      pause={{ pause: c.pause, resume: c.resume }}
      desk={
        <>
          <Burst
            {...BURST}
            className="top-[20px] right-[20px] h-[560px] w-[360px]"
          />
          <Parallax>
            <Engraving
              src="/v3/higia.webp"
              alt={c.statueAlt}
              width={360}
              height={560}
              className="absolute top-[20px] right-[20px] h-[560px] w-[360px]"
            />
          </Parallax>
          <Hand
            delay={1}
            className="absolute top-[556px] right-[130px] z-[3] text-[24px] whitespace-nowrap"
          >
            {c.note}
          </Hand>
          <div
            className="absolute inset-y-0 left-0 right-[400px] overflow-hidden pr-6 pl-16"
            style={fadeStyle}
          >
            <Colunas cols={c.columns} />
          </div>
        </>
      }
      mobile={
        <>
          <div className="relative h-[320px]">
            <div className="relative mx-auto h-[320px] w-[206px]">
              <Burst {...BURST} className="inset-0 h-full w-full" />
              <Parallax>
                <Engraving
                  src="/v3/higia-m.webp"
                  alt={c.statueAlt}
                  width={360}
                  height={560}
                  className="absolute inset-0 h-full w-full"
                />
              </Parallax>
            </div>
            <Hand
              delay={1}
              className="absolute right-4 bottom-2 z-[3] text-[20px] whitespace-nowrap"
            >
              {c.note}
            </Hand>
          </div>
          <div
            className="relative h-[460px] overflow-hidden px-4"
            style={fadeStyle}
          >
            {/* A primeira coluna do desktop tem uma arte só e deixava um vazio no celular; aqui vão as duas com story */}
            <Colunas cols={[c.columns[2], c.columns[1]]} compact />
          </div>
        </>
      }
    />
  );
}
