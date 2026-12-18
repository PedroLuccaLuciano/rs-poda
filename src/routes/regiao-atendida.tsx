import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { ServicePage, servicePageHead, DUVIDAS_GERAIS, type Duvida } from "@/components/ServicePage";
import { CIDADES } from "@/lib/company";

const PATH = "/regiao-atendida";

const duvidas: Duvida[] = [
  {
    q: "Atendem fora dessas cidades?",
    a: "Sim, nas demais cidades de Santa Catarina sob orçamento, com visita ao local.",
  },
  {
    q: "Cobram deslocamento?",
    a: "Cidades mais distantes podem ter custo de deslocamento e visita antes do orçamento. Mande a cidade e a foto no WhatsApp para saber.",
  },
  ...DUVIDAS_GERAIS.filter((d) => d.q !== "Quais cidades vocês atendem?"),
];

export const Route = createFileRoute("/regiao-atendida")({
  head: () =>
    servicePageHead({
      path: PATH,
      title: "Poda e Remoção de Árvores no Norte de SC | RS Poda",
      description:
        "A RS Poda atende Joinville, Araquari, São Francisco do Sul, Jaraguá do Sul, Itajaí, Balneário Camboriú e mais cidades de SC com poda, remoção e roçada.",
      serviceName: "Cidades atendidas",
      semService: true,
      duvidas,
      preload: "munck3",
    }),
  component: () => (
    <ServicePage
      slug="regiao"
      path={PATH}
      hero={{ image: "munck3", alt: "Cesto sobre palmeiras ao lado de muro e casas" }}
      h1="Cidades atendidas pela RS Poda no norte e litoral de SC"
      intro="A RS Poda atende Joinville, Araquari e mais 12 cidades do norte e do litoral de Santa Catarina, de Garuva a Balneário Camboriú. As demais cidades do estado são atendidas sob orçamento, com visita ao local. A equipe e o munck saem de Joinville."
      blocos={[
        {
          title: "Lista de cidades",
          body: (
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3">
              {CIDADES.map((c) => (
                <li key={c} className="flex items-center gap-2 border-t border-border py-2.5 text-[16px]">
                  <MapPin aria-hidden="true" className="size-4 shrink-0 text-folha-texto" />
                  {c}
                </li>
              ))}
            </ul>
          ),
        },
        {
          title: "E fora da lista?",
          body: (
            <p>
              Mande a cidade e a foto da árvore no WhatsApp. Cidades mais distantes podem ter custo de deslocamento e
              visita antes do orçamento.
            </p>
          ),
        },
      ]}
      usosTitle="O que fazemos em toda a região"
      usos={[
        { title: "Poda de árvores", text: "Até 30 m, com munck, cesto aéreo e escalada." },
        { title: "Remoção de árvores", text: "De pequeno a grande porte, em partes." },
        { title: "Palmeiras", text: "Poda, limpeza e remoção." },
        { title: "Roçada e limpeza", text: "Terrenos, chácaras, condomínios e empresas." },
      ]}
      mostraSama={false}
      fotos={["munck4"]}
      duvidasTitle="Dúvidas sobre a região atendida"
      duvidas={duvidas}
    />
  ),
});
