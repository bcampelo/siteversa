/**
 * Toda a copy da home v3, letra por letra como na referência
 * (site-v3/referencia-desktop.html). Os componentes de seção só leem daqui,
 * nada de texto escrito direto no JSX.
 *
 * Os textos dentro das peças dos clientes (anúncios da TransLima, artes da Arasuper) são ilustrativos até o Breno
 * confirmar. Os `*Label` são descrições para leitor de tela dos palcos
 * desenhados, que ficam com aria-hidden por dentro.
 */

/** Título com um trecho sublinhado à caneta. */
export type UnderlinedTitle = {
  before: string;
  underlined: string;
  after?: string;
};

/** Citação em latim à mão, com a tradução e a fonte embaixo. */
export type HandQuote = { latin: string; translation: string };

export const CTA_LABEL = "Falar com a Versa";

/* ---------------------------------------------------------------- Hero -- */

export const HERO = {
  /** As duas primeiras linhas do título. A terceira vem de `lastLine`. */
  lines: ["Pior que falarem", "da sua empresa"],
  /** "é ninguém falar." com "ninguém" circulado à mão. */
  lastLine: { before: "é ", circled: "ninguém", after: " falar." },
  cite: "Oscar Wilde, O Retrato de Dorian Gray, 1890",
  lede: "Social media, tráfego pago, sites e software sob demanda para empresas de Rio Branco.",
  cta: CTA_LABEL,
  ctaNote: "a conversa é no WhatsApp",
  stageLabel:
    "Hermes de mármore falando num megafone, com as ondas de som desenhadas virando uma mensagem",
  hermesAlt: "Busto de mármore de Hermes falando num megafone",
  message: "Oi! Vi o anúncio de vocês.",
  note: "o anúncio certo vira cliente",
} as const;

/* ------------------------------------------------------------ Serviços -- */

