import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, servicePageHead, DUVIDAS_GERAIS, type Duvida } from "@/components/ServicePage";
import { MENSAGENS } from "@/lib/whatsapp";

const PATH = "/autorizacao-para-corte-de-arvore";

const duvidas: Duvida[] = [
  {
    q: "Preciso de autorização para cortar árvore em Joinville?",
    a: "Muitas vezes sim. Depende da espécie da árvore e de onde ela está, por exemplo se é nativa, se fica em área de preservação ou na calçada. Quem autoriza é a SAMA, a secretaria de meio ambiente da Prefeitura de Joinville.",
  },
  {
    q: "Como saber se a minha árvore precisa de autorização?",
    a: "Mande uma foto e o endereço pelo WhatsApp. Na avaliação dizemos se ela costuma precisar de autorização da SAMA e só cortamos com a autorização, quando ela for exigida.",
  },
  {
    q: "E se a árvore estiver caindo?",
    a: "Ligue para (47) 99943-9286. Atendemos emergência quando necessário, como árvore caída ou com risco iminente de queda. Mande também uma foto e o endereço pelo WhatsApp; na avaliação dizemos como proceder.",
  },
  {
    q: "E a poda, também precisa de autorização?",
    a: "Depende do caso. Na avaliação dizemos se a poda pode ser feita direto ou se é melhor consultar a SAMA antes.",
  },
  ...DUVIDAS_GERAIS.filter((d) => d.q !== "Qual o horário de atendimento?" && d.q !== "Atendem emergência?"),
];

export const Route = createFileRoute("/autorizacao-para-corte-de-arvore")({
  head: () =>
    servicePageHead({
      path: PATH,
      title: "Autorização para Cortar Árvore em Joinville (SAMA) | RS Poda",
      description:
        "Precisa de autorização para cortar árvore em Joinville? Depende da espécie e do local. Mande a foto no WhatsApp e a RS Poda avalia a árvore.",
      serviceName: "Autorização para cortar árvore",
      serviceDescription:
        "Avaliação da árvore e corte em Joinville, com a autorização da SAMA, a secretaria de meio ambiente, quando ela for exigida.",
      duvidas,
    }),
  component: () => (
    <ServicePage
      slug="autorizacao"
      path={PATH}
      message={MENSAGENS.autorizacao}
      botao="Perguntar se a minha árvore precisa"
      h1="Autorização para cortar árvore em Joinville"
      intro="Em Joinville, cortar uma árvore muitas vezes depende de autorização da SAMA, a secretaria de meio ambiente da prefeitura. O que decide é a espécie, o porte e o lugar: dentro do terreno, na calçada ou perto de área de preservação. A RS Poda avalia a árvore, diz se ela precisa de autorização e só corta com a autorização, quando ela for exigida."
      blocos={[
        {
          title: "Como funciona",
          body: (
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                <strong>Avaliação.</strong> Vemos a árvore, a espécie e onde ela está.
              </li>
              <li>
                <strong>Autorização.</strong> Se for exigida, o pedido é feito na SAMA antes do corte.
              </li>
              <li>
                <strong>Corte.</strong> Com a autorização, cortamos em partes, com munck, cesto aéreo e equipe com
                EPIs, e recolhemos o material.
              </li>
            </ol>
          ),
        },
        {
          title: "Aviso",
          body: (
            <p>
              As regras são da prefeitura e podem mudar. Não prometemos aprovação: quem decide é a SAMA.
              Árvore caída ou com risco de cair sobre casa ou rua: ligue (47) 99943-9286. Atendemos emergência quando
              necessário.
            </p>
          ),
        },
      ]}
      usosTitle="Quando costuma precisar"
      usos={[
        { title: "Árvore nativa", text: "Costuma ter regra própria." },
        { title: "Área de preservação", text: "Árvore em área de preservação ou perto de rio." },
        { title: "Calçada e área pública", text: "Árvore na calçada ou em área pública." },
        { title: "Grande porte", text: "Árvores grandes pedem avaliação antes do corte." },
      ]}
      mostraSama={false}
      duvidasTitle="Dúvidas sobre autorização"
      duvidas={duvidas}
    />
  ),
});
