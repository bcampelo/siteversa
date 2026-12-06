import Image from "next/image";
import { DrawGroup, Hand, RevealTitle, cssVars } from "@/components/v3/ink";
import { SOBRE } from "@/lib/content-v3";

/** Atraso de entrada da linha do cargo, em segundos. */
const after = (delay: number) => cssVars({ "--d": `${delay}s` });

/** Tinta do site com a opacidade dada, sempre a partir do token. */
const ink = (pct: number) =>
  pct >= 100
    ? "var(--color-ink)"
    : `color-mix(in oklab, var(--color-ink) ${pct}%, transparent)`;

/**
 * Fade lateral. Opaco até 40% e depois em curva suave (não linear): um
 * degradê linear de ink para transparente tem quebra de inclinação no ponto
 * onde começa a ceder, e aí o olho vê uma linha vertical onde a cadeira e a
 * parede começam a aparecer. O slide da parede ("Da ideia ao produto") e os
 * canos ficam na metade esquerda da foto e precisam sumir por inteiro; o
 * rosto está em ~72% da largura, já nítido.
 */
const FADE_LATERAL = `linear-gradient(to right, ${ink(100)} 0%, ${ink(100)} 40%, ${ink(96)} 44%, ${ink(86)} 48%, ${ink(70)} 52%, ${ink(52)} 56%, ${ink(35)} 60%, ${ink(20)} 64%, ${ink(9)} 68%, ${ink(3)} 72%, transparent 76%)`;
/** No celular só a base apaga, para o texto que vem logo abaixo. */
const FADE_VERTICAL =
  "linear-gradient(to bottom, transparent 0%, transparent 62%, var(--color-ink) 100%)";
/**
 * Topo e base com curva em S: a ponte que vem de "Como trabalhamos" chega
 * plana em ink, e uma rampa linear logo depois faz o olho ver uma emenda.
 */
const CURVA = [100, 98, 92, 82, 66, 46, 28, 13, 4, 0];
const rampa = (dir: "bottom" | "top") =>
  `linear-gradient(to ${dir}, ${CURVA.map((p, i) => `${ink(p)} ${Math.round((i / (CURVA.length - 1)) * 100)}%`).join(", ")})`;
const FADE_TOPO = rampa("bottom");
const FADE_BASE = rampa("top");

/**
 * Abertura da seção Sobre da home: faixa de largura total com a foto da
 * palestra ao fundo e o texto à esquerda, dentro da área apagada pelo fade.
 *
 * Fica no meio da página, então não nasce desenhada: o DrawGroup dispara
 * título e notas quando a seção entra na tela. Por isso o cargo usa `.final`
 * (espera o `data-drawn`) e não `.settle`.
 *
 * Desktop: a foto cobre a faixa e é ampliada em torno do rosto. Celular:
 * recorte 4:5 nele, da cabeça até a mesa com o notebook, sem o slide da
 * parede; o texto vem no fluxo logo abaixo.
 */
export function SobreHero() {
  return (
    <section className="relative isolate overflow-clip max-tab:pb-6 tab:flex tab:min-h-[max(720px,42vw)] tab:items-center tab:py-28">
      <div className="relative -z-10 aspect-[4/5] overflow-hidden tab:absolute tab:inset-0 tab:aspect-auto">
        {/* A escala cresce a partir do rosto, não do centro, para ele não sair do quadro */}
        <div className="absolute inset-0 origin-[78%_62%] scale-[1.6] tab:-inset-px tab:origin-[73%_50%] tab:scale-[1.3] min-[1600px]:scale-[1.15]">
          <Image
            src="/v3/breno-faixa.webp"
            alt={SOBRE.portraitAlt}
            fill
            loading="lazy"
            quality={95}
            // No celular a foto 3:2 cobre um 4:5 (1,88x a largura) e ainda escala 1,6x
            sizes="(min-width: 761px) 130vw, 300vw"
            draggable={false}
            className="object-cover opacity-90 [object-position:78%_62%] tab:[object-position:78%_60%]"
          />
        </div>
        {/* Camadas só de degradê, fora da leitura de tela. O topo vale também no celular: sem ele a ponte de Como encontrava a foto num corte seco */}
        <div
          aria-hidden="true"
          className="absolute -inset-px tab:hidden"
          style={{ backgroundImage: FADE_VERTICAL }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-px max-tab:hidden"
          style={{ backgroundImage: FADE_LATERAL }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-x-px -top-px h-24 tab:h-32"
          style={{ backgroundImage: FADE_TOPO }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-x-px -bottom-px h-32 max-tab:hidden"
          style={{ backgroundImage: FADE_BASE }}
        />
      </div>

      <DrawGroup className="wrap relative z-[2] w-full max-tab:-mt-6">
        <div className="max-w-[460px] desk:max-w-[480px]">
          <Hand
            as="p"
            delay={0.2}
            rotate={-2}
            className="origin-left text-[34px]"
          >
            {SOBRE.quote.latin}
          </Hand>
          <p className="mt-1 text-[14px] text-fog">{SOBRE.quote.translation}</p>

          <RevealTitle className="mt-6 font-display text-[64px] leading-[0.92] font-medium tracking-[-0.05em] [overflow-wrap:break-word] tab:text-[88px] desk:text-[112px]">
            <span className="block tab:whitespace-nowrap">
              {SOBRE.title[0]}
            </span>{" "}
            <span className="block tab:whitespace-nowrap">
              {SOBRE.title[1]}
            </span>
          </RevealTitle>

          <p className="final mt-6 text-[22px] text-fog" style={after(0.3)}>
            {SOBRE.role}
          </p>

          <Hand as="p" delay={1} rotate={-3} className="mt-6 text-[26px]">
            {SOBRE.notes.who}
          </Hand>
        </div>
      </DrawGroup>
    </section>
  );
}