export const SERVICOS = {
  quote: {
    latin: "esse est percipi",
    translation: "ser é ser percebido. George Berkeley, 1710",
  } satisfies HandQuote,
  title: {
    before: "Do primeiro post ao ",
    underlined: "primeiro cliente.",
  } satisfies UnderlinedTitle,
  lede: "Toda peça começa como rascunho. Aqui ele vira peça pronta na sua frente.",
  items: {
    social: {
      num: "01",
      title: "Social media",
      text: "Conteúdo com função antes da arte, para quem compra de você aqui.",
      stageLabel:
        "Perfil de Instagram simplificado com nove posts de clientes em grade, um deles destacado",
      tag: "cada post com uma função",
      handle: "@helloversa",
      bio: "Social media, tráfego e sites em Rio Branco, AC.",
      /** Artes reais do repositório (Arasuper, Lastro, TransLima). `destaque` é o post com a nota. */
      grade: [
        { src: "/v3/lastro/lastro-01.webp", alt: "Post da Lastro: duas carnes, as duas importam." },
        { src: "/v3/lastro/lastro-02.webp", alt: "Post da Lastro: olha o que tem no meio." },
        { src: "/v3/lastro/lastro-03.webp", alt: "Post da Lastro: o segredo faz barulho." },
        { src: "/v3/arasuper/instagram.webp", alt: "Post da Drogaria Arasuper: a farmácia está no Instagram." },
        { src: "/v3/lastro/lastro-04.webp", alt: "Post da Lastro: ainda bem que eu vim.", destaque: true },
        { src: "/v3/translima/reel-como-enviar.webp", alt: "Capa de Reel da TransLima: ainda não sabe como enviar?" },
        { src: "/v3/lastro/lastro-05.webp", alt: "Post da Lastro: só mais uma." },
        { src: "/v3/arasuper/story-branco.webp", alt: "Story da Drogaria Arasuper: quer receber nossas ofertas no WhatsApp?" },
        { src: "/v3/lastro/lastro-06.webp", alt: "Post da Lastro: pede o teu, a batata é nossa." },
      ],
    },
    trafego: {
      num: "02",
      title: "Tráfego pago",
      text: "Anúncio no Meta e no Google, com relatório todo mês e sem mexida diária.",
      stageLabel:
        "Painel de anúncios simplificado da TransLima Express com duas campanhas ativas, o resultado de cada uma e a linha do custo por seguidor caindo de R$ 5,47 para R$ 1,13",
      tag: "custo caindo mês a mês",
      painel: {
        conta: "TransLima Express",
        periodo: "12/nov a 5/dez",
        colunas: { campanha: "Campanha", resultado: "Resultado", custo: "Custo por resultado" },
        status: "Ativa",
        /** Os números vêm de CASES.translima.dados, pelo id da métrica. */
        linhas: [
          { nome: "Prospecção · perfil", resultado: "seguidores", custo: "custo-seguidor", unidade: "seguidores" },
          { nome: "Remarketing · WhatsApp", resultado: "conversas", custo: "custo-conversa", unidade: "conversas" },
        ],
        linha: { label: "Custo por seguidor", serie: "custo-seguidor", antesLabel: "antes", agoraLabel: "agora" },
      },
    },
    sites: {
      num: "03",
      title: "Sites, landing pages e software sob demanda",
      text: "Do site ao sistema sob medida, da ideia ao deploy. Software de ponta a ponta, feito para o processo da sua empresa.",
      stageLabel:
        "Caminho de ponta a ponta em três passos: a tela do site da Sampaio e Gonçalves, o código de uma rota de API e a linha de deploy com o domínio no ar",
      tag: "da ideia ao deploy",
      passos: ["Tela", "Código", "No ar"],
      tela: {
        src: "/v3/sampaio/site-hero.webp",
        alt: "Tela inicial do site da Sampaio e Gonçalves: advocacia de perto, em Sena Madureira e em todo o Acre.",
      },
      codigo: {
        arquivo: "app/api/lead/route.ts",
        /** Trecho simplificado da rota de captação de lead do próprio site. k = palavra-chave, s = texto, o = resto. */
        linhas: [
          [["o", "const schema = z.object({"]],
          [["o", "  nome: z."], ["k", "string"], ["o", "().min(2),"]],
          [["o", "  whatsapp: z."], ["k", "string"], ["o", "().min(8),"]],
          [["o", "});"]],
          [["o", ""]],
          [["k", "export async function "], ["o", "POST(req: Request) {"]],
          [["o", "  const corpo = "], ["k", "await "], ["o", "req.json();"]],
          [["o", "  const dados = schema.parse(corpo);"]],
          [["o", "  "], ["k", "await "], ["o", "salvarLead(dados);"]],
          [["o", "  "], ["k", "return "], ["o", "Response.json({ ok: "], ["s", "true"], ["o", " });"]],
          [["o", "}"]],
        ],
      },
      deploy: { status: "No ar", dominio: "sampaioegoncalves.com.br" },
    },
  },
} as const;

/* ----------------------------------------------------------- Trabalhos -- */

export const TRABALHOS = {
  title: {
    before: "Três clientes daqui, ",
    underlined: "três caras.",
  } satisfies UnderlinedTitle,
  lede: "Escritório, transportadora e farmácia de Rio Branco.",
} as const;

