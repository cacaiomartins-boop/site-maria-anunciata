import { forwardRef } from "react";

const r1 = (n: number) => Math.round(n * 10) / 10;

function petal(a: [number, number], b: [number, number], w: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy;
  const p = (t: number, o: number): [number, number] => [a[0] + ux * L * t + nx * o, a[1] + uy * L * t + ux * o];
  const c1 = p(0.3, w), c2 = p(0.82, 0.62 * w), c3 = p(0.82, -0.62 * w), c4 = p(0.3, -w);
  return (
    `M${r1(a[0])} ${r1(a[1])}C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(b[0])} ${r1(b[1])}` +
    `C${r1(c3[0])} ${r1(c3[1])} ${r1(c4[0])} ${r1(c4[1])} ${r1(a[0])} ${r1(a[1])}Z`
  );
}

// Flor da marca: 6 pétalas desenhadas por código (rosa, azul e amarelo, opostas com a mesma cor).
const CX = 300, CY = 250, R = 205;
export const PETALS = Array.from({ length: 6 }, (_, i) => {
  const ang = ((i * 60 - 90) * Math.PI) / 180;
  return petal([CX, CY], [CX + R * Math.cos(ang), CY + R * Math.sin(ang)], 74);
});
const PALETTE = ["var(--color-pink)", "var(--color-blue)", "var(--color-sun)"];

type Props = {
  className?: string;
  base?: boolean; // linhas e ponto na base
  multi?: boolean; // cores da marca; senão usa currentColor
  strokeWidth?: number;
  title?: string;
};

export const Flower = forwardRef<SVGSVGElement, Props>(function Flower(
  { className, base = false, multi = false, strokeWidth = 2, title },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={className}
      viewBox={base ? "-10 20 620 490" : "-10 20 620 460"}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {PETALS.map((d, i) => (
        <path
          key={i}
          className="flower-petal"
          d={d}
          vectorEffect="non-scaling-stroke"
          style={multi ? { stroke: PALETTE[i % 3] } : undefined}
        />
      ))}
      <circle className="flower-dot" cx={CX} cy={CY} r="16" fill={multi ? "var(--color-sun)" : "currentColor"} stroke="none" />
      {base && (
        <>
          <path className="flower-rule" d="M40 482H272" vectorEffect="non-scaling-stroke" />
          <path className="flower-rule" d="M560 482H328" vectorEffect="non-scaling-stroke" />
          <circle className="flower-bdot" cx="300" cy="482" r="10" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
});

/** Marca em texto: flor + nome em maiúsculas + profissão. */
export function Wordmark({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Flower multi strokeWidth={3} className={compact ? "w-9" : "w-10"} />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[.92rem] font-semibold uppercase tracking-[0.16em] min-[400px]:text-[1.05rem] min-[400px]:tracking-[0.22em] sm:text-[1.15rem]">
          Maria Anunciata
        </span>
        <span className="mt-1 font-sans text-[0.58rem] font-medium uppercase tracking-[0.42em] opacity-75">
          Psicóloga
        </span>
      </span>
    </span>
  );
}

/** Animação padrão de "florescer". Retorna a timeline. */
import { gsap } from "../motion/setup";
export function bloom(svg: Element, vars: gsap.TimelineVars = {}, slow = 1) {
  const tl = gsap.timeline(vars);
  const petals = svg.querySelectorAll(".flower-petal");
  const dot = svg.querySelectorAll(".flower-dot, .flower-bdot");
  const rules = svg.querySelectorAll(".flower-rule");
  tl.fromTo(petals, { drawSVG: "50% 50%" }, { drawSVG: "0% 100%", duration: 1.2 * slow, stagger: 0.12, ease: "power2.inOut" }, 0);
  tl.fromTo(dot, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.4 * slow);
  if (rules.length) tl.fromTo(rules, { drawSVG: "100% 100%" }, { drawSVG: "0% 100%", duration: 0.9, ease: "breath" }, 0.45 * slow);
  return tl;
}
