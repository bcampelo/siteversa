"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./roadmap.css";

/** Linha da rolagem em que a caneta começa a andar, como fração da altura da tela. */
const LEAD = 0.62;
/** Passo da amostragem que acha o comprimento da linha em cada ponto. */
const SAMPLE = 4;

type Variant = {
  el: HTMLElement;
  mobile: boolean;
  path: SVGPathElement | null;
  tip: HTMLElement | null;
  end: HTMLElement | null;
  steps: HTMLElement[];
  dots: Element[];
  /** Comprimento da linha em cada ponto. */
  marks: number[];
  measured: boolean;
  /** Comprimento total da linha (desktop). */
  length: number;
  /** Quantas etapas estão acesas. */
  lit: number;
  /** Último deslocamento aplicado, para não reescrever o mesmo valor. */
  last: number;
};

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function collect(el: HTMLElement): Variant {
  return {
    el,
    mobile: el.dataset.rmVariant === "mob",
    path: el.querySelector<SVGPathElement>("[data-rm-path]"),
    tip: el.querySelector<HTMLElement>("[data-rm-tip]"),
    end: el.querySelector<HTMLElement>("[data-rm-end]"),
    steps: Array.from(el.querySelectorAll<HTMLElement>("[data-rm-step]")),
    dots: Array.from(el.querySelectorAll("[data-rm-dot]")),
    marks: [],
    measured: false,
    length: 0,
    lit: -1,
    last: -1,
  };
}

/**
 * Mede o que só dá para medir com a variante visível: anda pela linha de 4 em
 * 4 e guarda o comprimento em que ela chega ao y de cada ponto. Nas duas
 * variantes a linha é um SVG; a do celular tem `pathLength=1`, então o
 * traço dela se mede em frações (1 = linha inteira) e não em pixels.
 */
function measure(v: Variant, fixed: boolean) {
  if (v.path) {
    v.length = v.path.getTotalLength();
    // Só aqui, com a variante visível: num SVG com display:none alguns motores
    // lançam erro ou devolvem 0 em getTotalLength
    if (!fixed) {
      v.path.style.strokeDasharray = v.mobile ? "1" : String(v.length);
      v.path.style.strokeDashoffset = v.mobile ? "1" : String(v.length);
    }
    const ys = v.dots.map((d) => Number(d.getAttribute("cy")));
    v.marks = [];
    let i = 0;
    for (let d = 0; d <= v.length && i < ys.length; d += SAMPLE) {
      while (i < ys.length && v.path.getPointAtLength(d).y >= ys[i]) {
        v.marks.push(d);
        i++;
      }
    }
    // Se a amostragem terminar antes do último ponto, ele fica no fim da linha
    while (v.marks.length < ys.length) v.marks.push(v.length);
  }
  v.measured = true;
  // Força o próximo update a reescrever o deslocamento que a medição acabou de zerar
  v.last = -1;
}

/**
 * Faz a caneta andar pela linha conforme a rolagem e acende cada etapa
 * quando a ponta passa pelo ponto dela.
 *
 * Os filhos (linha, pontos, etapas, as duas variantes) vêm prontos do
 * servidor e são achados por `data-rm-*`.
 *
 * Desktop: um listener de rolagem passivo e um requestAnimationFrame por
 * quadro, sem estado do React.
 *
 * Celular: com `animation-timeline` o traço e a caneta são movidos só pelo
 * CSS (roadmap.css), na thread do compositor. O JS então só acende as etapas,
 * com um IntersectionObserver. Sem esse suporte o celular cai no mesmo laço
 * do desktop.
 *
 * Com reduced-motion ou `?still` a rolagem não importa: tudo aceso e a ponta
 * parada no fim da linha, que é o que a referência aprovada mostra.
 */
export function RoadmapTrail({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;

    const still = window.location.search.includes("still");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fixed = still || reduced;

    const variants = Array.from(
      host.querySelectorAll<HTMLElement>("[data-rm-variant]"),
    ).map(collect);

    const native =
      !fixed &&
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline: view()");
    // Variantes que o CSS anima sozinho: o laço de rolagem não mexe nelas
    const loop = variants.filter((v) => !(native && v.mobile));
    const driven = variants.filter((v) => native && v.mobile);

    let frame = 0;

    const update = () => {
      frame = 0;
      for (const v of loop) {
        const rect = v.el.getBoundingClientRect();
        // Variante escondida pelo breakpoint
        if (!rect.height) {
          v.measured = false;
          continue;
        }
        if (!v.measured) measure(v, fixed);

        const p = fixed
          ? 1
          : clamp((window.innerHeight * LEAD - rect.top) / rect.height, 0, 1);
        const d = v.length * p;

        if (d !== v.last) {
          v.last = d;
          if (v.path) {
            if (!fixed) v.path.style.strokeDashoffset = String(v.mobile ? 1 - p : v.length - d);
            if (v.tip) {
              // A ponta mora dentro do palco, então usa as unidades do viewBox
              const pt = v.path.getPointAtLength(d);
              v.tip.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
            }
          }
          v.tip?.setAttribute("data-live", "");
        }

        let lit = 0;
        while (lit < v.marks.length && v.marks[lit] <= d) lit++;
        if (lit !== v.lit) {
          v.lit = lit;
          v.steps.forEach((s, i) => s.toggleAttribute("data-on", i < lit));
          v.dots.forEach((s, i) => s.toggleAttribute("data-on", i < lit));
        }

        // A nota de volta só se escreve quando a caneta chega ao fim
        if (p >= 0.98) v.end?.setAttribute("data-drawn", "");
      }
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(() => {
      for (const v of loop) v.measured = false;
      request();
    });
    ro.observe(host);

    window.addEventListener("resize", request, { passive: true });
    if (!fixed && loop.length) window.addEventListener("scroll", request, { passive: true });
    request();

    // Celular com CSS de rolagem: acende cada etapa quando o ponto dela passa
    // da linha de 62% da tela, e mantém `data-active` (will-change da caneta)
    // só enquanto o trecho está na tela.
    const io: IntersectionObserver[] = [];
    for (const v of driven) {
      const on = v.dots.map(() => false);
      const dots = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const i = v.dots.indexOf(e.target);
            on[i] = e.boundingClientRect.top <= (e.rootBounds?.bottom ?? 0);
          }
          let lit = 0;
          while (lit < on.length && on[lit]) lit++;
          v.steps.forEach((s, i) => s.toggleAttribute("data-on", i < lit));
          v.dots.forEach((s, i) => s.toggleAttribute("data-on", i < lit));
        },
        { rootMargin: `0px 0px -${(1 - LEAD) * 100}% 0px` },
      );
      v.dots.forEach((d) => dots.observe(d));

      const end = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) v.end?.setAttribute("data-drawn", "");
        },
        { rootMargin: `0px 0px -${(1 - LEAD) * 100}% 0px` },
      );
      if (v.end) end.observe(v.end);

      const active = new IntersectionObserver(([e]) => {
        v.el.toggleAttribute("data-active", e.isIntersecting);
      });
      active.observe(v.el);
      io.push(dots, end, active);
    }

    return () => {
      ro.disconnect();
      io.forEach((o) => o.disconnect());
      window.removeEventListener("resize", request);
      window.removeEventListener("scroll", request);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
