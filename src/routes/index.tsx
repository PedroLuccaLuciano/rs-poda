import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer, ChamadaFinal } from "@/components/Footer";
import { BarraFixa } from "@/components/BarraFixa";
import { WhatsAppButton, WhatsAppLink } from "@/components/WhatsAppButton";
import { PhoneLink } from "@/components/PhoneLink";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { ReguaAltura } from "@/components/ReguaAltura";
import { ClientesGrid } from "@/components/ClientesGrid";
import { Pend } from "@/components/Pend";
import { Picture, imageSrcSet } from "@/components/Picture";
import { initAnalytics } from "@/lib/analytics";
import { MENSAGENS, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { COMPANY, CIDADES, MOSTRAR_BOM_JESUS } from "@/lib/company";
import { fatoresPrecoHome } from "@/lib/conteudo";
import type { ImageName } from "@/lib/images.gen";
import { Check, ChevronRight, ClipboardCheck, Leaf, MapPin, Minus, Plus, Ruler, Truck } from "lucide-react";

const SITE = "https://rspoda.com.br";
const TITULO = "Poda e Remoção de Árvores em Joinville e Araquari | RS Poda";
const OG_IMG = `${SITE}/images/og-rs-poda.jpg`;

/* ---------- Perguntas frequentes (mesma lista para a tela e para o schema) ---------- */
type Faq = { q: string; a: string; schemaA?: string | null };
const faq: Faq[] = [
  {
    q: "Quanto custa podar ou remover uma árvore em Joinville?",
    a: "O valor sai por orçamento, a partir de uma foto da árvore e do endereço, pelo WhatsApp. Ele muda com a altura, o acesso, o risco ao redor (telhado, muro, carro), a quantidade de árvores e o volume de resíduos. O orçamento é sem compromisso.",
  },
  {
    q: "Até que altura vocês fazem poda?",
    a: "Até 30 metros, com caminhão munck, cesto aéreo e escalada. O método depende do acesso e do risco ao redor. Árvore muito alta ou em lugar difícil pode pedir uma visita técnica antes do orçamento.",
  },
  {
    q: "Precisa de autorização para cortar árvore em Joinville?",
    a: "Muitas vezes sim. Depende da espécie, do porte e de onde a árvore está: dentro do terreno, na calçada ou perto de área de preservação. Quem autoriza é a SAMA, a secretaria de meio ambiente da prefeitura. Na avaliação dizemos se a sua árvore precisa e só cortamos com a autorização, quando ela for exigida.",
  },
  {
    q: "A limpeza e o descarte estão incluídos?",
    a: "A limpeza da área faz parte do serviço: recolhemos galhos e resíduos e entregamos o local organizado. O descarte é definido no orçamento, conforme o volume de material e a distância do destino.",
  },
  {
    q: "Vocês fazem poda perto da rede elétrica?",
    a: "Sim. Fazemos o serviço perto da rede com a área isolada, equipe com EPIs e descida controlada dos galhos. Mande uma foto e o endereço pelo WhatsApp para avaliarmos o caso.",
  },
  {
    q: "A equipe tem NR-35 e ART?",
    a: "A equipe de poda tem NR-35, o treinamento de trabalho em altura, e faz ART quando o serviço pede.",
  },
  {
    q: "Atendem árvore caída ou com risco de cair?",
    a: `Atendemos emergência quando necessário. Ligue para ${WHATSAPP_DISPLAY}. O horário normal é de segunda a sábado, das 7h às 21h. Se puder, mande também uma foto e o endereço pelo WhatsApp.`,
  },
  {
    q: "Atendem condomínio, empresa e indústria?",
    a: `Sim. Atendemos casas, condomínios, comércios, indústrias e áreas rurais. Entre os clientes estão Essencis Catarinense, Laureano, Arca da Aliança, Naval Sul, TRG, Farm Hill${MOSTRAR_BOM_JESUS ? " e Bom Jesus/IELUSC" : ""}.`,
    schemaA: "Sim. Atendemos casas, condomínios, comércios, indústrias e áreas rurais.",
  },
];

function faqSchema() {
  return faq
    .filter((f) => f.schemaA !== null)
    .map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.schemaA ?? f.a },
    }));
}

