import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

const SERVICOS = [
  ["poda", "Poda de árvore"],
  ["remocao", "Remoção de árvore"],
  ["palmeiras", "Poda ou remoção de palmeira"],
  ["rocada", "Roçada de terreno"],
  ["outro", "Outro"],
] as const;
const QUANDO = ["Hoje", "Amanhã", "Esta semana", "Sem urgência"];

const campo =
  "mt-1.5 block min-h-12 w-full rounded-lg border border-white/30 bg-white px-3 text-base font-normal text-foreground";

/** Orçamento sem servidor: monta a mensagem e abre o WhatsApp. */
export function FormOrcamento({ location, servico = "poda" }: { location: string; servico?: string }) {
  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const nome = SERVICOS.find(([v]) => v === d.get("servico"))?.[1] ?? "Outro";
    const msg =
      "Olá! Vim pelo site da RS Poda e gostaria de um orçamento." +
      `\nServiço: ${nome}` +
      `\nLocal (cidade e bairro): ${String(d.get("local")).trim()}` +
      `\nPara quando: ${String(d.get("quando"))}` +
      "\nVou mandar a foto da árvore aqui.";
    trackWhatsAppClick(location);
    const url = whatsappUrl(msg);
    const w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url;
  }

  return (
    <form id="orcamento" onSubmit={enviar} className="grid w-full gap-4 text-left" data-whatsapp-location={location}>
      <label className="text-[15px] font-semibold">
        Serviço
        <select name="servico" defaultValue={servico} className={campo}>
          {SERVICOS.map(([v, t]) => (
            <option key={v} value={v}>{t}</option>
          ))}
        </select>
      </label>
      <label className="text-[15px] font-semibold">
        Cidade e bairro
        <input name="local" required autoComplete="off" placeholder="Ex.: Joinville, Costa e Silva" className={campo} />
      </label>
      <label className="text-[15px] font-semibold">
        Para quando?
        <select name="quando" defaultValue="Esta semana" className={campo}>
          {QUANDO.map((q) => (
            <option key={q}>{q}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn-obra mt-1 w-full cursor-pointer border-0">
        <MessageCircle aria-hidden="true" className="size-6 shrink-0" />
        Pedir orçamento no WhatsApp
      </button>
    </form>
  );
}
