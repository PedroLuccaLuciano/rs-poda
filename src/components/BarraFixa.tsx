import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { PHONE_URL, WHATSAPP_URL } from "@/lib/whatsapp";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

/**
 * Barra fixa do celular. Só aparece depois que o botão amarelo do topo (#cta-topo) sai da tela,
 * para nunca haver dois amarelos ao mesmo tempo.
 */
export function BarraFixa() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const alvo = document.getElementById("cta-topo");
    if (!alvo) return;
    const obs = new IntersectionObserver(([e]) => e && setVisivel(!e.isIntersecting));
    obs.observe(alvo);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      data-visivel={visivel}
      aria-hidden={!visivel}
      className="barra-fixa fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_auto] gap-2 border-t border-border bg-white p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-6px_18px_-8px_rgb(19_27_41/0.25)] md:hidden"
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visivel ? 0 : -1}
        onClick={() => trackWhatsAppClick("barra_mobile")}
        className="btn-obra !px-2 !text-[16px]"
      >
        <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
        Mandar foto no WhatsApp
      </a>
      <a
        href={PHONE_URL}
        tabIndex={visivel ? 0 : -1}
        onClick={() => trackPhoneClick("barra_mobile")}
        className="flex min-h-14 items-center justify-center gap-2 rounded-xl px-5 border-2 border-marinho text-[17px] font-semibold text-marinho transition-colors hover:bg-seiva active:scale-[0.98]"
      >
        <Phone aria-hidden="true" className="size-5" />
        Ligar
      </a>
    </div>
  );
}
