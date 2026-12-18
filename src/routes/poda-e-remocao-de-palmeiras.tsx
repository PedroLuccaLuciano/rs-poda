import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, servicePageHead, DUVIDAS_GERAIS, type Duvida } from "@/components/ServicePage";
import { MENSAGENS } from "@/lib/whatsapp";

const PATH = "/poda-e-remocao-de-palmeiras";

const duvidas: Duvida[] = [
  {
    q: "Fazem limpeza de palmeira, tirando folhas secas e cachos?",
    a: "Sim. Tiramos folhas secas, cachos e frutos que podem cair e recolhemos tudo no fim do serviço.",
  },
  {
    q: "Removem palmeiras altas?",
    a: "Sim. Com munck e escalada, a palmeira é cortada em partes, que descem presas até o caminhão.",
  },
  {
    q: "Palmeira precisa de autorização para cortar?",
    a: "Em Joinville, o corte de árvore muitas vezes depende de autorização da SAMA, e isso pode incluir palmeiras. Dizemos na avaliação.",
  },
  ...DUVIDAS_GERAIS,
];

export const Route = createFileRoute("/poda-e-remocao-de-palmeiras")({
  head: () =>
    servicePageHead({
      path: PATH,
      title: "Poda e Remoção de Palmeiras em Joinville | RS Poda",
      description:
        "Poda, limpeza e remoção de palmeiras altas em Joinville e Araquari, com munck e escalada. Folhas secas e cachos recolhidos. Orçamento grátis no WhatsApp.",
      serviceName: "Poda e remoção de palmeiras",
      serviceDescription:
        "Limpeza, poda e remoção de palmeiras altas com caminhão munck e escalada, em Joinville, Araquari e região.",
      duvidas,
      preload: "palmeira-caminhao",
    }),
  component: () => (
    <ServicePage
      slug="palmeira"
      path={PATH}
      message={MENSAGENS.palmeira}
      botao="Mandar foto da palmeira no WhatsApp"
      hero={{ image: "palmeira-caminhao", alt: "Caminhão com munck na rua e palmeiras altas" }}
      h1="Poda e remoção de palmeiras em Joinville"
      intro="A RS Poda limpa, poda e remove palmeiras altas em Joinville, Araquari e região, com caminhão munck e escalada. Tiramos folhas secas, cachos e frutos que podem cair. Na remoção, a palmeira é cortada em partes que descem presas até o caminhão. O valor sai por orçamento, a partir de uma foto."
      blocos={[
        {
          title: "Poda ou remoção?",
          body: (
            <p>
              Se a palmeira está viva e só suja ou alta demais, fazemos a limpeza: folhas secas, cachos e frutos. Se
              está morta, doente ou perto demais da casa, a remoção é o caminho. Na dúvida, mande a foto e dizemos o
              que serve ao seu caso.
            </p>
          ),
        },
      ]}
      usosTitle="Quando chamar"
      usos={[
        { title: "Folhas e cachos secos", text: "Com risco de cair em quem passa ou em carros." },
        { title: "Palmeira perto da casa", text: "Batendo no telhado, no muro ou na fiação." },
        { title: "Palmeira doente ou morta", text: "Que precisa ser removida." },
        { title: "Condomínios e empresas", text: "Com várias palmeiras para manter." },
      ]}
      apoio="cesto-palmeiras-predio"
      fotos={["palmeiras-munck", "palmeira-folhas", "cesto-palmeiras-alcance", "munck4"]}
      duvidasTitle="Dúvidas sobre palmeiras"
      duvidas={duvidas}
    />
  ),
});
