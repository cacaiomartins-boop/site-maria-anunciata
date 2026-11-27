import { createElement, Fragment, useRef, type ReactNode, type ElementType } from "react";
import { gsap, SplitText } from "../motion/setup";
import { useMM } from "../motion/hooks";

/** "texto *destaque* texto" -> destaque em <em>. */
export function rich(text: string): ReactNode {
  return text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>));
}
export function plain(text: string) {
  return text.replace(/\*/g, "");
}

/** Rótulo de seção: número + linha + texto. */
export function Eyebrow({ n, children, dark = false, className = "" }: { n?: string; children: ReactNode; dark?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useMM(ref, ({ motion }) => {
    if (!motion) return;
    const el = ref.current!;
    const line = el.querySelector("[data-eb-line]");
    const num = el.querySelector("[data-eb-n]");
    const label = el.querySelector("[data-eb-label]");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    tl.fromTo(line, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1.2 }, 0);
    if (num) tl.fromTo(num, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 1 }, 0);
    tl.fromTo(label, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 1.4, ease: "power3.out" }, 0);
  });
  return (
    <div ref={ref} className={`flex items-center gap-4 ${dark ? "text-sun-soft" : "text-blue"} ${className}`}>
      {n && (
        <span data-eb-n className="font-display text-[1.35rem] italic leading-none">
          {n}
        </span>
      )}
      <span data-eb-line className="h-px w-10 bg-current opacity-60" />
      <span data-eb-label className="text-[0.75rem] font-medium uppercase tracking-[0.3em]">
        {children}
      </span>
    </div>
  );
}

/** Título com entrada por linhas (SplitText com máscara). */
export function SplitHeading({
  as = "h2",
  children,
  className = "",
  start = "top 85%",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useMM(ref, ({ motion }) => {
    if (!motion) return;
    const el = ref.current!;
    gsap.set(el, { autoAlpha: 1 });
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.25,
          stagger: 0.1,
          ease: "silk",
          scrollTrigger: { trigger: el, start, once: true },
        }),
    });
  });
  return createElement(as, { ref, "data-reveal": "", className }, children);
}

/** Revela os filhos [data-reveal-item] (ou o próprio bloco) ao entrar na tela. */
export function Reveal({
  children,
  className = "",
  y = 36,
  stagger = 0.12,
  start = "top 82%",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
  start?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useMM(ref, ({ motion }) => {
    if (!motion) return;
    const el = ref.current!;
    const items = el.querySelectorAll("[data-reveal-item]");
    const targets = items.length ? Array.from(items) : [el];
    gsap.set(el, { autoAlpha: 1 });
    gsap.fromTo(
      targets,
      { autoAlpha: 0, y },
      { autoAlpha: 1, y: 0, duration: 1.2, stagger, ease: "silk", scrollTrigger: { trigger: el, start, once: true } },
    );
  });
  return createElement(as, { ref, "data-reveal": "", className }, children);
}

/** Foto com revelação por clip-path. */
export function ImageReveal({
  src,
  alt,
  className = "",
  imgClass = "",
  width,
  height,
  position = "50% 20%",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClass?: string;
  width?: number;
  height?: number;
  position?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useMM(ref, ({ motion }) => {
    if (!motion) return;
    const el = ref.current!;
    const img = el.querySelector("img");
    gsap.set(el, { autoAlpha: 1 });
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } })
      .fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "breath" }, 0)
      .fromTo(img, { scale: 1.18 }, { scale: 1, duration: 2, ease: "silk" }, 0);
  });
  return (
    <div ref={ref} data-reveal className={className}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover ${imgClass}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}

export function SectionTitle({ n, label, title, dark = false, className = "" }: { n: string; label: string; title: string; dark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <Eyebrow n={n} dark={dark}>
        {label}
      </Eyebrow>
      <SplitHeading className="h2-section">{rich(title)}</SplitHeading>
    </div>
  );
}
