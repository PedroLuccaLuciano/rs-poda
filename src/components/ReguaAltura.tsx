import { useEffect, useRef, useState } from "react";

// Desenhos prontos do designer (entregas-designer/regua-*.svg, design.md 7.2), em JSX.
// A única parte animada é <g className="alcance">: a seta de 30 m.

const ALT =
  "Comparação de alturas: casa de 2 andares cerca de 7 m, poste com fiação cerca de 10 m, palmeira-imperial cerca de 20 m, araucária adulta cerca de 28 m; a RS Poda trabalha até 30 m.";

const SVG_PROPS = {
  role: "img",
  "aria-label": ALT,
  className: "h-auto w-full",
  fill: "none",
  stroke: "#B9D36A",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function DesenhoCelular({ fase }: { fase: string }) {
  return (
    <svg {...SVG_PROPS} viewBox="0 0 360 392" width={360} height={392}>
<defs><linearGradient id="fio-some-cel" gradientUnits="userSpaceOnUse" x1="146" y1="0" x2="196" y2="0"><stop offset="0" stopColor="#B9D36A"/><stop offset="1" stopColor="#B9D36A" stopOpacity="0"/></linearGradient></defs>
<line x1="34" y1="336.0" x2="34" y2="48.0" vectorEffect="non-scaling-stroke"/>
<line x1="28" y1="336.0" x2="40" y2="336.0" vectorEffect="non-scaling-stroke"/>
<text x="24" y="341.0" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>0</text>
<line x1="28" y1="288.0" x2="40" y2="288.0" vectorEffect="non-scaling-stroke"/>
<text x="24" y="293.0" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>5</text>
<line x1="28" y1="240.0" x2="40" y2="240.0" vectorEffect="non-scaling-stroke"/>
<text x="24" y="245.0" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>10</text>
<line x1="28" y1="192.0" x2="40" y2="192.0" vectorEffect="non-scaling-stroke"/>
<text x="24" y="197.0" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>15</text>
<line x1="28" y1="144.0" x2="40" y2="144.0" vectorEffect="non-scaling-stroke"/>
<text x="24" y="149.0" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>20</text>
<line x1="28" y1="96.0" x2="40" y2="96.0" vectorEffect="non-scaling-stroke"/>
<text x="24" y="101.0" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>25</text>
<line x1="28" y1="48.0" x2="40" y2="48.0" vectorEffect="non-scaling-stroke"/>
<text x="24" y="53.0" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>30</text>
<line x1="34" y1="336.0" x2="356" y2="336.0" stroke="rgb(255 255 255 / 0.5)" vectorEffect="non-scaling-stroke"/>
<line x1="34" y1="48.0" x2="356" y2="48.0" stroke="rgb(255 255 255 / 0.7)" strokeDasharray="6 6" vectorEffect="non-scaling-stroke"/>
<g className="casa">
<path d="M43.68 336.0 V288.0 H112.32 V336.0" vectorEffect="non-scaling-stroke"/>
<path d="M39.06 288.0 L78 266.9 L116.94 288.0" vectorEffect="non-scaling-stroke"/>
<line x1="43.68" y1="312.0" x2="112.32" y2="312.0" vectorEffect="non-scaling-stroke"/>
<rect x="50.3" y="293.3" width="11.2" height="9.2" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="50.3" y="317.3" width="11.2" height="9.2" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="94.5" y="293.3" width="11.2" height="9.2" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="94.5" y="317.3" width="11.2" height="9.2" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="72.7" y="316.8" width="10.6" height="19.2" rx="2" vectorEffect="non-scaling-stroke"/>
</g>
<g className="poste">
<line x1="146" y1="336.0" x2="146" y2="240.0" strokeWidth="3.5" vectorEffect="non-scaling-stroke"/>
<line x1="131.5" y1="246.7" x2="160.5" y2="246.7" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<line x1="134.4" y1="246.7" x2="134.4" y2="241.7" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<line x1="146.0" y1="246.7" x2="146.0" y2="241.7" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<line x1="157.6" y1="246.7" x2="157.6" y2="241.7" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<path d="M134.4 241.7 Q 90.0 255.4 42 243.7" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
<path d="M134.4 241.7 Q 129.2 268.8 112.32 288.0" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
<path d="M157.6 241.7 Q 171.0 253.4 196 249.6" stroke="url(#fio-some-cel)" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
</g>
<g className="palmeira">
<path d="M205.1 336.0 C 206.1 316.8 207.3 278.4 207.3 180.5" vectorEffect="non-scaling-stroke"/>
<path d="M214.9 336.0 C 213.9 316.8 212.7 278.4 212.7 180.5" vectorEffect="non-scaling-stroke"/>
<path d="M207.3 180.5 L206.4 164.2 M212.7 180.5 L213.6 164.2 M207.3 180.5 H212.7" vectorEffect="non-scaling-stroke"/>
<path d="M210 164.2 Q 210.0 144.0 212.9 146.0" vectorEffect="non-scaling-stroke"/>
<path d="M210 164.2 Q 201.0 143.0 187.7 149.1" vectorEffect="non-scaling-stroke"/>
<path d="M210 164.2 Q 219.0 143.0 232.3 149.1" vectorEffect="non-scaling-stroke"/>
<path d="M210 164.2 Q 190.2 147.0 174.0 171.3" vectorEffect="non-scaling-stroke"/>
<path d="M210 164.2 Q 229.8 147.0 246.0 171.3" vectorEffect="non-scaling-stroke"/>
<path d="M210 164.2 Q 190.2 162.2 181.2 196.5" vectorEffect="non-scaling-stroke"/>
<path d="M210 164.2 Q 229.8 162.2 238.8 196.5" vectorEffect="non-scaling-stroke"/>
</g>
<g className="araucaria">
<path d="M283.9 336.0 L285.4 74.9 M288.1 336.0 L286.6 74.9" vectorEffect="non-scaling-stroke"/>
<line x1="286" y1="74.9" x2="286" y2="67.2" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 277.0 Q 267.9 273.8 253.0 287.3 Q 269.5 281.2 286.0 283.0" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 277.0 Q 304.1 273.8 319.0 287.3 Q 302.5 281.2 286.0 283.0" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 249.1 Q 269.8 246.1 256.6 258.5 Q 271.3 253.0 286.0 254.7" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 249.1 Q 302.2 246.1 315.4 258.5 Q 300.7 253.0 286.0 254.7" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 221.2 Q 271.8 218.3 260.2 229.6 Q 273.1 224.8 286.0 226.5" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 221.2 Q 300.2 218.3 311.8 229.6 Q 298.9 224.8 286.0 226.5" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 193.4 Q 273.9 190.7 264.0 200.9 Q 275.0 196.8 286.0 198.3" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 193.4 Q 298.1 190.7 308.0 200.9 Q 297.0 196.8 286.0 198.3" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 165.5 Q 276.0 163.0 267.9 172.0 Q 277.0 168.6 286.0 170.0" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 165.5 Q 296.0 163.0 304.1 172.0 Q 295.0 168.6 286.0 170.0" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 137.5 Q 278.3 135.3 272.0 143.2 Q 279.0 140.4 286.0 141.7" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 137.5 Q 293.7 135.3 300.0 143.2 Q 293.0 140.4 286.0 141.7" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 109.6 Q 280.8 107.6 276.5 114.3 Q 281.2 112.3 286.0 113.4" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 109.6 Q 291.2 107.6 295.5 114.3 Q 290.8 112.3 286.0 113.4" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 81.8 Q 283.8 80.0 282.0 85.6 Q 284.0 84.2 286.0 85.2" vectorEffect="non-scaling-stroke"/>
<path d="M286.0 81.8 Q 288.2 80.0 290.0 85.6 Q 288.0 84.2 286.0 85.2" vectorEffect="non-scaling-stroke"/>
</g>
<text x="78" y="358" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>casa</text>
<text x="78" y="376" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>7 m</text>
<text x="146" y="358" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>poste</text>
<text x="146" y="376" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>10 m</text>
<text x="210" y="358" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>palmeira</text>
<text x="210" y="376" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>20 m</text>
<text x="286" y="358" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>araucária</text>
<text x="286" y="376" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>28 m</text>
<g className="alcance" data-fase={fase}>
<line x1="344" y1="336.0" x2="344" y2="52.0" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
<path d="M337 62.0 L344 48.0 L351 62.0" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
</g>
    </svg>
  );
}

function DesenhoComputador({ fase }: { fase: string }) {
  return (
    <svg {...SVG_PROPS} viewBox="0 0 620 510" width={620} height={510}>
<defs><linearGradient id="fio-some-pc" gradientUnits="userSpaceOnUse" x1="262" y1="0" x2="350" y2="0"><stop offset="0" stopColor="#B9D36A"/><stop offset="1" stopColor="#B9D36A" stopOpacity="0"/></linearGradient></defs>
<line x1="46" y1="462" x2="46" y2="42" vectorEffect="non-scaling-stroke"/>
<line x1="40" y1="462" x2="52" y2="462" vectorEffect="non-scaling-stroke"/>
<text x="36" y="467" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>0</text>
<line x1="40" y1="392" x2="52" y2="392" vectorEffect="non-scaling-stroke"/>
<text x="36" y="397" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>5</text>
<line x1="40" y1="322" x2="52" y2="322" vectorEffect="non-scaling-stroke"/>
<text x="36" y="327" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>10</text>
<line x1="40" y1="252" x2="52" y2="252" vectorEffect="non-scaling-stroke"/>
<text x="36" y="257" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>15</text>
<line x1="40" y1="182" x2="52" y2="182" vectorEffect="non-scaling-stroke"/>
<text x="36" y="187" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>20</text>
<line x1="40" y1="112" x2="52" y2="112" vectorEffect="non-scaling-stroke"/>
<text x="36" y="117" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>25</text>
<line x1="40" y1="42" x2="52" y2="42" vectorEffect="non-scaling-stroke"/>
<text x="36" y="47" textAnchor="end" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "700 14px Archivo,sans-serif", fontVariantNumeric: "tabular-nums"}}>30</text>
<line x1="46" y1="462" x2="616" y2="462" stroke="rgb(255 255 255 / 0.5)" vectorEffect="non-scaling-stroke"/>
<line x1="46" y1="42" x2="616" y2="42" stroke="rgb(255 255 255 / 0.7)" strokeDasharray="6 6" vectorEffect="non-scaling-stroke"/>
<g className="casa">
<path d="M88 462 V392 H192 V462" vectorEffect="non-scaling-stroke"/>
<path d="M81 392 L140 361.2 L199 392" vectorEffect="non-scaling-stroke"/>
<line x1="88" y1="427.0" x2="192" y2="427.0" vectorEffect="non-scaling-stroke"/>
<rect x="98.0" y="400.0" width="17.0" height="14.0" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="98.0" y="435.0" width="17.0" height="14.0" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="165.0" y="400.0" width="17.0" height="14.0" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="165.0" y="435.0" width="17.0" height="14.0" rx="2" vectorEffect="non-scaling-stroke"/>
<rect x="132.0" y="434" width="16.0" height="28.0" rx="2" vectorEffect="non-scaling-stroke"/>
</g>
<g className="poste">
<line x1="262" y1="462" x2="262" y2="322" strokeWidth="3.5" vectorEffect="non-scaling-stroke"/>
<line x1="240.0" y1="331.8" x2="284.0" y2="331.8" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<line x1="244.4" y1="331.8" x2="244.4" y2="326.8" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<line x1="262.0" y1="331.8" x2="262.0" y2="326.8" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<line x1="279.6" y1="331.8" x2="279.6" y2="326.8" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
<path d="M244.4 326.8 Q 154.0 344.4 54 328.8" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
<path d="M244.4 326.8 Q 227.0 364.0 192 392" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
<path d="M279.6 326.8 Q 306.0 341.6 350 336.0" stroke="url(#fio-some-pc)" strokeWidth="1.25" vectorEffect="non-scaling-stroke"/>
</g>
<g className="palmeira">
<path d="M378.5 462 C 379.8 434 381.4 378 381.4 235.2" vectorEffect="non-scaling-stroke"/>
<path d="M391.5 462 C 390.2 434 388.6 378 388.6 235.2" vectorEffect="non-scaling-stroke"/>
<path d="M381.4 235.2 L380.2 211.4 M388.6 235.2 L389.8 211.4 M381.4 235.2 H388.6" vectorEffect="non-scaling-stroke"/>
<path d="M385 211.4 Q 385.0 182.0 389.5 184.0" vectorEffect="non-scaling-stroke"/>
<path d="M385 211.4 Q 371.0 181.0 350.3 189.3" vectorEffect="non-scaling-stroke"/>
<path d="M385 211.4 Q 399.0 181.0 419.7 189.3" vectorEffect="non-scaling-stroke"/>
<path d="M385 211.4 Q 354.2 186.4 329.0 221.7" vectorEffect="non-scaling-stroke"/>
<path d="M385 211.4 Q 415.8 186.4 441.0 221.7" vectorEffect="non-scaling-stroke"/>
<path d="M385 211.4 Q 354.2 208.5 340.2 258.4" vectorEffect="non-scaling-stroke"/>
<path d="M385 211.4 Q 415.8 208.5 429.8 258.4" vectorEffect="non-scaling-stroke"/>
</g>
<g className="araucaria">
<path d="M501.8 462 L504.4 81.2 M508.2 462 L505.6 81.2" vectorEffect="non-scaling-stroke"/>
<line x1="505" y1="81.2" x2="505" y2="70" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 375.9 Q 477.5 371.0 455.0 391.0 Q 480.0 382.2 505.0 385.0" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 375.9 Q 532.5 371.0 555.0 391.0 Q 530.0 382.2 505.0 385.0" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 344.3 Q 479.8 339.6 459.2 358.3 Q 482.1 350.3 505.0 353.0" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 344.3 Q 530.2 339.6 550.8 358.3 Q 527.9 350.3 505.0 353.0" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 312.6 Q 482.2 308.2 463.5 325.5 Q 484.2 318.3 505.0 320.8" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 312.6 Q 527.8 308.2 546.5 325.5 Q 525.8 318.3 505.0 320.8" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 281.0 Q 484.6 276.8 467.8 292.8 Q 486.4 286.4 505.0 288.8" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 281.0 Q 525.4 276.8 542.2 292.8 Q 523.6 286.4 505.0 288.8" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 249.4 Q 487.0 245.4 472.3 260.1 Q 488.7 254.5 505.0 256.8" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 249.4 Q 523.0 245.4 537.7 260.1 Q 521.3 254.5 505.0 256.8" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 217.7 Q 489.6 214.0 476.9 227.3 Q 491.0 222.5 505.0 224.6" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 217.7 Q 520.4 214.0 533.1 227.3 Q 519.0 222.5 505.0 224.6" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 186.1 Q 492.2 182.6 481.7 194.6 Q 493.4 190.6 505.0 192.6" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 186.1 Q 517.8 182.6 528.3 194.6 Q 516.6 190.6 505.0 192.6" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 154.5 Q 495.0 151.2 486.7 161.9 Q 495.9 158.7 505.0 160.6" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 154.5 Q 515.0 151.2 523.3 161.9 Q 514.1 158.7 505.0 160.6" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 122.8 Q 498.0 119.8 492.2 129.1 Q 498.6 126.7 505.0 128.4" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 122.8 Q 512.0 119.8 517.8 129.1 Q 511.4 126.7 505.0 128.4" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 91.2 Q 501.7 88.4 499.0 96.4 Q 502.0 94.8 505.0 96.4" vectorEffect="non-scaling-stroke"/>
<path d="M505.0 91.2 Q 508.3 88.4 511.0 96.4 Q 508.0 94.8 505.0 96.4" vectorEffect="non-scaling-stroke"/>
</g>
<text x="140" y="488" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>casa · 7 m</text>
<text x="262" y="488" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>poste · 10 m</text>
<text x="385" y="488" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>palmeira · 20 m</text>
<text x="505" y="488" textAnchor="middle" stroke="none" fill="rgb(255 255 255 / 0.78)" style={{font: "600 14px Barlow,sans-serif"}}>araucária · 28 m</text>
<g className="alcance" data-fase={fase}>
<line x1="596" y1="462" x2="596" y2="46" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
<path d="M589 56 L596 42 L603 56" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
</g>
    </svg>
  );
}

/** Régua de altura. Mostra tudo desde o início; só a seta de alcance anima, uma vez. */
export function ReguaAltura() {
  const ref = useRef<HTMLDivElement>(null);
  const [fase, setFase] = useState<"parado" | "armado" | "vai">("parado");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) return; // já está à vista: não arma
    setFase("armado");
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setFase("vai");
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className="lg:hidden">
        <DesenhoCelular fase={fase} />
      </div>
      <div className="hidden lg:block">
        <DesenhoComputador fase={fase} />
      </div>
    </div>
  );
}
