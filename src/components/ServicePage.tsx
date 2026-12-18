import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer, ChamadaFinal } from "@/components/Footer";
import { BarraFixa } from "@/components/BarraFixa";
import { WhatsAppButton, WhatsAppLink } from "@/components/WhatsAppButton";
import { PhoneLink } from "@/components/PhoneLink";
import { FotosServico } from "@/components/FotosServico";
import { Picture, imageSrcSet } from "@/components/Picture";
import type { ImageName } from "@/lib/images.gen";
import { initAnalytics } from "@/lib/analytics";
import { COMPANY, CIDADES } from "@/lib/company";
import { FOTOS } from "@/lib/fotos";
import { fatoresPreco } from "@/lib/conteudo";
import { MENSAGENS, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const SITE = "https://rspoda.com.br";
const OG_IMG = `${SITE}/images/og-rs-poda.jpg`;
const SIZES_TOPO = "(min-width: 1024px) 440px, calc(100vw - 40px)";

export type Duvida = { q: string; a: string };

export const SERVICOS_LINKS = [
  { to: "/poda-de-arvores", label: "Poda de árvores" },
  { to: "/remocao-de-arvores", label: "Remoção de árvores" },
  { to: "/poda-e-remocao-de-palmeiras", label: "Poda e remoção de palmeiras" },
  { to: "/rocada-e-limpeza-de-terreno", label: "Roçada e limpeza de terreno" },
  { to: "/autorizacao-para-corte-de-arvore", label: "Autorização para corte" },
  { to: "/regiao-atendida", label: "Cidades atendidas" },
] as const;

/** Respostas comuns às páginas de serviço (textos.md 2.7). */
export const DUVIDAS_GERAIS: Duvida[] = [
  {
    q: "Como pedir orçamento?",
    a: `Mande uma foto da árvore ou do terreno e o endereço pelo WhatsApp ${WHATSAPP_DISPLAY}. Pela foto passamos o valor; quando o caso pede, fazemos uma visita técnica antes.`,
  },
  {
    q: "O orçamento tem custo?",
    a: "Não. O orçamento é sem compromisso.",
  },
  {
    q: "Qual o horário de atendimento?",
    a: `${COMPANY.hours}. Mande a foto e o endereço pelo WhatsApp ou ligue para ${WHATSAPP_DISPLAY}.`,
  },
  {
    q: "Atendem emergência?",
    a: `Sim, quando necessário, como árvore caída ou com risco de queda. O horário normal é segunda a sábado, das 7h às 21h. Em emergência, ligue para ${WHATSAPP_DISPLAY}.`,
  },
  {
    q: "Quais cidades vocês atendem?",
    a: `${CIDADES.join(", ")}. Demais cidades de Santa Catarina sob orçamento, com visita ao local.`,
  },
];

/** Título, descrição, canonical e dados estruturados (Service + BreadcrumbList + FAQPage). */
export function servicePageHead(opts: {
  path: string;
  title: string;
  description: string;
  /** Nome curto da página/serviço (para o breadcrumb e o schema). */
  serviceName: string;
  serviceDescription?: string;
  /** Sem schema Service (ex.: página de região). */
  semService?: boolean;
  duvidas: Duvida[];
  preload?: ImageName;
}) {
  const url = `${SITE}${opts.path}`;
  const graph: object[] = [];
  if (!opts.semService) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#servico`,
      name: opts.serviceName,
      serviceType: opts.serviceName,
      description: opts.serviceDescription ?? opts.description,
      url,
      provider: { "@id": `${SITE}/#empresa` },
      areaServed: [
        { "@type": "City", name: "Joinville" },
        { "@type": "City", name: "Araquari" },
      ],
      audience: {
        "@type": "Audience",
        audienceType: "Residências, condomínios, comércios, indústrias e áreas rurais",
      },
      termsOfService: "Orçamento sem compromisso, a partir de uma foto enviada pelo WhatsApp.",
    });
  }
  graph.push(
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: opts.serviceName, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: opts.duvidas.map((d) => ({
        "@type": "Question",
        name: d.q,
        acceptedAnswer: { "@type": "Answer", text: d.a },
      })),
    },
  );
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "RS Poda" },
      { property: "og:image", content: OG_IMG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMG },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(opts.preload
        ? [
            {
              rel: "preload",
              as: "image",
              imageSrcSet: imageSrcSet(opts.preload, "p45"),
              imageSizes: SIZES_TOPO,
              fetchPriority: "high" as const,
            },
          ]
        : []),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      },
    ],
  };
}