const schemaGraph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE}/#empresa`,
      name: "RS Poda",
      description:
        "Empresa de poda de árvores, remoção de árvores, poda e remoção de palmeiras e roçada de terreno em Joinville, Araquari e região, com equipe própria, caminhão munck e cesto aéreo.",
      url: `${SITE}/`,
      logo: `${SITE}/images/logo-rs.png`,
      image: `${SITE}/images/opt/munck6-p45-899.webp`,
      telephone: "+5547999439286",
      email: COMPANY.email,
      taxID: COMPANY.cnpj,
      priceRange: "Sob orçamento",
      // Endereço confirmado pelo Pedro (#9). Sem coordenadas.
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY.street,
        addressLocality: "Joinville",
        addressRegion: "SC",
        postalCode: COMPANY.postalCode,
        addressCountry: "BR",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "07:00",
          closes: "21:00",
        },
      ],
      areaServed: CIDADES.map((c) => ({ "@type": "City", name: c })),
      knowsAbout: [
        "poda de árvores",
        "remoção de árvores",
        "poda de palmeiras",
        "roçada de terreno",
        "trabalho em altura com cesto aéreo",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+5547999439286",
        contactType: "orçamentos",
        areaServed: "BR-SC",
        availableLanguage: "pt-BR",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços da RS Poda",
        itemListElement: [
          "poda-de-arvores",
          "remocao-de-arvores",
          "poda-e-remocao-de-palmeiras",
          "rocada-e-limpeza-de-terreno",
        ].map((p) => ({ "@type": "Offer", itemOffered: { "@id": `${SITE}/${p}#servico` } })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#site`,
      url: `${SITE}/`,
      name: "RS Poda",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE}/#empresa` },
    },
    { "@type": "FAQPage", "@id": `${SITE}/#faq`, mainEntity: faqSchema() },
  ],
});

const SIZES_TOPO = "(min-width: 1024px) 440px, calc(100vw - 40px)";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      {
        name: "description",
        content:
          "Poda e remoção de árvores em Joinville e Araquari, em altura e perto da rede elétrica. Roçada de terreno. Orçamento grátis pelo WhatsApp, com foto.",
      },
      { property: "og:title", content: TITULO },
      {
        property: "og:description",
        content:
          "Equipe própria, munck, cesto aéreo e escalada, até 30 metros de altura. Mande uma foto da árvore no WhatsApp e peça o orçamento.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "RS Poda" },
      { property: "og:image", content: OG_IMG },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Funcionário da RS Poda no cesto do munck podando uma araucária ao lado da fiação",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMG },
    ],
    links: [
      { rel: "canonical", href: `${SITE}/` },
      {
        rel: "preload",
        as: "image",
        imageSrcSet: imageSrcSet("munck6", "p45"),
        imageSizes: SIZES_TOPO,
        fetchPriority: "high",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(schemaGraph()) }],
  }),
  component: Index,
});

/* ---------- Conteúdo ---------- */

const fatos: { icon: typeof Ruler; titulo: string; linha: string }[] = [
  { icon: Ruler, titulo: "Até 30 m de altura", linha: "Munck, cesto e escalada" },
  { icon: Truck, titulo: "Munck próprio", linha: "Caminhão e cesto da empresa" },
  { icon: Leaf, titulo: "Limpeza inclusa", linha: "Local entregue limpo" },
  { icon: ClipboardCheck, titulo: "Visita técnica", linha: "Quando o caso pede" },
];

const servicosGrandes: {
  imagem: ImageName;
  alt: string;
  titulo: string;
  foco: string;
  paraQuem: string;
  inclui: string[];
  link: string;
  to: "/poda-de-arvores" | "/remocao-de-arvores";
}[] = [
  {
    imagem: "poda-altura",
    alt: "Caminhão com munck em terreno, com lona preta no chão para recolher o material",
    titulo: "Poda de árvores",
    foco: "object-[50%_30%]",
    paraQuem: "Galho sobre telhado, muro ou carro; copa alta",
    inclui: ["Avaliação da árvore e do acesso", "Área isolada", "Descida controlada dos galhos", "Limpeza do local"],
    link: "Ver poda de árvores",
    to: "/poda-de-arvores",
  },
  {
    imagem: "munck5",
    alt: "Cesto do munck na copa de uma árvore alta, com caminhão ao lado",
    titulo: "Remoção de árvores",
    foco: "object-[50%_25%]",
    paraQuem: "Árvore doente, morta, inclinada, caída ou em obra",
    inclui: ["Corte em partes", "Munck para descer os troncos", "Retirada de galhos e troncos"],
    link: "Ver remoção de árvores",
    to: "/remocao-de-arvores",
  },
];

