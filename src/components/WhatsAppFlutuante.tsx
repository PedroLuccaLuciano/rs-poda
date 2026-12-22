import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

const CHAVE = "rs-poda-balao";

/** Botão redondo fixo no canto + balão que aparece uma vez por sessão. No celular sobe acima da BarraFixa. */
export function WhatsAppFlutuante() {
  const [balao, setBalao] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(CHAVE)) return;
    } catch {
      /* sem sessionStorage: mostra mesmo assim */
    }
    const abre = setTimeout(() => {
      setBalao(true);
      try {
        sessionStorage.setItem(CHAVE, "1");
      } catch {
        /* ignora */
      }
    }, 4000);
    const fecha = setTimeout(() => setBalao(false), 12000);
    return () => {
      clearTimeout(abre);
      clearTimeout(fecha);
    };
  }, []);

  return (
    <>
      {balao && (
        <div className="wpp-balao fixed right-4 z-40 flex max-w-[min(15rem,calc(100vw-2rem))] items-start rounded-[14px] border border-border bg-white text-marinho shadow-[0_6px_18px_rgb(2_45_103/0.18)]">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("flutuante_balao")}
            className="flex min-h-11 items-center py-3 pl-4 text-[15px] font-semibold leading-tight focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-marinho"
          >
            Peça seu orçamento pelo WhatsApp
          </a>
          <button
            type="button"
            aria-label="Fechar aviso"
            onClick={() => setBalao(false)}
            className="size-11 shrink-0 rounded-full text-2xl leading-none focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-marinho"
          >
            &times;
          </button>
        </div>
      )}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Pedir orçamento no WhatsApp"
        onClick={() => trackWhatsAppClick("flutuante")}
        className="wpp-flutuante fixed right-4 z-40 grid size-[60px] place-items-center rounded-full bg-marinho text-white shadow-[0_0_0_3px_#fff,0_6px_18px_rgb(2_45_103/0.3)] focus-visible:outline-3 focus-visible:outline-offset-[5px] focus-visible:outline-marinho"
      >
        <MessageCircle aria-hidden="true" className="size-7" />
      </a>
    </>
  );
}
