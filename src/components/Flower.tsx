// Marca: uma flor de 6 pétalas em traço fino (uma só cor, herda a cor do texto).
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

// Símbolo da psicologia (Ψ) dentro de um anel, como no cartão dela.
export function Psi({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="42" strokeWidth="3.5" />
      <path d="M30 26V46C30 59 39 65 50 65C61 65 70 59 70 46V26M50 20V80" strokeWidth="6" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Psi className="size-10 text-blue" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[1rem] font-medium uppercase tracking-[0.2em] sm:text-[1.08rem]">Maria Anunciata</span>
        <span className="mt-1.5 text-[0.6rem] font-medium uppercase tracking-[0.42em] text-muted">Psicóloga</span>
      </span>
    </span>
  );
}