const servicosCompactos: {
  imagem: ImageName;
  alt: string;
  titulo: string;
  paraQuem: string;
  to: "/poda-e-remocao-de-palmeiras" | "/rocada-e-limpeza-de-terreno";
}[] = [
  {
    imagem: "palmeiras-munck",
    alt: "Lança do munck ao lado de palmeiras altas e prédios",
    titulo: "Poda e remoção de palmeiras",
    paraQuem: "Palmeira alta com folha seca e cacho prestes a cair",
    to: "/poda-e-remocao-de-palmeiras",
  },
  {
    imagem: "terreno-limpo",
    alt: "Terreno roçado e limpo, com casas ao fundo",
    titulo: "Roçada e limpeza de terreno",
    paraQuem: "Lotes, chácaras, condomínios e áreas industriais",
    to: "/rocada-e-limpeza-de-terreno",
  },
];

const jeitos = [
  { t: "Cesto aéreo no munck", d: "Leva o profissional até a copa, onde o caminhão alcança" },
  { t: "Munck com garra", d: "Segura cada parte do tronco enquanto é cortada e desce" },
  { t: "Escalada com corda e cinto", d: "Para onde o caminhão não chega, como quintal e fundo de lote" },
];

const passos: { t: string; d: string }[] = [
  {
    t: "Você manda a foto",
    d: `Foto da árvore ou do terreno, o endereço e o dia que prefere, no WhatsApp ${WHATSAPP_DISPLAY}.`,
  },
  {
    t: "Passamos o valor",
    d: "Pela foto, na maioria dos casos. Se a árvore está perto de telhado ou rede, ou o acesso é difícil, marcamos visita técnica.",
  },
  {
    t: "A equipe faz o serviço",
    d: "Área isolada e sinalizada, equipe com EPIs, galhos descidos de forma controlada com munck, cesto ou escalada.",
  },
  {
    t: "Entregamos o local limpo",
    d: "Recolhemos galhos, troncos e resíduos. O descarte é combinado no orçamento.",
  },
];


const galeria: GalleryItem[] = [
  { image: "munck1", alt: "Cesto aéreo cortando palmeiras, com o caminhão ao fundo", legenda: "Poda de palmeiras com cesto aéreo" },
  {
    image: "poda-fiacao",
    alt: "Munck retirando a copa de uma árvore sobre um muro, com fios ao redor",
    legenda: "Poda de copa ao lado da fiação",
  },
  {
    image: "palmeira-caminhao",
    alt: "Caminhão com munck na rua e palmeiras altas",
    legenda: "Palmeiras altas podadas com munck",
  },
  {
    image: "munck3",
    alt: "Cesto sobre palmeiras ao lado de muro e casas",
    legenda: "Poda de palmeiras com cesto sobre o muro",
  },
  {
    image: "palmeira-folhas",
    alt: "Caminhão com munck na calçada e folhas de palmeira no chão",
    legenda: "Limpeza de palmeira, folhas recolhidas",
    grupo: "so-celular",
  },
  {
    image: "cesto-arvore-predio",
    alt: "Cesto elevador com um operador junto à copa de uma árvore, ao lado de um prédio numa rua arborizada",
    legenda: "Cesto elevador junto à copa da árvore",
    grupo: "so-celular",
  },
  {
    image: "munck4",
    alt: "Caminhão com guindaste ao lado de palmeiras altas, com prédio ao fundo",
    legenda: "Munck e palmeiras altas, prédio ao fundo",
    wide: true,
    grupo: "so-computador",
  },
];

/* ---------- Página ---------- */

const NO_CELULAR = "(max-width: 1023px)";

