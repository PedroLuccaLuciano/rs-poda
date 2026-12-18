import type { ImageName } from "@/lib/images.gen";

/**
 * Alt e legenda das fotos reaproveitadas nas páginas de serviço (foto de apoio e "fotos do serviço").
 * Os textos são os mesmos que a home já usa; nenhuma legenda nova.
 */
export const FOTOS: Partial<Record<ImageName, { alt: string; legenda: string; wide?: boolean }>> = {
  munck1: { alt: "Cesto aéreo cortando palmeiras, com o caminhão ao fundo", legenda: "Poda de palmeiras com cesto aéreo" },
  munck3: { alt: "Cesto sobre palmeiras ao lado de muro e casas", legenda: "Poda de palmeiras com cesto sobre o muro" },
  munck4: {
    alt: "Caminhão com guindaste ao lado de palmeiras altas, com prédio ao fundo",
    legenda: "Munck e palmeiras altas, prédio ao fundo",
    wide: true,
  },
  munck6: {
    alt: "Funcionário da RS Poda no cesto do munck podando uma araucária ao lado da fiação",
    legenda: "Funcionário da RS Poda no cesto do munck podando uma araucária",
  },
  "poda-altura": {
    alt: "Caminhão com munck em terreno, com lona preta no chão para recolher o material",
    legenda: "Caminhão com munck em terreno, com lona preta no chão",
  },
  "poda-cones": {
    alt: "Munck retirando uma araucária numa rua isolada com cones e equipe sinalizando",
    legenda: "Munck retirando uma araucária numa rua isolada com cones",
  },
  "poda-fiacao": {
    alt: "Munck retirando a copa de uma árvore sobre um muro, com fios ao redor",
    legenda: "Poda de copa ao lado da fiação",
  },
  "palmeira-folhas": {
    alt: "Caminhão com munck na calçada e folhas de palmeira no chão",
    legenda: "Limpeza de palmeira, folhas recolhidas",
  },
  "palmeiras-munck": {
    alt: "Lança do munck ao lado de palmeiras altas e prédios",
    legenda: "Lança do munck ao lado de palmeiras altas",
  },
  "cesto-arvore-predio": {
    alt: "Cesto elevador com um operador junto à copa de uma árvore, ao lado de um prédio numa rua arborizada",
    legenda: "Cesto elevador junto à copa da árvore",
  },
  "cesto-palmeiras-alcance": {
    alt: "Cesto elevador junto a palmeiras altas, com o caminhão de braço hidráulico na rua",
    legenda: "Cesto alcançando palmeiras altas",
  },
  "cesto-palmeiras-predio": {
    alt: "Braço do cesto entre palmeiras altas e um prédio de vidro",
    legenda: "Braço do cesto entre palmeiras e prédio",
  },
};