export const CASES = {
  sampaio: {
    name: "Sampaio & Gonçalves",
    description: "Social media e landing page do escritório.",
    url: "https://sampaioegoncalves.com.br",
    linkLabel: "Ver ao vivo",
    stageLabel:
      "Três telas do site do escritório Sampaio & Gonçalves, ao lado da estátua da Justiça",
    statueAlt: "Estátua da Justiça de mármore segurando a balança",
    /** Prints reais do site (968x885). `hero` é a tela principal; as outras abrem em leque. */
    screens: {
      hero: {
        src: "/v3/sampaio/site-hero.webp",
        alt: "Tela inicial do site: \"Advocacia de perto, em Sena Madureira e em todo o Acre\", com a foto dos dois sócios e o botão Fale com o escritório.",
      },
      socios: {
        src: "/v3/sampaio/site-socios.webp",
        alt: "Tela dos sócios: retratos do Dr. Gabriel Sampaio Gonçalves e do Dr. Elandio Chaves Sampaio Junior, com nome e registro na OAB.",
      },
      areas: {
        src: "/v3/sampaio/site-areas.webp",
        alt: "Tela das áreas de atuação: \"Em que podemos ajudar\", com a lista que começa em Direito Ambiental e Agrário.",
      },
    },
    note: "sério, sem juridiquês",
  },
  translima: {
    name: "TransLima Express",
    description:
      "Tráfego pago no Meta: o seguidor do anúncio saiu de R$ 5,47 para R$ 1,13.",
    stageLabel:
      "Painel do case da TransLima Express: seguidores vindos do anúncio, custo por seguidor e conversas no WhatsApp, antes e agora, ao lado das capas de dois Reels",
    statueAlt: "Atlas de mármore carregando uma caixa de papelão",
    note: "a carga é o cliente",
    /**
     * Números do relatório de fechamento (painel da Meta). Não arredondar nem
     * recalcular: o Breno assina o relatório. Outros blocos da home (painel
     * de anúncios de Serviços) leem daqui.
     */
    dados: {
      titulo: "Antes e agora",
      antesLabel: "antes",
      agoraLabel: "agora",
      metricas: [
        { id: "seguidores", label: "Seguidores vindos do anúncio", antes: 94, agora: 322, tipo: "int", delta: "3,4x" },
        { id: "custo-seguidor", label: "Custo por seguidor", antes: 5.47, agora: 1.13, tipo: "brl", delta: "79% mais barato", destaque: true },
        { id: "conversas", label: "Conversas no WhatsApp", antes: 22, agora: 29, tipo: "int", delta: "+32%" },
        { id: "custo-conversa", label: "Custo por conversa", antes: 6.0, agora: 4.45, tipo: "brl", delta: "26% mais barato" },
      ],
      investido: "R$ 363,47",
      fonte:
        "Fonte: relatório de fechamento, painel da Meta. 12/nov a 5/dez de 2026, contra 12/out a 11/nov. Investido no período: R$ 363,47.",
    },
    /** Capas dos dois Reels que mais renderam. Sem player: só imagem e número. */
    reels: {
      legenda: "visualizações no Instagram da TransLima",
      sufixo: "mil",
      itens: [
        {
          src: "/v3/translima/reel-como-enviar.webp",
          alt: "Capa do Reel \"Ainda não sabe como enviar pela Trans Lima?\", com uma atendente sorrindo na frente do balcão da loja.",
          views: 214,
        },
        {
          src: "/v3/translima/reel-jurua.webp",
          alt: "Capa do Reel \"De Rio Branco ao Juruá, a melhor é a Trans Lima\", com a atendente preenchendo uma etiqueta de encomenda.",
          views: 65,
          nota: "252 seguidores com este vídeo",
        },
      ],
    },
  },
  arasuper: {
    name: "Drogaria Arasuper",
    description: "Artes e conteúdo para a farmácia, nas cores da loja.",
    stageLabel:
      "Stories e display de balcão da Drogaria Arasuper passando em colunas, ao lado da Hígia de mármore",
    statueAlt:
      "Hígia de mármore, deusa da saúde, segurando um frasco de remédio",
    note: "o balcão de sempre, no feed",
    pause: "Pausar",
    resume: "Continuar",
    /**
     * Artes reais da farmácia (stories, status e o display de balcão com QR
     * codes). Cada coluna é repetida uma vez no DOM para o laço de 30s fechar
     * sem salto. As artes mantêm a proporção original; `marginTop` desloca a
     * coluna em px e `reverse` inverte o sentido.
     */
    columns: [
      {
        marginTop: 0,
        reverse: false,
        tiles: [
          { src: "/v3/arasuper/story-branco.webp", width: 480, height: 853, alt: "Story branco: quer receber nossas ofertas no WhatsApp?" },
          { src: "/v3/arasuper/balcao-loja.webp", width: 480, height: 322, alt: "Display de balcão com dois QR codes sobre o balcão da farmácia." },
          { src: "/v3/arasuper/instagram.webp", width: 480, height: 600, alt: "Arte: Drogaria Arasuper Betel está no Instagram, com QR code." },
        ],
      },
      {
        marginTop: -120,
        reverse: true,
        tiles: [
          { src: "/v3/arasuper/story-vermelho.webp", width: 480, height: 853, alt: "Story vermelho: quer receber nossas ofertas no WhatsApp?" },
          { src: "/v3/arasuper/balcao-arte.webp", width: 480, height: 342, alt: "Arte do display de balcão: grupo de ofertas e Instagram." },
          { src: "/v3/arasuper/status.webp", width: 480, height: 853, alt: "Status do WhatsApp: Drogaria Arasuper Betel está no Instagram." },
        ],
      },
      {
        marginTop: -60,
        reverse: false,
        tiles: [
          { src: "/v3/arasuper/balcao-mockup.webp", width: 480, height: 320, alt: "Mockup do display de balcão da Drogaria Arasuper." },
          { src: "/v3/arasuper/status.webp", width: 480, height: 853, alt: "Status do WhatsApp: Drogaria Arasuper Betel está no Instagram." },
          { src: "/v3/arasuper/story-branco.webp", width: 480, height: 853, alt: "Story branco: quer receber nossas ofertas no WhatsApp?" },
        ],
      },
    ],
  },
} as const;

