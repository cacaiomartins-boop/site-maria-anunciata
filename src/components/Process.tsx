import { useRef } from "react";
import { gsap, ScrollTrigger } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { process } from "../data/clinic";
import { Eyebrow, SplitHeading, Reveal, rich } from "./ui";
import { Flower } from "./Flower";
import { FitBox } from "./FitBox";
import { WhatsAppButton } from "./WhatsAppButton";

export function Process() {
  const root = useRef<HTMLElement>(null);

  useMM(root, ({ motion, desktop }) => {
    if (!motion) return;
    const el = root.current!;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const nodes = steps.map((s) => s.querySelector("[data-node-dot]")!);
    const rings = steps.map((s) => s.querySelector("[data-ring]")!);
    const lits = steps.map((s) => s.querySelector("[data-lit]")!);
    const segs = Array.from(el.querySelectorAll("[data-seg]"));
    const flower = el.querySelector("[data-proc-flower] svg")!;
    const petals = Array.from(flower.querySelectorAll(".flower-petal"));
    const dot = Array.from(flower.querySelectorAll(".flower-dot, .flower-bdot"));
    const glow = el.querySelector("[data-glow]")!;
    const track = el.querySelector("[data-track-x]")!;

    gsap.set(petals, { drawSVG: "50% 50%" });
    gsap.set(dot, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(nodes, { scale: 0 });
    gsap.set(lits, { autoAlpha: 0.55, y: 10 });

    if (desktop) {
      gsap.set(segs, { scaleX: 0, transformOrigin: "0% 50%" });
      gsap.set(glow, { autoAlpha: 0 });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: track, start: "top 70%", end: "bottom 65%", scrub: 0.6 } });
      let t = 0.08;
      steps.forEach((_, i) => {
        tl.to(nodes[i], { scale: 1, duration: 0.35, ease: "back.out(2)" }, t);
        tl.to(lits[i], { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, t);
        tl.fromTo(rings[i], { scale: 1, autoAlpha: 0.85 }, { scale: 2.1, autoAlpha: 0, duration: 1.4, ease: "power2.out" }, t);
        if (segs[i]) tl.to(segs[i], { scaleX: 1, duration: i === steps.length - 1 ? 0.6 : 1 }, t + 0.3);
        t += 0.3;
      });
      tl.to(glow, { autoAlpha: 0.7, duration: 0.8 }, t + 0.5)
        .to(petals, { drawSVG: "0% 100%", duration: 0.7, stagger: 0.12, ease: "power1.inOut" }, t + 0.5)
        .to(dot, { scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 1.2);
      return;
    }

    // Mobile: linha vertical
    const fill = el.querySelector("[data-vfill]");
    if (fill) gsap.fromTo(fill, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: track, start: "top 62%", end: "bottom 62%", scrub: 0.6 } });
    steps.forEach((s, i) => {
      ScrollTrigger.create({
        trigger: s,
        start: "center 62%",
        onEnter: () => {
          gsap.to(nodes[i], { scale: 1, duration: 0.6, ease: "back.out(2)" });
          gsap.to(lits[i], { autoAlpha: 1, y: 0, duration: 0.9 });
          gsap.fromTo(rings[i], { scale: 1, autoAlpha: 0.85 }, { scale: 2.1, autoAlpha: 0, duration: 1.4, ease: "power2.out" });
        },
        onLeaveBack: () => {
          gsap.to(nodes[i], { scale: 0, duration: 0.4 });
          gsap.to(lits[i], { autoAlpha: 0.55, y: 10, duration: 0.5 });
        },
      });
    });
    gsap.set(glow, { autoAlpha: 0.7 });
    gsap.timeline({ scrollTrigger: { trigger: flower, start: "top 60%", once: true } })
      .to(petals, { drawSVG: "0% 100%", duration: 1.3, stagger: 0.12, ease: "power2.inOut" }, 0)
      .to(dot, { scale: 1, duration: 0.5, ease: "back.out(2)" }, 0.9);
  });

  return (
    <section id="processo" ref={root} className="fit-section relative overflow-clip bg-linen">
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow n="04">Como funciona</Eyebrow>
              <SplitHeading className="h2-section max-w-[16ch] [&_em]:text-pink">{rich(process.title)}</SplitHeading>
            </div>
            <Reveal className="lg:col-span-5">
              <p className="max-w-[28rem] text-text">{process.text}</p>
            </Reveal>
          </div>

          <div data-track-x className="relative mt-14 lg:mt-[clamp(2rem,7svh,4.5rem)]">
            {/* linha vertical (mobile) */}
            <div className="absolute bottom-4 left-[1.375rem] top-4 w-px bg-blue/15 lg:hidden" aria-hidden="true">
              <div data-vfill className="h-full w-full bg-blue" />
            </div>
            <ol className="grid gap-10 lg:grid-cols-[repeat(4,minmax(0,1fr))_8rem] lg:gap-0">
              {process.steps.map((s, i) => (
                <li key={s.title} data-step className="relative pl-14 lg:pl-0 lg:pr-8">
                  <div data-lit className="mb-2 font-display text-[2.6rem] italic leading-none text-sun-ink lg:mb-0 lg:text-[clamp(2.4rem,6svh,3.4rem)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  {/* nó e segmento de linha */}
                  <div className="absolute left-[0.7rem] top-2 lg:relative lg:left-0 lg:top-0 lg:my-[clamp(.6rem,2svh,1.1rem)] lg:h-[22px]">
                    <span className="relative grid size-[22px] place-items-center rounded-full border border-blue bg-linen">
                      <span data-node-dot className="size-2 rounded-full bg-blue" />
                      <span data-ring className="pointer-events-none absolute inset-0 rounded-full border border-blue opacity-0" />
                    </span>
                    <span data-seg className="absolute left-[30px] top-1/2 hidden h-px bg-blue/40 lg:block lg:-right-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-[1.6rem] font-medium lg:text-[clamp(1.3rem,3.4svh,1.7rem)]">{s.title}</h3>
                  <p className="mt-2 text-[.98rem] leading-[1.55] text-text lg:text-[clamp(.88rem,2.1svh,.98rem)]">{s.text}</p>
                </li>
              ))}
              <li className="relative hidden items-center justify-center lg:flex">
                <span data-glow className="absolute size-28 rounded-full bg-sun/30 blur-2xl" aria-hidden="true" />
                <div data-proc-flower className="relative w-[4.4rem] text-blue">
                  <Flower multi strokeWidth={2} className="w-full" />
                </div>
              </li>
            </ol>
            <div className="mt-8 flex justify-center lg:hidden" data-proc-flower-m aria-hidden="true" />
          </div>

          <Reveal className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:mt-[clamp(1.5rem,5svh,3.5rem)]">
            <WhatsAppButton size="lg" message="processo">
              {process.cta}
            </WhatsAppButton>
            <p className="font-display text-[1.25rem] italic text-muted">{process.note}</p>
          </Reveal>
        </FitBox>
      </div>
    </section>
  );
}