function Index() {
  const fatoresRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    initAnalytics();
    // "O que muda o preço" vem aberto no HTML (sem JS tudo aparece); fecha só abaixo de 1024 px.
    if (window.matchMedia(NO_CELULAR).matches && fatoresRef.current) fatoresRef.current.open = false;
  }, []);
  // No computador a lista é fixa: o clique (ou Enter) no título não fecha.
  const travaNoComputador = (e: React.MouseEvent) => {
    if (!window.matchMedia(NO_CELULAR).matches && (e.target as HTMLElement).closest("summary")) e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-background pb-[88px] md:pb-0">
      <Header />
      <BarraFixa />

      <main>
        {/* 1. TOPO */}
        <section id="topo" className="on-copa bg-copa text-white">
          <div className="wrap grid gap-x-12 pb-12 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
            <div className="lg:col-span-7">
              <p className="text-[15px] text-white/80">
                <span className="whitespace-nowrap">Joinville, Araquari e região</span>
                <span className="hidden min-[400px]:inline"> · </span>
                <span className="block whitespace-nowrap min-[400px]:inline">seg a sáb, 7h às 21h</span>
              </p>
              <h1 className="t-h1 mt-3 text-white">Poda e remoção de árvores em Joinville e Araquari</h1>
              <p className="mt-4 max-w-[34rem] text-[17px] text-white/90 lg:text-[18px]">
                Casas, condomínios e empresas. Na maioria dos casos o valor sai pela foto; se precisar, marcamos
                visita.
              </p>
              <div className="mt-7 flex flex-col items-stretch gap-1 sm:items-start">
                <WhatsAppButton id="cta-topo" location="hero" message={MENSAGENS.geral} className="sm:w-auto">
                  Mandar foto da árvore no WhatsApp
                </WhatsAppButton>
                <PhoneLink location="hero_ligar" className="mt-1 text-[17px]" />
                <p className="text-[15px] text-white/80">Árvore caída ou na fiação? Ligue agora.</p>
              </div>
            </div>

            <div className="mt-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0">
              <Picture
                name="munck6"
                variant="p45"
                sizes={SIZES_TOPO}
                alt="Funcionário da RS Poda no cesto do munck podando uma araucária ao lado da fiação"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <Pend n="28">cidade da foto</Pend>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/15 pt-8 lg:col-span-7 lg:mt-12">
              {fatos.map((f) => (
                <li key={f.titulo} className="flex gap-3">
                  <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-broto" strokeWidth={1.75} />
                  <div>
                    <p className="text-[17px] font-semibold leading-snug text-white">{f.titulo}</p>
                    <p className="text-[14px] leading-snug text-white/75">{f.linha}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Pend n="27">os 4 fatos</Pend>
          </div>
        </section>

        {/* 2. QUEM É + CLIENTES */}
        <section id="clientes" className="sec bg-white">
          <div className="wrap">
            <h2 className="t-h2 max-w-[22ch]">Empresas que já contrataram a RS Poda</h2>
            <div className="mt-8">
              <ClientesGrid />
            </div>

            <div className="mt-12 grid gap-x-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="t-h3">Quem é a RS Poda</h3>
                <p className="mt-3 max-w-[65ch]">
                  A RS Poda é uma empresa de poda e remoção de árvores de Joinville (SC), CNPJ {COMPANY.cnpj}.
                  Atende Joinville, Araquari e mais 12 cidades, com equipe própria e munck. É a mesma empresa da RS
                  Munck.
                  <Pend n="4">14 cidades</Pend>
                  <Pend n="20">domínio do RS Munck</Pend>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SERVIÇOS */}
        <section id="servicos" className="sec bg-seiva">
          <div className="wrap">
            <h2 className="t-h2 max-w-[24ch]">Poda, remoção e roçada em Joinville e Araquari</h2>

            <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-8">
              {servicosGrandes.map((s) => (
                <article key={s.titulo} className="group">
                  <Link to={s.to} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-xl">
                    <Picture
                      name={s.imagem}
                      variant="p45"
                      sizes="(min-width: 1024px) 568px, calc(100vw - 40px)"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`aspect-[16/10] w-full object-cover ${s.foco} transition-transform duration-500 motion-reduce:transition-none sm:aspect-[4/3] lg:aspect-[4/5] lg:group-hover:scale-[1.03]`}
                    />
                  </Link>
                  <h3 className="t-h3 mt-5">{s.titulo}</h3>
                  <p className="mt-2">{s.paraQuem}</p>
                  <ul className="mt-3 space-y-1.5">
                    {s.inclui.map((i) => (
                      <li key={i} className="flex gap-2.5 text-[16px]">
                        <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-folha-texto" strokeWidth={2} />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <Link to={s.to} className="link-acao mt-3 inline-flex min-h-11 items-center">
                    {s.link}
                  </Link>
                </article>
              ))}
            </div>

            <ul className="mt-10 grid gap-3 border-t border-border pt-6 lg:grid-cols-2 lg:gap-8">
              {servicosCompactos.map((s) => (
                <li key={s.titulo}>
                  <Link
                    to={s.to}
                    className="group flex min-h-24 items-center gap-4 rounded-xl py-2 transition-colors hover:bg-white lg:gap-5 lg:p-2"
                  >
                    <Picture
                      name={s.imagem}
                      variant="mini"
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                      className="size-[88px] shrink-0 rounded-xl object-cover lg:size-[120px]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="t-h3 block">{s.titulo}</span>
                      <span className="mt-1 block text-[16px] leading-snug text-muted-foreground">{s.paraQuem}</span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-5 shrink-0 text-folha-texto transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[16px]">
              Precisa cortar árvore em Joinville?{" "}
              <Link to="/autorizacao-para-corte-de-arvore" className="link-acao">
                Veja se precisa de autorização da SAMA
              </Link>
              . Veja também as{" "}
              <Link to="/regiao-atendida" className="link-acao -my-3 inline-block py-3">
                cidades atendidas
              </Link>
              .
            </p>
          </div>
        </section>

        {/* 4. RÉGUA DE ALTURA */}
        <section id="altura" className="on-copa sec bg-copa text-white">
          <div className="wrap grid gap-y-6 lg:grid-cols-12 lg:content-center lg:gap-x-12">
            <div className="lg:col-span-5 lg:self-end">
              <h2 className="t-h2 max-w-[18ch]">Sua árvore é alta demais para podar?</h2>
              <p
                aria-hidden="true"
                className="mt-4 font-display text-[72px] font-extrabold leading-[0.9] tracking-tight text-white lg:text-[120px]"
              >
                30 m
              </p>
              <p className="mt-5 max-w-[34rem] text-white/90">
                Fazemos poda e remoção com o jeito certo para cada acesso. Se precisar, marcamos visita técnica antes
                do valor.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
              <ReguaAltura />
              <p className="t-apoio mt-2 !text-[14px]">Alturas de referência, aproximadas.</p>
            </div>
            <div className="lg:col-span-5 lg:self-start">
              <ul className="space-y-4">
                {jeitos.map((j) => (
                  <li key={j.t} className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-broto" strokeWidth={2} />
                    <div>
                      <p className="text-[17px] font-semibold leading-snug">{j.t}</p>
                      <p className="text-[15px] leading-snug text-white/75">{j.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Pend n="27">os 3 jeitos</Pend>
              <div className="mt-4">
                <WhatsAppLink location="altura" message={MENSAGENS.poda} />
              </div>
            </div>
          </div>
        </section>

        {/* 5. DO WHATSAPP AO TERRENO LIMPO */}
        <section id="por-que" className="sec bg-white">
          <div className="wrap">
            <h2 className="t-h2 max-w-[22ch]">Do WhatsApp ao terreno limpo, em 4 passos</h2>
            <ol className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-4 lg:gap-6">
              {passos.map((p, i) => (
                <li key={p.t} className="relative flex gap-4 lg:block">
                  <div className="flex shrink-0 flex-col items-center lg:mb-4 lg:flex-row lg:items-start">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-marinho bg-white font-display text-[18px] font-bold text-marinho">
                      {i + 1}
                    </span>
                    {i < passos.length - 1 && (
                      <span aria-hidden="true" className="mt-1 w-px flex-1 bg-border lg:ml-2 lg:mt-0 lg:h-px lg:w-full" />
                    )}
                  </div>
                  <div className="min-w-0 pb-2 lg:pb-0">
                    <h3 className="t-h3 !text-[20px]">{p.t}</h3>
                    <p className="mt-1.5 text-[16px] leading-snug text-foreground/85">{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-10 flex gap-2.5 text-[16px]">
              <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-folha-texto" strokeWidth={2} />
              <span>
                EPIs completos em toda a equipe · NR-35 e ART quando o serviço pede · motosserras STIHL profissionais
                <Pend n="23" />
              </span>
            </p>
          </div>
        </section>

        {/* 6. QUANTO CUSTA */}
        <section id="quanto-custa" className="sec bg-seiva">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="t-h2">Quanto custa podar ou remover árvore?</h2>
              <p className="mt-4">
                O valor sai por orçamento, porque cada árvore é diferente. Mande a foto e o endereço no WhatsApp:
                pela foto passamos o valor ou marcamos visita. Sem compromisso.
              </p>
              <div className="mt-4">
                <WhatsAppLink location="quanto_custa" message={MENSAGENS.geral} />
              </div>
            </div>
            <div className="lg:col-span-7">
              <details ref={fatoresRef} open className="faq group max-lg:border-b max-lg:border-border" onClick={travaNoComputador}>
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 border-t border-border py-3 text-left text-[17px] font-semibold text-marinho lg:pointer-events-none lg:cursor-default">
                  O que muda o preço
                  <Plus aria-hidden="true" className="faq-mais size-5 shrink-0 lg:hidden" />
                  <Minus aria-hidden="true" className="faq-menos size-5 shrink-0 lg:hidden" />
                </summary>
              <dl className="grid gap-x-8 sm:grid-cols-2">
                {fatoresPrecoHome.map((f) => (
                  <div key={f.t} className="border-t border-border py-4 first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
                    <dt className="text-[17px] font-semibold text-foreground">{f.t}</dt>
                    <dd className="mt-1 text-[16px] leading-snug text-muted-foreground">{f.d}</dd>
                  </div>
                ))}
              </dl>
              </details>
              <Pend n="11">descarte incluso ou à parte</Pend>
              <Pend n="3">mínimo de horas</Pend>
            </div>
          </div>
        </section>

        {/* 7. TRABALHOS FEITOS */}
        <section id="trabalhos" className="sec bg-white">
          <div className="wrap">
            <h2 className="t-h2 mb-8 max-w-[22ch] lg:mb-12">Serviços feitos pela equipe</h2>
            <Gallery items={galeria} maisCelular={2} />
            <Pend n="28">cidade em cada legenda</Pend>
          </div>
        </section>

        {/* 8. ONDE ATENDEMOS */}
        <section id="area" className="sec bg-seiva">
          <div className="wrap">
            <div className="max-w-3xl">
              <h2 className="t-h2">Cidades onde a RS Poda atende</h2>
              <p className="mt-4">A equipe sai de Joinville e atende estas 14 cidades.</p>
              <p className="mt-2 text-[17px] font-semibold text-foreground">
                <MapPin aria-hidden="true" className="mr-1.5 inline size-4 align-[-2px] text-folha-texto" />
                Base em Joinville: {COMPANY.street}, {COMPANY.postalCode}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {CIDADES.map((c) => (
                  <li
                    key={c}
                    className="inline-flex h-9 items-center rounded-md border border-border bg-white px-3 text-[15px] font-medium"
                  >
                    {c}
                  </li>
                ))}
              </ul>
              <p className="t-apoio mt-4">Outras cidades de Santa Catarina: orçamento com visita ao local.</p>
              <p className="mt-4 text-[16px]">
                <Link to="/regiao-atendida" className="link-acao inline-flex min-h-11 items-center">
                  Ver a página de cidades atendidas
                </Link>
              </p>
              <Pend n="4">14 cidades e deslocamento</Pend>
            </div>
          </div>
        </section>

        {/* 9. DÚVIDAS */}
        <section id="faq" className="sec bg-white">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
            <h2 className="t-h2 lg:col-span-4">Dúvidas frequentes</h2>
            <div className="lg:col-span-8">
              {faq.map((f) => (
                <details key={f.q} className="faq group border-t border-border last:border-b">
                  <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 text-left text-[18px] font-semibold text-marinho transition-colors hover:text-folha-texto">
                    {f.q}
                    <Plus aria-hidden="true" className="faq-mais size-5 shrink-0" />
                    <Minus aria-hidden="true" className="faq-menos size-5 shrink-0" />
                  </summary>
                  <p className="max-w-[65ch] pb-5 text-[16px] leading-relaxed text-foreground/90">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 10. CHAMADA FINAL */}
        <ChamadaFinal />
      </main>

      <Footer />
    </div>
  );
}
