import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { PHONE_URL, whatsappUrl, MENSAGENS } from "@/lib/whatsapp";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

const links = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#trabalhos", label: "Trabalhos" },
  { href: "/#clientes", label: "Clientes" },
  { href: "/#area", label: "Onde atendemos" },
  { href: "/#faq", label: "Dúvidas" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const fecha = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fecha);
    return () => window.removeEventListener("keydown", fecha);
  }, [aberto]);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white ${scrolled ? "border-border" : "border-transparent"}`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="/" className="flex min-h-11 min-w-11 shrink-0 items-center rounded-md" aria-label="RS Poda, página inicial">
          <img
            src="/images/opt/icone3.webp"
            alt="RS Poda"
            width={105}
            height={88}
            className="h-10 w-auto lg:h-12"
          />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 items-center rounded-md text-[15px] font-medium text-foreground/80 underline-offset-8 transition-colors hover:text-marinho hover:underline"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={PHONE_URL}
            onClick={() => trackPhoneClick("header")}
            aria-label="Ligar para a RS Poda"
            className="hidden size-11 place-items-center rounded-xl border-2 border-marinho/25 text-marinho transition-colors hover:bg-seiva lg:grid"
          >
            <Phone aria-hidden="true" className="size-5" />
          </a>
          <a
            href={whatsappUrl(MENSAGENS.geral)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("header")}
            className="hidden h-11 items-center rounded-xl bg-marinho px-5 text-[16px] font-semibold text-white transition-colors hover:bg-[#0a3a82] active:scale-[0.98] lg:inline-flex"
          >
            Mandar foto
          </a>
          <button
            type="button"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            onClick={() => setAberto((v) => !v)}
            className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-xl border-2 border-marinho/25 px-3 text-[16px] font-semibold text-marinho transition-colors hover:bg-seiva lg:hidden"
          >
            {aberto ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            {aberto ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      {aberto && (
        <nav
          id="menu-celular"
          aria-label="Menu"
          className="border-t border-border bg-white shadow-[0_12px_24px_-12px_rgb(19_27_41/0.3)] lg:hidden"
        >
          <ul className="wrap py-2">
            {links.map((l) => (
              <li key={l.href} className="border-b border-border last:border-0">
                <a
                  href={l.href}
                  onClick={() => setAberto(false)}
                  className="flex min-h-14 items-center text-[18px] font-semibold text-marinho"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
