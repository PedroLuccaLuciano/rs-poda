import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, servicePageHead, DUVIDAS_GERAIS, type Duvida } from "@/components/ServicePage";
import { MENSAGENS } from "@/lib/whatsapp";

const PATH = "/poda-de-arvores";

const duvidas: Duvida[] = [
  {
    q: "Poda de árvore precisa de autorização em Joinville?",
    a: "Depende do caso. Na avaliação dizemos se a poda pode ser feita direto ou se é melhor consultar a SAMA antes. Árvore nativa ou em área de preservação costuma ter regra própria.",
  },
  {
    q: "Vocês fazem poda perto da rede elétrica?",
    a: "Sim. Fazemos o serviço perto da rede com a área isolada, equipe com EPIs e descida controlada dos galhos. A equipe de poda tem NR-35 (trabalho em altura) e faz ART quando o serviço pede. Mande uma foto e o endereço pelo WhatsApp para avaliarmos o caso.",
  },
  {
    q: "Fazem a limpeza depois da poda?",
    a: "Sim. Recolhemos os galhos e resíduos e entregamos o local organizado. O descarte é combinado no orçamento.",
  },
  ...DUVIDAS_GERAIS,
];

export const Route = createFileRoute("/poda-de-arvores")({
  head: () =>
    servicePageHead({
      path: PATH,
      title: "Poda de Árvores em Joinville e Araquari | RS Poda",
      description:
        "Poda de árvores em Joinville e Araquari, até 30 m, com munck, cesto aéreo e escalada. Casas, condomínios e empresas. Orçamento grátis no WhatsApp.",
      serviceName: "Poda de árvores",
      serviceDescription:
        "Poda de árvores de pequeno a grande porte em até 30 metros de altura, com caminhão munck, cesto aéreo e escalada, em Joinville, Araquari e região.",
      duvidas,
      preload: "munck2",
    }),
  component: () => (
    <ServicePage
      slug="poda"
      path={PATH}
      message={MENSAGENS.poda}
      hero={{ image: "munck2", alt: "Munck sobre uma araucária alta perto de grade e fio elétrico" }}
      apoio="poda-altura"
      fotos={["munck3", "munck1", "cesto-arvore-predio"]}
      h1="Poda de árvores em Joinville e Araquari"
      intro="A RS Poda faz poda de árvores de pequeno a grande porte em Joinville, Araquari e região, em até 30 metros de altura. Usamos caminhão munck, cesto aéreo e escalada, escolhidos conforme o acesso. O valor sai por orçamento, a partir de uma foto enviada pelo WhatsApp."
      blocos={[
        {
          title: "Como fazemos a poda",
          body: (
            <ol>
              <li>Avaliamos a árvore, o acesso e o que está em volta: casa, muro, carro, fiação.</li>
              <li>Escolhemos o método: munck com cesto aéreo, escalada ou os dois.</li>
              <li>Os galhos descem de forma controlada, com a área isolada durante o serviço.</li>
              <li>No fim, recolhemos os resíduos e deixamos o local limpo.</li>
            </ol>
          ),
        },
      ]}
      inclui={{
        title: "O que está incluso",
        itens: [
          "Avaliação da árvore e do acesso",
          "Equipe com EPIs e NR-35",
          "ART quando o serviço pede",
          "Motosserras STIHL profissionais",
          "Área isolada e sinalizada",
          "Descida controlada dos galhos",
          "Limpeza do local",
          "Descarte combinado no orçamento",
        ],
      }}
      usosTitle="Quando chamar a poda"
      usos={[
        { title: "Copa fechada", text: "Galhos pesados, folhas no telhado e na calha, sombra demais." },
        { title: "Galho na rede elétrica", text: "Árvore encostando ou crescendo em direção à fiação." },
        { title: "Risco sobre a casa", text: "Galho sobre telhado, muro, garagem ou carro." },
        { title: "Árvore muito alta", text: "Copa alta que precisa de munck, cesto ou escalada." },
        { title: "Manutenção", text: "Condomínios, empresas e áreas com muitas árvores." },
      ]}
      precoTitle="Quanto custa podar uma árvore em Joinville?"
      duvidasTitle="Dúvidas sobre poda de árvores"
      duvidas={duvidas}
    />
  ),
});
