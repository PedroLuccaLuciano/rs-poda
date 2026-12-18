import { cn } from "@/lib/utils";
import { WHATSAPP_URL, whatsappUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";
import { MessageCircle } from "lucide-react";

type Props = {
  /** Identificador da posição do botão, usado no evento de conversão. */
  location: string;
  children: React.ReactNode;
  /** Mensagem específica do serviço; sem ela usa a mensagem geral. */
  message?: string;
  className?: string;
  id?: string;
};

/** Botão amarelo principal (identidade.md: uma coisa amarela por tela). */
export function WhatsAppButton({ location, children, message, className, id }: Props) {
  return (
    <a
      id={id}
      href={message ? whatsappUrl(message) : WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location)}
      data-whatsapp-location={location}
      className={cn("btn-obra", className)}
    >
      <MessageCircle aria-hidden="true" className="size-6 shrink-0" />
      {children}
    </a>
  );
}

/** Link sublinhado para o meio da página (mesmo texto em todo lugar). */
export function WhatsAppLink({
  location,
  message,
  children = "Mandar foto da árvore no WhatsApp",
  className,
}: Omit<Props, "children" | "id"> & { children?: React.ReactNode }) {
  return (
    <a
      href={message ? whatsappUrl(message) : WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location)}
      data-whatsapp-location={location}
      className={cn("link-acao inline-flex min-h-11 items-center", className)}
    >
      {children}
    </a>
  );
}
