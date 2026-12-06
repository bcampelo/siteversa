import type { NextConfig } from "next";

/**
 * Cabeçalhos de segurança aplicados a todas as rotas.
 * Nada exótico — só o básico que todo site em produção deveria ter.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  // Fixa a raiz no diretório do projeto. Sem isso o Turbopack encontra o
  // package-lock.json solto em ~ e infere a home como raiz do workspace.
  turbopack: {
    root: __dirname,
  },

  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 só aceita qualidades listadas aqui; fora da lista, cai em 75.
    // 95 é a da foto do Sobre (faixa grande, o rosto aparece ampliado).
    qualities: [75, 95],
  },

  async redirects() {
    return [
      // O Sobre virou seção da home. 308 para que buscadores e links antigos passem a apontar para a âncora
      { source: "/sobre", destination: "/#sobre", permanent: true },
    ];
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Mídia do portfólio e da v3 é imutável: cache agressivo. Trocar um arquivo pede nome novo.
        source: "/:folder(video|work|v3)/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
