import { useRef } from "react";
import { gsap, SplitText } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { clinic, manifesto } from "../data/clinic";
import { Flower } from "./Flower";

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useMM(root, ({ motion, desktop }) => {
    if (!motion) return;
    const el = root.current!;
    const block = el.querySelector("[data-man-block]")!;
    const sentence = el.querySelector<HTMLElement>("[data-man-sentence]")!;
    const flower = el.querySelector("[data-man-flower] svg")!;
    const petals = Array.from(flower.querySelectorAll(".flower-petal"));
    const dot = Array.from(flower.querySelectorAll(".flower-dot, .flower-bdot"));
    const rules = Array.from(flower.querySelectorAll(".flower-rule"));
    const topLine = el.querySelector("[data-man-topline]");
    const labels = Array.from(el.querySelectorAll("[data-man-label]"));
    const quote = el.querySelector("[data-man-quote]")!;
    const values = Array.from(el.querySelectorAll("[data-man-value]"));

    // O bloco "abre" as laterais
    gsap.fromTo(
      block,
      { clipPath: "inset(0% 3% 0% 3% round 2.5rem 2.5rem 0rem 0rem)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0rem)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: true },
      },
    );

    const split = SplitText.create(sentence, { type: "words", wordsClass: "manifesto-word" });
    gsap.set(split.words, { opacity: 0.14 });
    gsap.set(petals, { drawSVG: "50% 50%" });
    gsap.set(dot, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(rules, { drawSVG: "100% 100%" });
    gsap.set(quote, { opacity: 0, y: 26 });
    gsap.set(values, { opacity: 0, y: 14 });
    gsap.set(topLine, { scaleX: 0, transformOrigin: "0% 50%" });
    gsap.set(labels, { opacity: 0 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: sentence,
        start: desktop ? "top 55%" : "top 82%",
        end: desktop ? "bottom+=40% 40%" : "bottom 40%",
        scrub: 0.8,
      },
    });
    tl.to(topLine, { scaleX: 1, duration: 0.16 }, 0)
      .to(labels, { opacity: 1, duration: 0.1, stagger: 0.04 }, 0)
      .to(split.words, { opacity: 1, stagger: { amount: 0.62 }, duration: 0.2 }, 0.02)
      .to(petals, { drawSVG: "0% 100%", duration: 0.4, stagger: 0.06, ease: "power1.inOut" }, 0.2)
      .to(dot, { scale: 1, duration: 0.1, ease: "back.out(2)" }, 0.6)
      .to(rules, { drawSVG: "0% 100%", duration: 0.13 }, 0.62)
      .to(quote, { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" }, 0.76)
      .to(values, { opacity: 1, y: 0, duration: 0.1, stagger: 0.03 }, 0.86);

    return () => split.revert();
  });

  return (
    <section id="manifesto" ref={root} data-theme="dark" className="relative bg-cream">
      <div
        data-man-block
        className="grain relative isolate overflow-hidden bg-blue-night py-16 text-ivory sm:py-24 lg:py-[clamp(4rem,13svh,11rem)]"
        style={{
          backgroundImage:
            "radial-gradient(60% 70% at 85% 20%, rgba(192,26,99,.38), transparent 60%), radial-gradient(55% 60% at 10% 95%, rgba(33,71,201,.55), transparent 65%)",
        }}
      >
        <div data-man-flower className="pointer-events-none absolute -right-10 top-1/2 w-[34rem] -translate-y-1/2 text-sun-soft opacity-[0.55] max-lg:opacity-20 lg:right-[-3rem] lg:w-[min(40rem,60svh)]">
          <Flower base strokeWidth={1.6} className="w-full" />
        </div>
        <div className="container-site relative z-10">
          <div className="flex items-center gap-5 text-[.75rem] font-medium uppercase tracking-[0.32em] text-sun-soft">
            <h2 data-man-label className="!font-sans !text-[.75rem] !font-medium !tracking-[0.32em] !text-sun-soft">
              Manifesto
            </h2>
            <span data-man-topline className="h-px flex-1 bg-sun-soft/40" />
            <span data-man-label className="hidden sm:inline">{clinic.name}</span>
          </div>
          <p
            data-man-sentence
            className="mt-[clamp(2rem,6svh,3.5rem)] max-w-[22ch] font-display text-[clamp(2rem,8.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ivory sm:max-w-[26ch] sm:text-[clamp(2rem,5.4vw,3.6rem)] lg:max-w-[24ch] lg:text-[clamp(2rem,min(4vw,6.4svh),4rem)]"
          >
            {manifesto.sentence}
          </p>
          <p data-man-quote className="mt-[clamp(1.5rem,4svh,2.5rem)] max-w-[32rem] font-display text-[1.35rem] italic leading-snug text-sun-soft sm:text-[1.6rem]">
            {manifesto.quote}
          </p>
          <ul className="mt-[clamp(1.5rem,4svh,2.5rem)] flex flex-wrap items-center gap-x-5 gap-y-2 text-[.78rem] font-medium uppercase tracking-[0.3em] text-ivory/90 sm:text-[.82rem]">
            {manifesto.values.map((v, i) => (
              <li key={v} data-man-value className="flex items-center gap-5">
                {i > 0 && <span aria-hidden="true" className="size-1.5 rotate-45 bg-sun" />}
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
