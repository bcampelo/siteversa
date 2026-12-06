import type { Metadata, Viewport } from "next";
import { Caveat, Source_Serif_4 } from "next/font/google";
import localFont from "next/font/local";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "@/components/v3/ink/ink.css";

import { Analytics } from "@/components/analytics/Analytics";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";
import { ConsentDefaultScript } from "@/components/analytics/ConsentDefaultScript";
import { WebVitals } from "@/components/analytics/WebVitals";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { PUBLIC_ENV } from "@/lib/env";
import { SITE } from "@/lib/site";

/* -------------------------------------------------------------------------
   Tipografia.
   Inter Tight (títulos), Geist e Geist Mono são locais, sem requisição a
   terceiros. Caveat (notas à mão) e Source Serif 4 (só dentro da peça do
   cliente Sampaio) vêm do next/font/google, que as baixa no build e as serve
   do próprio domínio: o visitante também não fala com o Google.
   ------------------------------------------------------------------------- */
const interTight = localFont({
  src: "../fonts/InterTight-Variable.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

const geistSans = localFont({
  src: "../fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

const geistMono = localFont({
  src: "../fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "monospace"],
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-serif",
  display: "swap",
  preload: false,
});

const TITLE = "Versa | Agência de marketing digital em Rio Branco, AC";
const DESCRIPTION =
  "Social media, tráfego pago, sites e software sob demanda para empresas de Rio Branco e do Acre, com conversa direta pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: `%s · ${SITE.name}`,
  },
  description: DESCRIPTION,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE.url,
    siteName: SITE.name,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Vazio desliga: `undefined` não gera a meta tag.
  verification: PUBLIC_ENV.gscVerification
    ? { google: PUBLIC_ENV.gscVerification }
    : undefined,
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#08070d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${SITE.url}/#negocio`,
  name: SITE.name,
  legalName: SITE.legalName,
  description: DESCRIPTION,
  url: SITE.url,
  image: `${SITE.url}/opengraph-image`,
  email: SITE.contact.email,
  telephone: `+${SITE.contact.whatsappNumber}`,
  foundingDate: SITE.founded,
  areaServed: [
    { "@type": "City", name: "Rio Branco" },
    { "@type": "AdministrativeArea", name: "Acre" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    addressCountry: SITE.country,
  },
  sameAs: [SITE.contact.instagram],
  knowsAbout: [
    "Social media",
    "Tráfego pago",
    "Meta Ads",
    "Google Ads",
    "Criação de sites",
    "Landing pages",
    "Software sob demanda",
    "Design gráfico",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços Versa",
    itemListElement: [
      "Social media",
      "Gestão de tráfego pago",
      "Sites e landing pages",
      "Software sob demanda",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      // O script inline abaixo grava `js` e `still` no <html> antes da primeira
      // pintura. O React precisa saber que essa diferença é intencional.
      suppressHydrationWarning
      className={`${interTight.variable} ${geistSans.variable} ${geistMono.variable} ${caveat.variable} ${sourceSerif.variable} antialiased`}
    >
      <head>
        <ConsentDefaultScript />
        {/*
          Marca `js` no <html> antes da primeira pintura. É o `js` que liga o
          estado inicial escondido das animações de tinta (ink.css): sem
          script, tudo aparece pronto. `?still` pede o estado final sem
          animação, o mesmo que prefers-reduced-motion, e serve para print.
          `abre` liga a abertura com o Hermes (hero/Abertura.tsx): só na home,
          sem âncora, uma vez por sessão. O voo tira a classe sozinho; os 8s daqui
          só valem se o script do voo nunca rodar.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var c=document.documentElement.classList;c.add("js");var s=location.search.indexOf("still")>-1;if(s)c.add("still");try{if(!s&&location.pathname==="/"&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("abertura")){sessionStorage.setItem("abertura","1");c.add("abre");setTimeout(function(){c.remove("abre")},8000)}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <MotionProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-chalk focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ink"
          >
            Ir para o conteúdo
          </a>

          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
        </MotionProvider>

        <Analytics />
        <WebVitals />
        {/* Medição da Vercel não usa cookie, então não depende do consentimento */}
        <VercelAnalytics />
        <SpeedInsights />
        <ConsentBanner />
      </body>
    </html>
  );
}
