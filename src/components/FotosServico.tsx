import { lazy, Suspense, useRef, useState } from "react";
import { Picture } from "@/components/Picture";
import { FOTOS } from "@/lib/fotos";
import type { ImageName } from "@/lib/images.gen";
import type { GalleryItem } from "./Gallery";

const GalleryLightbox = lazy(() => import("./GalleryLightbox"));

/** Grade de fotos do próprio serviço (sem título nem legenda visível); abre ampliada como a galeria da home. */
export function FotosServico({ fotos }: { fotos: ImageName[] }) {
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const itens = fotos.flatMap((image) => {
    const f = FOTOS[image];
    return f ? [{ image, ...f }] : [];
  });
  const unica = itens.length === 1;
  const duas = itens.filter((g) => !g.wide).length === 2; // 2 fotos em pé: 2 colunas centralizadas, sem coluna vazia

  return (
    <section aria-label="Fotos do serviço" className="bg-seiva py-12 lg:py-16">
      <div className="wrap">
        <ul className={`grid grid-cols-2 gap-4 lg:gap-6 ${duas ? "lg:mx-auto lg:max-w-3xl" : "lg:grid-cols-3"}`}>
          {itens.map((g) => {
            const larga = !!g.wide;
            return (
              <li
                key={g.image}
                className={larga ? `col-span-2 ${duas ? "" : "lg:col-span-3"} ${unica ? "" : "hidden lg:block"}` : ""}
              >
                <button
                  type="button"
                  aria-label={`Ampliar foto: ${g.legenda}`}
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setOpen({ image: g.image, alt: g.alt, legenda: g.legenda });
                  }}
                  className="group block w-full overflow-hidden rounded-xl bg-white"
                >
                  <Picture
                    name={g.image}
                    variant={larga ? "wide" : "p45"}
                    sizes={larga ? "(min-width: 1024px) 1136px, calc(100vw - 40px)" : "(min-width: 1024px) 365px, calc(50vw - 26px)"}
                    alt={g.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover transition-transform duration-500 motion-reduce:transition-none lg:group-hover:scale-[1.03] ${
                      larga ? "aspect-[1.65/1] lg:aspect-[2.4/1]" : "aspect-[4/5]"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        {open ? (
          <Suspense fallback={null}>
            <GalleryLightbox item={open} onClose={() => setOpen(null)} voltarPara={opener.current} />
          </Suspense>
        ) : null}
      </div>
    </section>
  );
}
