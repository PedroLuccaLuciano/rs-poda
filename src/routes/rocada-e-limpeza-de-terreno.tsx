import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, servicePageHead, DUVIDAS_GERAIS, type Duvida } from "@/components/ServicePage";
import { MENSAGENS } from "@/lib/whatsapp";

const PATH = "/rocada-e-limpeza-de-terreno";

const duvidas: Duvida[] = [
  {
    q: "Como é feito o orçamento da roçada?",
    a: "Só por orçamento, sem medir: mande uma foto do terreno e o endereço pelo WhatsApp e respondemos com o valor.",
  },
  {
    q: "Recolhem o mato cortado?",
    a: "Sim. Recolhemos galhos, troncos e o material cortado e entregamos a área organizada. O descarte é combinado no orçamento.",
  },
  ...DUVIDAS_GERAIS,
];

export const Route = createFileRoute("/rocada-e-limpeza-de-terreno")({
  head: () =>
    servicePageHead({
      path: PATH,
      title: "Roçada e Limpeza de Terreno em Joinville | RS Poda",
      description:
        "Roçada de terreno, lote e chácara em Joinville e Araquari, com retirada de galhos e entulho vegetal. Orçamento pelo WhatsApp com foto do terreno.",
      serviceName: "Roçada e limpeza de terreno",
      serviceDescription:
        "Roçada de lotes, chácaras, condomínios e áreas industriais, com retirada de galhos, troncos e entulho vegetal, em Joinville, Araquari e região.",
      duvidas,
      preload: "terreno-limpo",
    }),
  component: () => (
    <ServicePage
      slug="rocada"
      path={PATH}
      message={MENSAGENS.rocada}
      botao="Mandar foto do terreno no WhatsApp"
      hero={{ image: "terreno-limpo", alt: "Terreno roçado e limpo, com casas ao fundo" }}
      h1="Roçada e limpeza de terreno em Joinville e Araquari"
      intro="A RS Poda faz roçada de lotes, chácaras, condomínios e áreas industriais em Joinville, Araquari e região, com roçadeira costal e equipe com EPIs. Recolhemos galhos, troncos e entulho vegetal e entregamos a área organizada. O orçamento sai por uma foto do terreno e o endereço."
      blocos={[
        {
          title: "Como funciona",
          body: (
            <p>
              Você manda a foto do terreno e o endereço. Passamos o valor pelo WhatsApp, sem precisar medir. No dia, a
              equipe roça, recolhe o material cortado e deixa a área limpa. O descarte é combinado no orçamento.
            </p>
          ),
        },
      ]}
      usosTitle="Para quem"
      usos={[
        { title: "Terrenos e lotes", text: "Com mato alto, baldios ou à venda." },
        { title: "Chácaras e áreas grandes", text: "Roçada de área extensa." },
        { title: "Condomínios e empresas", text: "Áreas verdes e pátios." },
        { title: "Entulho vegetal", text: "Retirada de galhos, troncos e restos de poda." },
      ]}
      precoTitle="Quanto custa roçar um terreno?"
      duvidasTitle="Dúvidas sobre roçada"
      duvidas={duvidas}
    />
  ),
});
