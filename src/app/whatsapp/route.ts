import { NextResponse, type NextRequest } from "next/server";
import { SITE } from "@/lib/site";

/**
 * Link curto para a bio do Instagram: helloversa.com.br/whatsapp
 *
 * Redireciona (307) para o wa.me com mensagem pronta. O `?assunto=` só
 * escolhe entre mensagens fixas. Texto livre não passa, para a rota não
 * virar redirecionador aberto nem gerador de mensagem.
 */

const MENSAGENS = {
  padrao:
    "Oi, vi a Versa no Instagram. Quero conversar sobre um site ou sistema para minha empresa.",
  site: "Oi, vi a Versa no Instagram. Quero conversar sobre um site para minha empresa.",
  sistema:
    "Oi, vi a Versa no Instagram. Quero conversar sobre um sistema para minha empresa.",
  marketing:
    "Oi, vi a Versa no Instagram. Quero conversar sobre marketing para minha empresa.",
} as const;

type Assunto = Exclude<keyof typeof MENSAGENS, "padrao">;

function isAssunto(valor: string | null): valor is Assunto {
  return valor === "site" || valor === "sistema" || valor === "marketing";
}

export function GET(request: NextRequest) {
  const assunto = request.nextUrl.searchParams.get("assunto");
  const mensagem = isAssunto(assunto) ? MENSAGENS[assunto] : MENSAGENS.padrao;
  const destino = `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;

  return NextResponse.redirect(destino, 307);
}
