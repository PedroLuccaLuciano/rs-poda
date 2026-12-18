import { useEffect, useState } from "react";

/**
 * Marcador de [CONFIRMAR #n]: só aparece no servidor de desenvolvimento com `?pend` na URL.
 * Em produção não renderiza nada. Lista completa em rs-poda/pendencias-dev.md.
 */
export function Pend({ n, children }: { n: string; children?: React.ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).has("pend")) setOn(true);
  }, []);
  if (!on) return null;
  return (
    <span className="ml-1 rounded-sm border border-dashed border-red-500 px-1 text-[11px] font-semibold text-red-600">
      [CONFIRMAR #{n}
      {children ? `: ${children}` : ""}]
    </span>
  );
}
