import { useId } from "react";
import { EMBLEM_DOTS, EMBLEM_GRADIENT, EMBLEM_PATHS, EMBLEM_PSI_D, EMBLEM_VIEWBOX } from "./emblem-art";

// Flor de 6 pétalas em traço fino (uma só cor, herda a cor do texto).
const r1 = (n: number) => Math.round(n * 10) / 10;

function petal(a: [number, number], b: [number, number], w: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy;
  const p = (t: number, o: number): [number, number] => [a[0] + ux * L * t + nx * o, a[1] + uy * L * t + ux * o];
  const c1 = p(0.3, w), c2 = p(0.82, 0.62 * w), c3 = p(0.82, -0.62 * w), c4 = p(0.3, -w);
  return `M${r1(a[0])} ${r1(a[1])}C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(b[0])} ${r1(b[1])}C${r1(c3[0])} ${r1(c3[1])} ${r1(c4[0])} ${r1(c4[1])} ${r1(a[0])} ${r1(a[1])}Z`;
}

const CX = 300, CY = 250, R = 205;
const PETALS = Array.from({ length: 6 }, (_, i) => {
  const ang = ((i * 60 - 90) * Math.PI) / 180;
  return petal([CX, CY], [CX + R * Math.cos(ang), CY + R * Math.sin(ang)], 74);
});

export function Flower({ className = "", strokeWidth = 14 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="70 30 460 440" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PETALS.map((d, i) => (
        <path key={i} d={d} />
      ))}
      <circle cx={CX} cy={CY} r="16" fill="var(--color-sun)" stroke="none" />
    </svg>
  );
}

// Símbolo do site: cabeça de perfil em pontos com o Ψ no meio (arte enviada pela cliente, redesenhada em vetor).
// Mesmo desenho do favicon.svg e dos ícones PNG.
export function Emblem({ className = "" }: { className?: string }) {
  const gid = useId();
  return (
    <svg className={className} viewBox={EMBLEM_VIEWBOX} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" y1="8" x2="0" y2="226">
          {EMBLEM_GRADIENT.map(([o, c]) => (
            <stop key={o} offset={o} stopColor={c} />
          ))}
        </linearGradient>
      </defs>
      {EMBLEM_PATHS.map((p) => (
        <path key={p.d.slice(0, 24)} d={p.d} fill={p.fill.replace("#GRAD", `#${gid}`)} fillRule="evenodd" />
      ))}
      {EMBLEM_DOTS.map(([cx, cy, r, fill]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={fill} />
      ))}
    </svg>
  );
}

// Brilhinho de 4 pontas (enfeite). Pisca devagar; sem animação com "reduzir movimento".
export function Sparkle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg className={`twinkle ${className}`} style={delay ? { animationDelay: `${delay}s` } : undefined} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 0C12.9 7.2 16.8 11.1 24 12C16.8 12.9 12.9 16.8 12 24C11.1 16.8 7.2 12.9 0 12C7.2 11.1 11.1 7.2 12 0Z" />
    </svg>
  );
}

// Grupo de brilhinhos para os cantos das seções.
export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute z-[1] ${className}`}>
      <Sparkle className="absolute left-0 top-3 size-7 text-sun" />
      <Sparkle className="absolute left-9 top-0 size-4 text-blue" delay={1.2} />
      <Sparkle className="absolute left-14 top-9 size-5 text-sun" delay={2.1} />
    </div>
  );
}

// Símbolo grande e discreto, atrás do conteúdo.
export function PsiWatermark({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute z-0 text-blue/[0.07] ${className}`} viewBox="125 62 100 100" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={EMBLEM_PSI_D} fillRule="evenodd" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-blue shadow-soft ring-1 ring-blue/15">
        <Emblem className="size-[2.35rem]" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[1rem] font-medium uppercase tracking-[0.2em] sm:text-[1.08rem]">Maria Anunciata</span>
        <span className="mt-1.5 text-[0.7rem] font-medium uppercase tracking-[0.42em] text-muted">Psicóloga</span>
      </span>
    </span>
  );
}