/* --------------------------------------------------------- Mais peças -- */

/**
 * Seção depois dos cases: artes da Lastro e animações da Join Club.
 * Sem métrica, depoimento ou promessa de resultado (rodada 3, seção 2).
 * A legenda de cada arte repete o texto que está dentro da própria imagem.
 */
export const MAIS_PECAS = {
  title: "Mais peças.",
  lede: "Artes e animações de outros projetos.",
  lastro: {
    name: "Lastro",
    line: "Hamburgueria. Algumas artes.",
    label: "Artes da Lastro",
    prev: "Arte anterior",
    next: "Próxima arte",
    /** Rótulo dos pontos de navegação, com o número da arte. */
    goTo: "Ir para a arte",
    /** "Arte 2 de 6": nome de cada item para leitor de tela. */
    item: "Arte",
    of: "de",
    arts: [
      {
        src: "/v3/lastro/lastro-01.webp",
        caption: "Duas carnes. As duas importam.",
        alt: "Hambúrguer duplo com queijo e picles. Texto: Duas carnes. As duas importam.",
      },
      {
        src: "/v3/lastro/lastro-02.webp",
        caption: "Olha o que tem no meio.",
        alt: "Hambúrguer aberto em camadas sobre fundo amarelo. Texto: Olha o que tem no meio.",
      },
      {
        src: "/v3/lastro/lastro-03.webp",
        caption: "O segredo faz barulho.",
        alt: "Carne na chapa com espátula. Texto: O segredo faz barulho.",
      },
      {
        src: "/v3/lastro/lastro-04.webp",
        caption: "Ainda bem que eu vim.",
        alt: "Mulher sorrindo com um hambúrguer na mão. Texto: Ainda bem que eu vim.",
      },
      {
        src: "/v3/lastro/lastro-05.webp",
        caption: "Só mais uma.",
        alt: "Mão pegando uma batata frita. Texto: Só mais uma.",
      },
      {
        src: "/v3/lastro/lastro-06.webp",
        caption: "Pede o teu. A batata é nossa.",
        alt: "Amigos à mesa dividindo batatas. Texto: Pede o teu. A batata é nossa.",
      },
    ],
  },
  joinClub: {
    /** Vídeos mudos e em laço: o rótulo descreve o quadro para leitor de tela. */
    tv: {
      caption: "Join Club, animações para TV.",
      label: "Animação da Join Club para TV, em laço e sem som",
      webm: "/video/joinclub-tv.webm",
      mp4: "/video/joinclub-tv.mp4",
      poster: "/v3/joinclub-tv.webp",
      width: 1280,
      height: 720,
    },
    stories: {
      caption: "Join Club, stories.",
      label: "Animação da Join Club para stories, em laço e sem som",
      webm: "/video/joinclub-stories.webm",
      mp4: "/video/joinclub-stories.mp4",
      poster: "/v3/joinclub-stories.webp",
      width: 720,
      height: 1280,
    },
  },
} as const;

/* ------------------------------------------------ Roadmap (Como trabalhamos) -- */

/** Seis etapas desenhadas pela rolagem. A cópia aguarda confirmação do Breno. */
export const ROADMAP = {
  title: {
    before: "Do primeiro oi ao ",
    underlined: "relatório",
    after: " do mês.",
  } satisfies UnderlinedTitle,
  lede: "Seis etapas. Role a página e acompanhe a caneta.",
  handAlt: "Mão de mármore segurando uma caneta-tinteiro",
  steps: [
    {
      num: "01",
      title: "Conversa",
      text: "Você conta o que vende e para quem, no WhatsApp.",
    },
    {
      num: "02",
      title: "Diagnóstico",
      text: "Olho seu perfil, seus anúncios e a concorrência daqui.",
    },
    {
      num: "03",
      title: "Proposta",
      text: "Escopo, prazo e valor por escrito. Sem fidelidade.",
    },
    {
      num: "04",
      title: "Rascunho",
      text: "Estratégia e primeiras peças. Você aprova antes de ir ao ar.",
    },
    {
      num: "05",
      title: "No ar",
      text: "Post publicado, campanha rodando, página online.",
    },
    {
      num: "06",
      title: "Medição",
      text: "Relatório todo mês e ajuste do que não rendeu.",
    },
  ],
  back: "e volta para a conversa",
} as const;

