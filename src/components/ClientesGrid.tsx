import { Picture } from "@/components/Picture";
import { MOSTRAR_BOM_JESUS } from "@/lib/company";
import type { ImageName } from "@/lib/images.gen";

type Cliente = { image: ImageName; nome: string; h: number; fim?: boolean };

/** Altura (px, computador) de cada logo: mesma área visual para todos (design.md 2.3 e 7.3, já ×0,85). */
const clientes: Cliente[] = [
  { image: "essencis", nome: "Essencis Catarinense", h: 26 },
  { image: "laureano", nome: "Laureano Imóveis", h: 31 },
  { image: "trg-logo", nome: "TRG Pinturas Técnicas", h: 29 },
  { image: "farm-hill", nome: "Farm Hill", h: 51 },
  { image: "logo-arca", nome: "Arca da Aliança", h: 47 },
  { image: "navalsul-1985", nome: "Naval Sul", h: 48 },
  // Último ladrilho; sai quando MOSTRAR_BOM_JESUS = false (company.ts, confirmado pelo Pedro, 18/12).
  ...(MOSTRAR_BOM_JESUS ? [{ image: "bom-jesus-ielusc" as const, nome: "Bom Jesus/IELUSC", h: 52, fim: true }] : []),
];

/**
 * Grade fixa (nunca carrossel), só na home. Cada ladrilho tem o logo e o nome em texto embaixo
 * (alt vazio: o nome já está escrito, senão o leitor de tela lê duas vezes).
 */
export function ClientesGrid() {
  return (
    <ul
      className={`grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4 ${
        MOSTRAR_BOM_JESUS ? "lg:grid-cols-7" : "lg:grid-cols-6"
      }`}
    >
      {clientes.map((c) => (
        <li
          key={c.nome}
          className={`flex h-24 flex-col items-center justify-center gap-2 rounded-md border border-border bg-white px-3 lg:h-28 ${
            c.fim ? "col-span-2 md:col-span-3 lg:col-span-1" : ""
          }`}
        >
          <span className="flex h-[52px] items-center">
            <Picture
              name={c.image}
              variant="logo"
              alt=""
              loading="lazy"
              decoding="async"
              style={{ height: `calc(${c.h}px * var(--k, 1))` }}
              className="w-auto max-w-full object-contain [--k:0.8] lg:[--k:1]"
            />
          </span>
          <span className="text-balance text-center text-[13px] font-medium leading-tight text-muted-foreground">
            {c.nome}
          </span>
        </li>
      ))}
    </ul>
  );
}
