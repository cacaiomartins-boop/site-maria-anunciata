import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { gsap, ScrollTrigger } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { faq } from "../data/clinic";
import { Eyebrow, SplitHeading, rich } from "./ui";
import { FitBox } from "./FitBox";
import { WhatsAppButton } from "./WhatsAppButton";

export function FaqList({ items, columns = false }: { items: { q: string; a: string }[]; columns?: boolean }) {
  const [open, setOpen] = useState<number>(0);
  const uid = useId();
  const ref = useRef<HTMLDivElement>(null);

  useMM(ref, ({ motion }) => {
    if (!motion) return;
    const el = ref.current!;
    gsap.set(el, { autoAlpha: 1 });
    gsap.fromTo(el.querySelectorAll("li"), { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.07, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
  });

  const half = Math.ceil(items.length / 2);
  return (
    <div ref={ref} data-reveal className={columns ? "lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10" : ""}>
      {(columns ? [items.slice(0, half), items.slice(half)] : [items]).map((group, g) => (
        <ul key={g} className="border-b border-blue/25">
          {group.map((it, k) => {
            const i = g * (columns ? half : 0) + k;
            return renderItem(it, i);
          })}
        </ul>
      ))}
    </div>
  );

  function renderItem(it: { q: string; a: string }, i: number) {
        const isOpen = open === i;
        return (
          <li key={it.q} className="border-t border-blue/25">
            <h3 className="!text-[1rem]">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${uid}-${i}`}
                id={`${uid}-b${i}`}
                onClick={() => {
                  setOpen(isOpen ? -1 : i);
                  window.setTimeout(() => ScrollTrigger.refresh(), 750);
                }}
                className="group flex w-full items-center gap-5 py-7 text-left sm:gap-7 sm:py-8 lg:py-[clamp(.75rem,2.4svh,1.5rem)]"
              >
                <span className="w-7 shrink-0 font-display text-[1.2rem] italic text-blue">{String(i + 1).padStart(2, "0")}</span>
                <span className={`flex-1 font-display text-[1.35rem] font-medium leading-[1.25] transition-colors duration-500 group-hover:text-pink sm:text-[1.5rem] lg:text-[clamp(1.05rem,2.4svh,1.35rem)] ${isOpen ? "text-pink" : "text-ink"}`}>
                  {it.q}
                </span>
                <span className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-700 ease-[var(--ease-silk)] lg:size-10 ${isOpen ? "rotate-[135deg] border-pink bg-pink text-ivory" : "border-blue/35 text-blue"}`}>
                  <Plus className="size-5" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={`${uid}-${i}`} role="region" aria-labelledby={`${uid}-b${i}`} className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-silk)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                <p className={`max-w-prose pb-8 pl-12 pr-2 leading-[1.75] text-text transition-all duration-700 sm:pl-14 sm:pr-16 lg:pb-5 lg:text-[.95rem] lg:leading-[1.6] ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>{it.a}</p>
              </div>
            </div>
          </li>
        );
  }
}

export function Faq() {
  return (
    <section id="duvidas" className="fit-section relative overflow-clip bg-linen">
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Eyebrow n="07">Dúvidas</Eyebrow>
              <SplitHeading className="h2-section [&_em]:text-pink">{rich("Antes de começar, *talvez você se pergunte…*")}</SplitHeading>
              <p className="mt-6 max-w-[24rem] text-text">Se a sua dúvida não estiver aqui, me escreva. Respondo com calma e sem compromisso.</p>
              <div className="mt-6">
                <WhatsAppButton variant="outline" message="duvida">
                  Ainda tenho uma dúvida
                </WhatsAppButton>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={faq} columns />
            </div>
          </div>
        </FitBox>
      </div>
    </section>
  );
}
