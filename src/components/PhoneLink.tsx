import { cn } from "@/lib/utils";
import { PHONE_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { trackPhoneClick } from "@/lib/analytics";

/** "Ou ligue (47) 99943-9286": segunda ação, sempre link e nunca botão cheio. */
export function PhoneLink({
  location,
  prefix = "Ou ligue",
  className,
}: {
  location: string;
  prefix?: string;
  className?: string;
}) {
  return (
    <a
      href={PHONE_URL}
      onClick={() => trackPhoneClick(location)}
      className={cn("link-acao inline-flex min-h-11 items-center", className)}
    >
      {prefix} {WHATSAPP_DISPLAY}
    </a>
  );
}
