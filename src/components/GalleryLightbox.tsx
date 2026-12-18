import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { imageUrl } from "@/components/Picture";
import type { GalleryItem } from "./Gallery";

export default function GalleryLightbox({
  item,
  onClose,
  voltarPara,
}: {
  item: GalleryItem;
  onClose: () => void;
  /** Botão da foto que abriu a ampliação: o foco volta para ele ao fechar. */
  voltarPara?: HTMLElement | null;
}) {
  return (
    <Dialog.Root open onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/85" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            voltarPara?.focus();
          }}
          className="fixed left-1/2 top-1/2 z-[60] w-[calc(100vw-24px)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-copa shadow-2xl"
        >
          <Dialog.Title className="sr-only">{item.legenda}</Dialog.Title>
          <img
            src={imageUrl(item.image, "full")}
            alt={item.alt}
            className="max-h-[78svh] w-full object-contain"
          />
          <p className="px-5 py-3 pr-16 text-[15px] text-white">{item.legenda}</p>
          <Dialog.Close
            aria-label="Fechar"
            className="absolute right-2 top-2 grid size-11 place-items-center rounded-xl bg-white text-marinho transition-colors hover:bg-seiva"
          >
            <X aria-hidden="true" className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
