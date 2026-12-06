/**
 * Links de WhatsApp com origem.
 *
 * Todos os botões mandam a mesma mensagem pré-preenchida.
 *
 * Arquivo puro de propósito: é usado tanto em componente de servidor
 * (Footer) quanto de cliente (Header).
 */

import { SITE } from "@/lib/site";

export type WhatsAppSource =
  | "header"
  | "hero"
  | "menu-mobile"
  | "servicos"
  | "servico-design"
  | "servico-social"
  | "servico-trafego"
  | "servico-web"
  | "servico-sistema"
  | "servico-nfc"
  | "trabalhos"
  | "faq"
  | "footer"
  | "cta-final"
  | "sticky-mobile"
  | "diagnostico-quente"
  | "obrigado";

/** Mensagem inicial, a mesma para todos os botões. A origem segue na medição. */
const MENSAGEM =
  "Olá, Breno! Vim pelo site da Versa e quero conversar sobre o meu negócio.";

/**
 * Link base, sem atribuição. Seguro para renderizar no servidor. A origem
 * não muda mais o texto; fica na assinatura para os botões e a medição.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- os botões continuam passando a origem
export function whatsappUrl(_source: WhatsAppSource): string {
  return `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(MENSAGEM)}`;
}

/**
 * Acrescenta a campanha de origem ao final da mensagem, no clique.
 * Só roda no cliente, porque o servidor não conhece a atribuição do visitante.
 */
export function withCampaignTag(
  href: string,
  campaign?: string,
  sourceName?: string,
): string {
  if (!campaign && !sourceName) return href;
  try {
    const url = new URL(href);
    const current = url.searchParams.get("text") ?? "";
    const tag = [sourceName, campaign].filter(Boolean).join(" / ");
    url.searchParams.set("text", `${current}\n\n[origem: ${tag}]`);
    return url.toString();
  } catch {
    return href;
  }
}
