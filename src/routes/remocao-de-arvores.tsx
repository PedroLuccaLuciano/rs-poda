import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, servicePageHead, DUVIDAS_GERAIS, type Duvida } from "@/components/ServicePage";
import { MENSAGENS } from "@/lib/whatsapp";

const PATH = "/remocao-de-arvores";

const duvidas: Duvida[] = [
  {
    q: "Precisa de autorização para cortar a árvore?",
    a: "Muitas vezes sim. Depende da espécie, do porte e de onde a árvore está. Quem autoriza é a SAMA, a secretaria de meio ambiente da prefeitura. Na avaliação dizemos se a sua árvore precisa e só cortamos com a autorização, quando ela for exigida.",
  },
  {
    q: "Tiram a árvore inteira, com o tronco?",
    a: "A árvore é derrubada em partes, de forma controlada, e os galhos e troncos são recolhidos. O descarte é combinado no orçamento.",
  },
  {
    q: "E se a árvore caiu em cima de casa ou carro?",
    a: "Ligue para (47) 99943-9286. Atendemos emergência quando necessário. Mande também uma foto e o endereço pelo WhatsApp; na avaliação combinamos a retirada. O horário normal é de segunda a sábado, das 7h às 21h.",
  },
  ...DUVIDAS_GERAIS.filter((d) => d.q !== "Atendem emergência?"),
];

export const Route = createFileRoute("/remocao-de-arvores")({
  head: () =>
    servicePageHead({
      path: PATH,
      title: "Remoção e Corte de Árvores em Joinville | RS Poda",
      description:
        "Remoção e corte de árvores em Joinville e Araquari: derrubada em partes, com munck e cesto aéreo, e retirada dos galhos. Orçamento grátis no WhatsApp.",
      serviceName: "Remoção de árvores",
      serviceDescription:
        "Remoção de árvores de pequeno a grande porte, cortadas em partes e descidas de forma controlada, com munck e cesto aéreo, em Joinville, Araquari e região.",
      duvidas,
      preload: "munck5",
    }),
  component: () => (
    <ServicePage
      slug="remocao"
      path={PATH}
      message={MENSAGENS.remocao}
      hero={{ image: "munck5", alt: "Cesto do munck na copa de uma árvore alta, com caminhão ao lado" }}
      apoio="poda-fiacao"
      fotos={["poda-cones", "munck6"]}
      h1="Remoção e corte de árvores em Joinville"
      intro="A RS Poda remove árvores de pequeno a grande porte em Joinville, Araquari e região. A árvore é cortada em partes e descida de forma controlada, com munck e cesto aéreo quando precisa, e os galhos e troncos são recolhidos. O valor sai por orçamento, a partir de uma foto."
      blocos={[
        {
          title: "Como fazemos a remoção",
          body: (
            <p>
              Onde a árvore não pode cair inteira, por causa de casa, muro, rua ou fio, cortamos de cima para baixo,
              em pedaços. O munck segura cada parte enquanto ela é cortada e a desce até o chão. A área fica isolada e
              sinalizada, e no fim recolhemos galhos e troncos.
            </p>
          ),
        },
      ]}
      inclui={{
        title: "O que está incluso",
        itens: [
          "Corte em partes",
          "Munck e cesto aéreo quando precisa",
          "Área isolada",
          "Retirada de galhos e troncos",
          "Avaliação: dizemos se precisa de autorização da SAMA",
        ],
      }}
      usosTitle="Quando chamar a remoção"
      usos={[
        { title: "Risco de queda", text: "Árvore inclinada, oca ou com raiz levantando." },
        { title: "Árvore caída", text: "Retirada de tronco e galhos, com atendimento emergencial quando necessário." },
        { title: "Obra ou construção", text: "Árvore no lugar de uma obra." },
        { title: "Árvore morta ou doente", text: "Que pode soltar galhos ou cair." },
      ]}
      precoTitle="Quanto custa remover uma árvore em Joinville?"
      duvidasTitle="Dúvidas sobre remoção de árvores"
      duvidas={duvidas}
    />
  ),
});
