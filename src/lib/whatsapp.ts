/**
 * Links de WhatsApp com origem.
 *
 * A mensagem pré-preenchida depende da seção do botão: quem vem de um
 * serviço já chega falando dele, e o resto cai na frase do cabeçalho.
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

/**
 * Mensagem inicial por seção. Cada botão já recebe a `section` (origem) para
 * a medição, e ela escolhe a frase aqui. Os traços são para a pessoa
 * completar. Origem sem frase própria usa a do cabeçalho.
 */
const PADRAO =
  "Olá, Breno! Vim pelo site da Versa. Tenho um negócio de ______ e quero ajuda com ______.";
const SITES =
  "Olá, Breno! Vim pelo site e preciso de um site ou sistema para ______.";

const MESSAGES: Partial<Record<WhatsAppSource, string>> = {
  header: PADRAO,
  hero: PADRAO,
  "servico-trafego":
    "Olá, Breno! Vim pelo site e quero anunciar no Instagram e no Google. Meu negócio é ______.",
  "servico-social":
    "Olá, Breno! Vim pelo site e quero cuidar melhor do Instagram do meu negócio, que é ______.",
  "servico-web": SITES,
  "servico-sistema": SITES,
  "cta-final": "Olá, Breno! Vim pelo site. Eu vendo ______.",
};

/** Link base, sem atribuição. Seguro para renderizar no servidor. */
export function whatsappUrl(source: WhatsAppSource): string {
  const text = MESSAGES[source] ?? PADRAO;
  return `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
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
