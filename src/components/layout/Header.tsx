"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { VersaMark } from "@/components/brand/VersaMark";
import { VersaWordmark } from "@/components/brand/VersaWordmark";
import { Button } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { CTA, SITE } from "@/lib/site";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { whatsappUrl } from "@/lib/whatsapp";

/** Rolagem a partir da qual o cabeçalho ganha fundo. */
const SCROLL_THRESHOLD = 80;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const scrolledNow = () => window.scrollY > SCROLL_THRESHOLD;
const scrolledOnServer = () => false;
/**
 * Só a home tem #hero, e ela abre com ele na tela. Começar com ele marcado
 * faz o HTML do servidor já sair com o botão escondido; o observer revela
 * depois se o hero não estiver visível (ex.: /#sobre). Sem isso o botão
 * aparecia e sumia logo depois da hidratação.
 */
const cobertasIniciais = (path: string) => (path === "/" ? ["hero"] : []);

/**
 * Cabeçalho fixo e transparente no topo. As outras rotas já contam com ele
 * `fixed`, então a posição não muda; só o fundo entra depois de 80px.
 *
 * Sem menu hambúrguer: no mobile somem os links de âncora e ficam a marca e
 * o botão pequeno. As outras rotas continuam acessíveis pelo rodapé.
 */
export function Header() {
  const scrolled = useSyncExternalStore(
    subscribe,
    scrolledNow,
    scrolledOnServer,
  );
  const pathname = usePathname();
  // Um botão de WhatsApp por vez: o do cabeçalho some enquanto o hero ou o
  // fechamento (que têm o seu) estão na tela. Sem esses ids, fica sempre.
  const [cobertas, setCobertas] = useState<{ path: string; ids: string[] }>({
    path: pathname,
    ids: cobertasIniciais(pathname),
  });
  useEffect(() => {
    const alvos = ["hero", "fechamento"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (alvos.length === 0) return;
    const io = new IntersectionObserver((entries) => {
      setCobertas((prev) => {
        const ids = new Set(
          prev.path === pathname ? prev.ids : cobertasIniciais(pathname),
        );
        for (const e of entries) {
          if (e.isIntersecting) ids.add(e.target.id);
          else ids.delete(e.target.id);
        }
        return { path: pathname, ids: [...ids] };
      });
    });
    alvos.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  // Sobre é uma âncora da home, então "ativo" quer dizer que a seção está no
  // meio da tela. O estado leva a rota, pelo mesmo motivo do `cobertas`.
  const [sobre, setSobre] = useState({ path: pathname, ativo: false });
  useEffect(() => {
    const el = document.getElementById("sobre");
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setSobre({ path: pathname, ativo: e.isIntersecting }),
      // Faixa de 10% no centro da tela: só a seção que ocupa o meio fica ativa
      { rootMargin: "-45% 0px -45% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);
  const sobreAtivo = sobre.path === pathname && sobre.ativo;

  const idsAtuais =
    cobertas.path === pathname ? cobertas.ids : cobertasIniciais(pathname);
  // No celular o botão fica sempre no cabeçalho; só entra uma vez, pelo CSS
  const celular = useMediaQuery("(max-width: 760px)");
  const cta = !celular && idsAtuais.length > 0 ? "oculto" : "visivel";

  // Brilho depois da primeira entrada da visita (sessão), nunca a cada
  // rolagem. Vai direto no DOM: o React não renderiza data-brilho.
  const ctaRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ctaRef.current;
    if (cta !== "visivel" || !el || "brilho" in el.dataset) return;
    try {
      if (sessionStorage.getItem("cta-brilho")) return;
      sessionStorage.setItem("cta-brilho", "1");
    } catch {
      return;
    }
    el.dataset.brilho = "";
  }, [cta]);

  return (
    <header
      data-scrolled={scrolled}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-transparent [transition-property:background-color,border-color] [transition-duration:.22s] data-[scrolled=true]:border-line-dark data-[scrolled=true]:bg-ink"
    >
      <div className="wrap flex h-[88px] items-center justify-between max-tab:h-16">
        <Link
          href="/"
          aria-label="Versa, início"
          className="inline-flex items-center gap-3 text-chalk"
        >
          {/* No desenho as asas levam a tinta da caneta e o resto fica em giz */}
          <span className="block w-[30px] [&_.versa-wing-l]:fill-accent [&_.versa-wing-r]:fill-accent">
            <VersaMark variant="mono" />
          </span>
          <span className="block w-[3.6rem]">
            <VersaWordmark title="Versa" />
          </span>
        </Link>

        <nav
          aria-label="Principal"
          className="flex items-center gap-10 max-tab:gap-0 max-desk:gap-6"
        >
          {SITE.nav.map((item) => (
            <TrackedLink
              key={item.href}
              href={item.href}
              // O link Sobre é medido como header, como pede a spec (4.8)
              section={item.href === "/#sobre" ? "header" : "header-nav"}
              ctaLabel={item.label}
              // Só o Sobre acompanha a rolagem; as outras âncoras não ficam em destaque
              aria-current={
                item.href === "/#sobre" && sobreAtivo ? "location" : undefined
              }
              className="text-[0.9375rem] text-fog [transition:color_.22s] hover:text-chalk aria-[current=location]:text-chalk max-tab:hidden"
            >
              {item.label}
            </TrackedLink>
          ))}
          {/* Entrada, saída e brilho ficam no ink.css (.hcta); aqui só o estado */}
          <div
            inert={cta === "oculto"}
            aria-hidden={cta === "oculto"}
            data-cta={cta}
            ref={ctaRef}
            className="hcta relative"
          >
            <span aria-hidden="true" className="hcta-brilho">
              <span />
            </span>
            <Button
              href={whatsappUrl("header")}
              external
              size="sm"
              section="header"
              ctaLabel={CTA.falar}
            >
              {CTA.falar}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
