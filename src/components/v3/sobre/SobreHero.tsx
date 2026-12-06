import Image from "next/image";
import {
  Burst,
  DrawGroup,
  Hand,
  Pen,
  RevealTitle,
  ScaleBox,
  cssVars,
} from "@/components/v3/ink";
import { SOBRE } from "@/lib/content-v3";

/** Palco do retrato, em pixels de desenho. Escala por ScaleBox abaixo de 1101px. */
const PALCO_W = 560;
const PALCO_H = 760;

/** Apaga as bordas laterais e a base do notebook; rosto, ombros e adesivos ficam opacos. */
const FOTO_MASK =
  "radial-gradient(60% 62% at 50% 40%, var(--color-ink) 68%, transparent 100%)";

/** Contorno claro fino e brilho do accent: a camisa preta some no fundo escuro sem isso. */
const FOTO_CONTORNO =
  "drop-shadow(0 0 1px color-mix(in oklab, var(--color-chalk) 40%, transparent)) drop-shadow(0 0 28px color-mix(in oklab, var(--color-accent) 25%, transparent))";

/** Atraso de entrada da linha do cargo, em segundos. */
const after = (delay: number) => cssVars({ "--d": `${delay}s` });

/**
 * Abertura da seção Sobre da home: texto à esquerda, retrato do Breno à direita.
 *
 * Fica no meio da página, então não nasce desenhada: o DrawGroup dispara
 * traços, notas e foto quando a seção entra na tela. Por isso o cargo usa
 * `.final` (espera o `data-drawn`) e não `.settle` (anima ao carregar, e
 * já teria terminado quando o visitante chegasse aqui).
 * A altura vem do palco do retrato, que está no fluxo; o texto fica centrado ao lado dele.
 * A foto é um recorte natural sobre os raios, com contorno leve. O estilo da marca
 * está nos traços e nas notas por cima dela.
 */
export function SobreHero() {
  return (
    <section className="relative overflow-clip pt-24 tab:pt-28 desk:pt-36">
      <DrawGroup className="wrap relative max-tab:flex max-tab:flex-col tab:grid tab:grid-cols-[minmax(0,1fr)_410px] tab:items-center desk:grid-cols-[minmax(0,1fr)_560px]">
        {/* Palco 560x760, no fluxo. No tablet a trilha tem 410px e o palco 440px, empurrado 30px para fora do container (o `w` fixo evita que a margem negativa estique a célula e o ScaleBox). Mobile: antes do texto, até 380px. Tablet: 440px. Desktop: 560px, passando do container (100px em telas largas, até a borda da tela nas estreitas) */}
        <div
          className="max-tab:order-first max-tab:mx-auto max-tab:w-[min(380px,100%)] tab:col-start-2 tab:row-start-1 tab:w-[440px] tab:justify-self-end tab:-mr-[30px] desk:w-[560px] desk:mr-[calc(-1*min(100px,40px_+_max(0px,(100vw-1200px)/2)))]"
        >
          <ScaleBox w={PALCO_W} h={PALCO_H} className="overflow-visible!">
            <div className="relative" style={{ width: PALCO_W, height: PALCO_H }}>
              <Burst
                viewBox="0 0 440 600"
                cx={220}
                cy={250}
                r={180}
                n={72}
                min={18}
                max={116}
                // Semente própria do Sobre: nenhum outro Burst do site usa 41
                seed={41}
                ring
                opacity={0.45}
                delay={0.2}
                dur={2.2}
                style={{ inset: 0, width: "100%", height: "100%" }}
              />

              <svg
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                viewBox={`0 0 ${PALCO_W} ${PALCO_H}`}
                aria-hidden="true"
              >
                <Pen d="M78 330 A 210 210 0 0 1 470 190" thin delay={0.5} dur={1.2} />
                <Pen d="M488 230 A 210 210 0 0 1 496 330" thin tone="fog" delay={1.1} />
                <Pen d="M268 32 H 292 M280 20 V 44" thin tone="fog" delay={1.3} />
              </svg>

              {/* Recorte com alfa (712x924, 440px de largura). unoptimized: o WebP já sai pronto com alfa em qualidade 100. O contorno fica no wrapper e a máscara na imagem, senão a máscara cortaria o brilho */}
              <div
                className="sb-photo pointer-events-none absolute bottom-[10px] left-1/2 ml-[-220px] w-[440px]"
                style={{ filter: FOTO_CONTORNO }}
              >
                <Image
                  src="/v3/breno-recorte.webp"
                  alt={SOBRE.portraitAlt}
                  width={712}
                  height={924}
                  unoptimized
                  draggable={false}
                  className="block h-auto w-full max-w-none"
                  style={{ maskImage: FOTO_MASK, WebkitMaskImage: FOTO_MASK }}
                />
              </div>

              <svg
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                viewBox={`0 0 ${PALCO_W} ${PALCO_H}`}
                aria-hidden="true"
              >
                <Pen
                  d="M34 140 C 20 230, 40 330, 100 392 M100 392 L 98 378 M100 392 L 86 389"
                  delay={1.6}
                />
                <Pen
                  d="M40 676 C 50 650, 80 640, 110 640 M110 640 L 98 632 M110 640 L 98 648"
                  delay={2}
                />
              </svg>

              {/* Abaixo de 1280px as notas ficam dentro do palco: fora dele cobririam o título */}
              <Hand
                as="p"
                delay={1.4}
                rotate={-4}
                className="absolute top-[96px] left-2.5 text-[26px] whitespace-nowrap min-[1280px]:left-[-140px]"
              >
                {SOBRE.notes.who}
              </Hand>
              <Hand
                as="p"
                delay={1.8}
                rotate={-3}
                className="absolute top-[684px] left-2.5 text-[26px] whitespace-nowrap min-[1280px]:left-[-190px]"
              >
                {SOBRE.notes.both[0]}
                <br />
                {SOBRE.notes.both[1]}
              </Hand>
            </div>
          </ScaleBox>
        </div>

        <div className="relative z-[2] max-tab:pt-8 tab:col-start-1 tab:row-start-1">
          {/* Só a citação gira; a legenda fica reta, como na referência */}
          <Hand as="p" delay={0.2} rotate={-2} className="origin-left text-[34px]">
            {SOBRE.quote.latin}
          </Hand>
          <p className="mt-1 text-[14px] text-fog">{SOBRE.quote.translation}</p>

          <RevealTitle className="mt-6 font-display text-[64px] leading-[0.92] font-medium tracking-[-0.05em] [overflow-wrap:break-word] tab:text-[88px] desk:text-[112px]">
            <span className="block tab:whitespace-nowrap">{SOBRE.title[0]}</span>
            <span className="block tab:whitespace-nowrap">{SOBRE.title[1]}</span>
          </RevealTitle>

          <p className="final mt-6 text-[22px] text-fog" style={after(0.3)}>
            {SOBRE.role}
          </p>
        </div>
      </DrawGroup>
    </section>
  );
}
