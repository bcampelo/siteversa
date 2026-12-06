import { cssVars } from "@/components/v3/ink";

/**
 * Ponte entre duas seções de tonalidades opostas.
 *
 * Só existe nos dois pontos da home em que o contraste muda de uma vez: o
 * fim de "Mais peças" (escuro) para "Como trabalhamos" (giz) e o fim de
 * "Como trabalhamos" para o Sobre (escuro). Nas demais passagens as seções
 * têm o mesmo fundo e não precisam de ponte.
 *
 * A ponte entra por CIMA do fim da seção anterior (margem negativa) e vai de
 * transparente até a cor da seção seguinte, então a mudança dissolve em vez
 * de cortar. A altura (144px no desktop, 96px no celular) é o padding
 * inferior das seções, então ela cobre só espaço vazio. No celular a
 * mistura usa a altura toda: com 64px e início em 40% virava uma faixa
 * escura de corte seco.
 *
 * `to` é a cor de chegada: a da seção que vem depois. As cores vêm dos
 * tokens; nada literal.
 */
const COR = {
  claro: "var(--color-chalk)",
  escuro: "var(--color-ink)",
} as const;

/** Curva suave: dois trechos de inclinação branda em vez de uma rampa reta. */
const PASSOS = [0, 8, 22, 42, 64, 82, 94, 100];

export function SectionBridge({ to }: { to: keyof typeof COR }) {
  const destino = COR[to];
  const origem = COR[to === "claro" ? "escuro" : "claro"];
  // Opaco de ponta a ponta: misturar com `transparent` compõe em sRGB sobre o
  // fundo e passa por um cinza sujo. Aqui a mistura é toda em oklab entre os
  // dois tokens. O primeiro passo é a origem transparente (emenda invisível) e
  // o último é exatamente a cor da seção seguinte.
  const stops = () =>
    PASSOS.map((p, i) => {
      const pos = Math.round((i / (PASSOS.length - 1)) * 100);
      const cor =
        p === 0
          ? `color-mix(in oklab, ${origem} 0%, transparent)`
          : p === 100
            ? destino
            : `color-mix(in oklab, ${destino} ${p}%, ${origem})`;
      return `${cor} ${pos}%`;
    }).join(", ");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-[2] -mt-24 -mb-px h-24 [background-image:var(--ponte)] tab:-mt-[144px] tab:h-[144px]"
      style={cssVars({
        "--ponte": `linear-gradient(to bottom, ${stops()})`,
      })}
    />
  );
}
