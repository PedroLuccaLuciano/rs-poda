import { Link } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { WHATSAPP_DISPLAY, PHONE_URL } from "@/lib/whatsapp";
import { trackEmailClick, trackPhoneClick } from "@/lib/analytics";
import { COMPANY, EMPRESAS_RS } from "@/lib/company";
import { FormOrcamento } from "./FormOrcamento";
import { PhoneLink } from "./PhoneLink";
import { Pend } from "./Pend";

const paginas = [
  { to: "/poda-de-arvores", label: "Poda de árvores" },
  { to: "/remocao-de-arvores", label: "Remoção de árvores" },
  { to: "/poda-e-remocao-de-palmeiras", label: "Palmeiras" },
  { to: "/rocada-e-limpeza-de-terreno", label: "Roçada e limpeza" },
  { to: "/autorizacao-para-corte-de-arvore", label: "Autorização SAMA" },
  { to: "/regiao-atendida", label: "Cidades atendidas" },
  { to: "/privacidade", label: "Privacidade" },
] as const;

const linkRodape =
  "inline-flex min-h-11 items-center rounded-md text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline";

/** Chamada final (sem formulário) + rodapé, os dois no verde-copa. */
export function ChamadaFinal({ location = "chamada_final", servico }: { location?: string; servico?: string }) {
  return (
    <section id="contato" className="on-copa bg-copa py-16 text-white lg:py-24">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 className="t-h2 !text-white">Mande a foto da árvore e receba o valor</h2>
          <p className="mt-4 max-w-[34rem] text-white/85">
            Diga o serviço, onde fica e quando precisa. Abrimos o WhatsApp com a mensagem pronta; é só anexar a foto.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-5">
          <FormOrcamento location={location} servico={servico} />
          <p className="text-[15px] text-white/80">
            <PhoneLink location={`${location}_ligar`} prefix="Ou ligue:" /> · {COMPANY.hoursShort}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const social: { icon: typeof Instagram; label: string; href: string }[] = [
    { icon: Instagram, label: "Instagram", href: String(COMPANY.instagram) },
    { icon: Facebook, label: "Facebook", href: String(COMPANY.facebook) },
  ].filter((s) => s.href !== "");

  return (
    <footer className="on-copa bg-copa pb-8 text-white">
      <div className="wrap border-t border-white/15 pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
          <div className="col-span-2 lg:col-span-1">
            <img
              src="/images/opt/icone3-rodape.webp"
              alt="RS Poda"
              width={134}
              height={112}
              loading="lazy"
              decoding="async"
              className="h-14 w-auto rounded-xl bg-white p-2"
            />
            <p className="mt-4 max-w-xs text-[15px] text-white/80">
              {COMPANY.name} · CNPJ {COMPANY.cnpj}
              <Pend n="19">razão social</Pend>
            </p>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <p className="text-[16px] font-bold text-white">Contato</p>
            <ul className="mt-3 space-y-1 text-[16px]">
              <li>
                <a href={PHONE_URL} onClick={() => trackPhoneClick("rodape")} className={linkRodape}>
                  <Phone aria-hidden="true" className="mr-2 size-5 text-broto" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  onClick={() => trackEmailClick("rodape")}
                  className={`${linkRodape} break-all`}
                >
                  <Mail aria-hidden="true" className="mr-2 size-5 shrink-0 text-broto" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-2 py-2 text-white/85">
                <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-broto" />
                {COMPANY.hours}. Emergência: ligue.
              </li>
              <li className="flex items-start gap-2 py-2 text-white/85">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-broto" />
                <span>
                  {COMPANY.street}, {COMPANY.cityBase}, {COMPANY.postalCode}
                </span>
              </li>
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkRodape}>
                    <s.icon aria-hidden="true" className="mr-2 size-5 text-broto" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[16px] font-bold text-white">Páginas</p>
            <ul className="mt-3 space-y-1 text-[16px]">
              {paginas.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className={linkRodape}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[16px] font-bold text-white">Empresas RS</p>
            <p className="mt-3 text-[15px] text-white/80">Mesma empresa, outros serviços.</p>
            <ul className="mt-1 space-y-1 text-[16px]">
              {EMPRESAS_RS.map((e) => (
                <li key={e.nome}>
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className={linkRodape}>
                    {e.nome}
                  </a>
                </li>
              ))}
            </ul>
            <Pend n="20">domínios</Pend>
          </div>
        </div>

        <p className="mt-10 border-t border-white/15 pt-5 text-[13px] text-white/70">
          © {new Date().getFullYear()} {COMPANY.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
