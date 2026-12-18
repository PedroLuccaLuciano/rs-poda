export const COMPANY = {
  name: "RS Poda",
  cnpj: "49.659.898/0001-01",
  hours: "Segunda a sábado, das 7h às 21h",
  hoursShort: "seg a sáb, 7h às 21h",
  cityBase: "Joinville, SC",
  /** Endereço do site antigo, confirmado pelo Pedro (#9). Sem coordenadas. */
  street: "R. Olga Trusz Sboinski, 130",
  postalCode: "89209-275",
  /** Preencha quando os perfis oficiais estiverem disponíveis (#13). Vazio = não aparece. */
  instagram: "",
  facebook: "",
  email: "contato@rspoda.com.br" as string,
} as const;

/** Colégio Bom Jesus/IELUSC (Joinville): Pedro confirmou nome e logo em 18/12. `false` tira logo, FAQ e schema; public/llms.txt é à mão. */
export const MOSTRAR_BOM_JESUS = true;

/** Domínios das empresas irmãs (#20: confirmar com o Pedro antes de publicar). */
export const EMPRESAS_RS = [
  { nome: "RS Munck", href: "https://rsmunck.com.br" },
  { nome: "RS Caçambas", href: "https://www.rscacambas.com.br" },
] as const;

export const CIDADES = [
  "Joinville",
  "Araquari",
  "São Francisco do Sul",
  "Garuva",
  "Balneário Barra do Sul",
  "Guaramirim",
  "Jaraguá do Sul",
  "Schroeder",
  "Barra Velha",
  "Balneário Piçarras",
  "Penha",
  "Navegantes",
  "Itajaí",
  "Balneário Camboriú",
] as const;
