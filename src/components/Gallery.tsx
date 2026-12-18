import { lazy, Suspense, useRef, useState } from "react";
import { Picture } from "@/components/Picture";
import type { ImageName } from "@/lib/images.gen";

// A ampliação só é necessária ao clicar numa foto; carrega o Dialog sob demanda.
const GalleryLightbox = lazy(() => import("./GalleryLightbox"));

export type GalleryItem = {
  image: ImageName;
  alt: string;
  /** Legenda de até 40 caracteres, embaixo da foto: o que foi feito. */
  legenda: string;
  /** "wide" = foto deitada que ocupa 2 colunas no computador. */
  wide?: boolean;
  /** "so-celular" = só no celular e só depois do botão; "so-computador" = só no computador. */
  grupo?: "so-celular" | "so-computador";
};

const SIZES = "(min-width: 1024px) 363px, (min-width: 640px) 33vw, calc(50vw - 26px)";

export function Gallery({ items, maisCelular = 0 }: { items: GalleryItem[]; maisCelular?: number }) {
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [todas, setTodas] = useState(false);

  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-8">
        {items.map((g) => {
          const soCelular = g.grupo === "so-celular";
          const soComputador = g.grupo === "so-computador";
          return (
            <li
              key={g.image}
              className={[
                g.wide ? "col-span-2 order-last lg:order-first" : "",
                soComputador ? "hidden lg:block" : "",
                soCelular ? (todas ? "lg:hidden" : "hidden") : "",
              ].join(" ")}
            >
              <button
                type="button"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setOpen(g);
                }}
                aria-label={`Ampliar foto: ${g.legenda}`}
                className="group block w-full rounded-xl text-left"
              >
                <span className="block overflow-hidden rounded-xl bg-seiva">
                  <Picture
                    name={g.image}
                    variant={g.wide ? "wide" : "p45"}
                    sizes={g.wide ? "(min-width: 1024px) 750px, calc(100vw - 40px)" : SIZES}
                    alt={g.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover transition-transform duration-500 motion-reduce:transition-none lg:group-hover:scale-[1.03] ${
                      g.wide ? "aspect-[1.65/1]" : "aspect-[4/5]"
                    }`}
                  />
                </span>
                <span className="t-apoio mt-2 block !text-[14px] leading-snug">{g.legenda}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {maisCelular > 0 && !todas && (
        <button
          type="button"
          onClick={() => setTodas(true)}
          className="mt-8 inline-flex h-12 items-center rounded-xl border-2 border-marinho px-6 text-[16px] font-semibold text-marinho transition-colors hover:bg-seiva active:scale-[0.98] lg:hidden"
        >
          Ver mais {maisCelular} {maisCelular === 1 ? "foto" : "fotos"}
        </button>
      )}

      {open ? (
        <Suspense fallback={null}>
          <GalleryLightbox item={open} onClose={() => setOpen(null)} voltarPara={opener.current} />
        </Suspense>
      ) : null}
    </div>
  );
}
