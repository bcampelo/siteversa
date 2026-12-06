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
 * de cortar. A altura (144px no desktop, 100px no celular) acompanha o padding
 * inferior das duas seções (144px e 96px), então ela cobre só espaço vazio e
 * não escurece legenda nem conteúdo.
 *
 * `to` é a cor de chegada: a da seção que vem depois. As cores vêm dos
 * tokens; nada literal.
 */
const COR = { claro: "var(--color-chalk)", escuro: "var(--color-ink)" } as const;

/** Curva suave: dois trechos de inclinação branda em vez de uma rampa reta. */
const PASSOS = [0, 8, 22, 42, 64, 82, 94, 100];

export function SectionBridge({ to }: { to: keyof typeof COR }) {
  const cor = COR[to];
  const stops = PASSOS.map(
    (p, i) =>
      `color-mix(in oklab, ${cor} ${p}%, transparent) ${Math.round((i / (PASSOS.length - 1)) * 100)}%`,
  ).join(", ");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-[2] -mt-[100px] h-[100px] tab:-mt-[144px] tab:h-[144px]"
      style={{ backgroundImage: `linear-gradient(to bottom, ${stops})` }}
    />
  );
}