/* ---------------------------------------------------------- Fechamento -- */

export const FECHAMENTO = {
  quote: {
    latin: "exegi monumentum aere perennius",
    translation:
      "ergui um monumento mais duradouro que o bronze. Horácio, Odes III.30",
  } satisfies HandQuote,
  /** Duas linhas, com quebra entre elas. */
  title: ["Me conta o que", "você vende."],
  text: "Quem responde a mensagem é quem vai fazer o trabalho.",
  cta: CTA_LABEL,
  /** O busto é decorativo: alt vazio. */
  bustAlt: "",
  /** A assinatura é link para a seção Sobre da home: "Breno" e, embaixo, o convite. */
  sign: {
    name: "Breno",
    link: "Conheça quem faz o trabalho",
    href: "/#sobre",
  },
} as const;

/* ---------------------------------------------------------------- Sobre -- */

export const SOBRE = {
  quote: {
    latin: "nosce te ipsum",
    translation: "conhece a ti mesmo. Inscrição do templo de Delfos",
  } satisfies HandQuote,
  /** Duas linhas, com quebra entre elas. */
  title: ["Breno", "Campelo"],
  role: "Fundador da Versa, Rio Branco",
  portraitAlt:
    "Breno Campelo, fundador da Versa, palestrando com microfone e notebook diante de uma parede com projeção",
  /** Notas à mão no retrato. A segunda tem duas linhas. */
  notes: {
    who: "quem atende é quem faz",
    both: ["código e campanha", "na mesma cabeça"],
  },
  bio: {
    title: {
      before: "Programo o site e cuido do ",
      underlined: "anúncio",
      after: " que leva gente até ele.",
    } satisfies UnderlinedTitle,
    text: "Por isso a Versa é pequena de propósito. A estratégia, a peça e o código passam pela mesma mesa.",
    /** `num` é o algarismo romano escrito à mão. */
    items: [
      {
        num: "i",
        title: "Desenvolvedor full stack",
        text: "Formado pelo Web Academy, programa de formação com a Motorola.",
      },
      {
        num: "ii",
        title: "Sistemas de Informação",
        text: "Graduando na UFAC, em Rio Branco.",
      },
      {
        num: "iii",
        title: "Marketing e tráfego pago",
        text: "Cerca de 4 anos na área, com diversos projetos já produzidos.",
      },
      {
        num: "iv",
        title: "Clientes daqui",
        // A Sabor Acreano depende da confirmação do Breno (spec 2.3). Se ele disser não, sai daqui.
        text: "Sampaio & Gonçalves, TransLima Express, Drogaria Arasuper e Sabor Acreano.",
      },
    ],
  },
} as const;

/* -------------------------------------------------------------- Rodapé -- */

export const RODAPE = {
  /** Mesmos links da referência. O primeiro grupo é o que ela mostra. */
  links: [
    { label: "Serviços", href: "/#servicos" },
    { label: "Trabalhos", href: "/#trabalhos" },
    { label: "Como trabalhamos", href: "/#como" },
    { label: "Sobre", href: "/#sobre" },
  ],
  instagram: "Instagram",
  /** Rotas fora da home, que continuam acessíveis pelo rodapé. */
  more: [
    { label: "Todos os serviços", href: "/servicos" },
    { label: "Diagnóstico gratuito", href: "/diagnostico" },
    { label: "Ferramentas", href: "/ferramentas" },
    { label: "Privacidade e dados", href: "/privacidade" },
  ],
  copyright: "Versa",
} as const;

/* ----------------------------------------------------------- 404 e OG -- */

/** Única copy nova do projeto, aprovada no plano (seção 6.3). */
export const NOT_FOUND = {
  title: "Essa página não chegou.",
  text: "O endereço mudou ou nunca existiu.",
  button: "Voltar ao início",
  note: "a carga é o cliente, a página não",
  statueAlt: "Atlas de mármore carregando uma caixa de papelão",
} as const;
