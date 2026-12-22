import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

// CSS inline no <head>: evita uma requisição bloqueante antes do primeiro render.
import appCss from "../styles.css?inline";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BarraFixa } from "@/components/BarraFixa";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppFlutuante } from "@/components/WhatsAppFlutuante";
import { PhoneLink } from "@/components/PhoneLink";
import { MENSAGENS, PHONE_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { trackPhoneClick } from "@/lib/analytics";

const OG_404 = "https://rspoda.com.br/images/og-rs-poda.jpg";

function NotFoundComponent() {
  return (
    <div className="min-h-screen bg-copa pb-[88px] md:pb-0">
      {/* React 19 leva estas tags para o <head>: a 404 não herda nada da home e não é indexada. */}
      <title>Página não encontrada | RS Poda</title>
      <meta name="robots" content="noindex" />
      <meta property="og:title" content="Página não encontrada | RS Poda" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="RS Poda" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:image" content={OG_404} />
      <meta name="twitter:card" content="summary_large_image" />
      <Header />
      <BarraFixa />
      <main>
        <section className="on-copa bg-copa text-white">
          <div className="wrap py-16 lg:py-24">
            <h1 className="t-h1 max-w-[20ch] text-white">Página não encontrada</h1>
            <p className="mt-4 max-w-[34rem] text-[17px] text-white/90 lg:text-[18px]">
              A página que você procura não existe ou mudou de endereço. Para pedir orçamento, ligue{" "}
              <a href={PHONE_URL} onClick={() => trackPhoneClick("404_texto")} className="link-acao">
                {WHATSAPP_DISPLAY}
              </a>
              .
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-1 sm:items-start">
              <WhatsAppButton id="cta-topo" location="404" message={MENSAGENS.geral}>
                Mandar foto da árvore no WhatsApp
              </WhatsAppButton>
              <PhoneLink location="404_ligar" className="mt-1 text-[17px]" />
            </div>
            <Link to="/" className="link-acao mt-4 inline-flex min-h-11 items-center">
              Voltar para o início
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo deu errado do nosso lado. Tente de novo ou volte para a página inicial.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-marinho px-6 font-semibold text-white transition-colors hover:bg-[#0a3a82]"
          >
            Tentar de novo
          </button>
          <a
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-marinho px-6 font-semibold text-marinho transition-colors hover:bg-seiva"
          >
            Voltar para o início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  // Título, descrição e og:* ficam em cada rota (nada herdado da home). A 404 tem os dela e noindex.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "RS Poda" },
      { name: "theme-color", content: "#173A24" },
    ],
    links: [{ rel: "icon", type: "image/png", href: "/favicon.png" }],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Só o servidor embute o CSS. No cliente reaproveitamos o conteúdo que já veio
// no HTML, para não duplicar ~90 KB de CSS dentro do bundle JS.
const inlineCss = import.meta.env.SSR
  ? appCss
  : (document.getElementById("app-css")?.textContent ?? "");

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <style id="app-css" dangerouslySetInnerHTML={{ __html: inlineCss }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  // Required: nested routes render here. Removing <Outlet /> breaks all child routes.
  return (
    <>
      <Outlet />
      <WhatsAppFlutuante />
    </>
  );
}