type Props = {
  slug: string;
  path: string;
  /** Texto do botão amarelo (verbo "Mandar foto"). */
  botao?: string;
  message?: string;
  hero?: { image: ImageName; alt: string };
  h1: string;
  intro: string;
  /** Resposta direta e explicações: um bloco por H2. */
  blocos: { title: string; body: ReactNode }[];
  /** Lista ✓ "o que está incluso" (opcional). */
  inclui?: { title: string; itens: string[] };
  usosTitle: string;
  usos: { title: string; text: string }[];
  /** Título do bloco de preço; sem ele o bloco não aparece. */
  precoTitle?: string;
  /** Mostrar o aviso da SAMA (não faz sentido na própria página da SAMA). */
  mostraSama?: boolean;
  /** Foto de apoio (depois do 1º bloco no celular; no topo da coluna da direita no computador). */
  apoio?: ImageName;
  /** Fotos do próprio serviço (seção some se vazio). Nunca repetir foto já usada na página. */
  fotos?: ImageName[];
  duvidasTitle: string;
  duvidas: Duvida[];
};

export function ServicePage(p: Props) {
  useEffect(() => {
    initAnalytics();
  }, []);
  const botao = p.botao ?? "Mandar foto da árvore no WhatsApp";
  const message = p.message ?? MENSAGENS.geral;
  const apoio = p.apoio && FOTOS[p.apoio] ? { image: p.apoio, alt: FOTOS[p.apoio]!.alt } : null;

  return (
    <div className="min-h-screen bg-background pb-[88px] md:pb-0">
      <Header />
      <BarraFixa />

      <main>
        {/* TOPO (copa) */}
        <section className="on-copa bg-copa text-white">
          <div className="wrap grid gap-x-12 pb-12 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
            <div className={p.hero ? "lg:col-span-7" : "lg:col-span-9"}>
              <nav aria-label="Você está em" className="text-[15px] text-white/80">
                <Link to="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  Início
                </Link>{" "}
                <span className="mx-1">/</span>
                {p.h1.split(" em ")[0]}
              </nav>
              <h1 className="t-h1 mt-3 text-white">{p.h1}</h1>
              <p className="mt-4 max-w-[36rem] text-[17px] text-white/90 lg:text-[18px]">{p.intro}</p>
              <div className="mt-7 flex flex-col items-stretch gap-1 sm:items-start">
                <WhatsAppButton id="cta-topo" location={`${p.slug}_topo`} message={message}>
                  {botao}
                </WhatsAppButton>
                <PhoneLink location={`${p.slug}_topo_ligar`} className="mt-1 text-[17px]" />
              </div>
            </div>
            {p.hero && (
              <div className="mt-8 lg:col-span-5 lg:col-start-8 lg:mt-0">
                <Picture
                  name={p.hero.image}
                  variant="p45"
                  sizes={SIZES_TOPO}
                  alt={p.hero.alt}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
              </div>
            )}
          </div>
        </section>

        {/* RESPOSTA DIRETA, INCLUI E QUANDO CHAMAR (branco) */}
        <section className="sec bg-white">
          <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-7">
              {p.blocos.map((b, i) => (
                <div key={b.title} className="space-y-10">
                  <div>
                    <h2 className="t-h2 !text-[28px] lg:!text-[34px]">{b.title}</h2>
                    <div className="bloco mt-3 max-w-[65ch] space-y-4">{b.body}</div>
                  </div>
                  {i === 0 && apoio && <FotoApoio {...apoio} className={p.inclui ? "lg:hidden" : ""} ratio="aspect-[16/10]" />}
                </div>
              ))}
              {p.inclui && (
                <div>
                  <h2 className="t-h2 !text-[28px] lg:!text-[34px]">{p.inclui.title}</h2>
                  <ul className="mt-4 space-y-2">
                    {p.inclui.itens.map((i) => (
                      <li key={i} className="flex gap-2.5">
                        <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-folha-texto" strokeWidth={2} />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="lg:col-span-5">
              {apoio && p.inclui && <FotoApoio {...apoio} className="mb-10 hidden lg:block" ratio="aspect-[4/5]" />}
              <h2 className="t-h2 !text-[28px] lg:!text-[34px]">{p.usosTitle}</h2>
              <dl className="mt-4">
                {p.usos.map((u) => (
                  <div key={u.title} className="border-t border-border py-4 last:border-b">
                    <dt className="text-[17px] font-semibold">{u.title}</dt>
                    <dd className="mt-1 text-[16px] leading-snug text-muted-foreground">{u.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* QUANTO CUSTA (seiva) */}
        {p.precoTitle && (
          <section className="sec bg-seiva">
            <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="t-h2 !text-[28px] lg:!text-[34px]">{p.precoTitle}</h2>
                <p className="mt-4">
                  O valor sai por orçamento, porque cada árvore é diferente. Mande uma foto e o endereço no WhatsApp:
                  com ela passamos o valor, ou marcamos uma visita técnica quando o caso pede.
                </p>
                <div className="mt-4">
                  <WhatsAppLink location={`${p.slug}_preco`} message={message} />
                </div>
              </div>
              <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
                {fatoresPreco.map((f) => (
                  <div key={f.t} className="border-t border-border py-4">
                    <dt className="text-[17px] font-semibold">{f.t}</dt>
                    <dd className="mt-1 text-[16px] leading-snug text-muted-foreground">{f.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* AUTORIZAÇÃO (branco) */}
        {p.mostraSama !== false && (
          <section className="sec bg-white !py-12 lg:!py-16">
            <div className="wrap max-w-3xl">
              <h2 className="t-h2 !text-[24px] lg:!text-[30px]">Precisa de autorização para cortar?</h2>
              <p className="mt-3">
                Em Joinville, cortar árvore muitas vezes depende de autorização da SAMA, a secretaria de meio
                ambiente da prefeitura.{" "}
                <Link to="/autorizacao-para-corte-de-arvore" className="link-acao">
                  Veja como funciona
                </Link>
                .
              </p>
            </div>
          </section>
        )}

        {/* FOTOS DO SERVIÇO (seiva): só aparece se a página tem fotos próprias */}
        {p.fotos && p.fotos.length > 0 && <FotosServico fotos={p.fotos} />}

        {/* DÚVIDAS (branco): resposta inteira no HTML */}
        <section className="sec bg-white">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
            <h2 className="t-h2 !text-[28px] lg:col-span-4 lg:!text-[34px]">{p.duvidasTitle}</h2>
            <div className="lg:col-span-8">
              {p.duvidas.map((d) => (
                <details key={d.q} className="faq group border-t border-border last:border-b">
                  <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 text-left text-[18px] font-semibold text-marinho transition-colors hover:text-folha-texto">
                    {d.q}
                    <Plus aria-hidden="true" className="faq-mais size-5 shrink-0" />
                    <Minus aria-hidden="true" className="faq-menos size-5 shrink-0" />
                  </summary>
                  <p className="max-w-[65ch] pb-5 text-[16px] leading-relaxed text-foreground/90">{d.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* OUTRAS PÁGINAS */}
        <nav aria-label="Outros serviços" className="bg-seiva py-10">
          <div className="wrap">
            <h2 className="t-h3">Outros serviços da RS Poda</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
              {SERVICOS_LINKS.filter((s) => s.to !== p.path).map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="link-acao inline-flex min-h-11 items-center">
                    {s.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/" className="link-acao inline-flex min-h-11 items-center">
                  Página inicial
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <ChamadaFinal location={`${p.slug}_final`} servico={{ palmeira: "palmeiras", poda: "poda", remocao: "remocao", rocada: "rocada" }[p.slug] ?? "outro"} />
      </main>

      <Footer />
    </div>
  );
}

function FotoApoio({ image, alt, className, ratio }: { image: ImageName; alt: string; className: string; ratio: string }) {
  return (
    <Picture
      name={image}
      variant="p45"
      sizes="(min-width: 1024px) 440px, calc(100vw - 40px)"
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`${ratio} w-full rounded-xl object-cover object-[50%_30%] ${className}`}
    />
  );
}
