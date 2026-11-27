import { useRef, useState } from "react";
import { Pause, Play, Star } from "lucide-react";
import { gsap } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { clinic, reviews, reviewsNote } from "../data/clinic";
import { Eyebrow, SplitHeading, rich } from "./ui";
import { FitBox } from "./FitBox";

function Card({ r, hidden = false }: { r: (typeof reviews)[number]; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="flex w-[19rem] shrink-0 flex-col rounded-[1.5rem] border border-blue/10 bg-cream p-6 sm:w-[24rem] sm:p-7 lg:w-[clamp(18rem,30vw,24rem)] lg:p-[clamp(1rem,2.6svh,1.75rem)]"
    >
      <span data-quote className="block h-14 origin-bottom-left font-display text-[6rem] leading-[1] text-pink/70" aria-hidden="true">
        “
      </span>
      <blockquote className="font-display text-[1.2rem] leading-[1.35] text-ink sm:text-[1.3rem] lg:text-[clamp(1.05rem,2.6svh,1.3rem)]">{r.text}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 border-t border-blue/10 pt-5 mt-8">
        <span className="grid size-10 place-items-center rounded-full bg-blush font-display text-[1rem] font-semibold text-pink-deep">{r.initials.replace(/[^A-Z]/g, "").slice(0, 2)}</span>
        <span className="text-[.72rem] font-medium uppercase tracking-[0.22em] text-muted">{r.initials} · Doctoralia</span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const tween = useRef<gsap.core.Tween | null>(null);

  useMM(root, ({ motion }) => {
    if (!motion) return;
    const el = root.current!;
    const track = el.querySelector("[data-marquee]")!;
    const stars = el.querySelectorAll("[data-star]");
    const badge = el.querySelector("[data-badge]")!;
    const num = el.querySelector("[data-rating-num]")!;
    const wrap = el.querySelector("[data-marquee-wrap]")!;

    gsap.timeline({ scrollTrigger: { trigger: badge, start: "top 85%", once: true } })
      .fromTo(badge, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.2 }, 0)
      .fromTo(num, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.1 }, 0.2)
      .fromTo(stars, { scale: 0, rotate: -80 }, { scale: 1, rotate: 0, duration: 0.9, stagger: 0.07, ease: "back.out(2.4)" }, 0.25);
    gsap.fromTo(wrap, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.4, scrollTrigger: { trigger: wrap, start: "top 88%", once: true } });
    gsap.from(el.querySelectorAll("[data-quote]"), { yPercent: 35, rotate: -14, scale: 0.7, opacity: 0, duration: 2, stagger: 0.06, scrollTrigger: { trigger: wrap, start: "top 78%", once: true } });

    gsap.set(wrap, { overflow: "hidden" });
    const tw = gsap.to(track, { xPercent: -50, duration: 72, ease: "none", repeat: -1, paused: true });
    tween.current = tw;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) tw.play();
      else tw.pause();
    });
    io.observe(el);
    const enter = () => gsap.to(tw, { timeScale: 0, duration: 0.8, ease: "power2.out", overwrite: true });
    const leave = () => gsap.to(tw, { timeScale: 1, duration: 1.6, delay: 0.3, overwrite: true });
    wrap.addEventListener("pointerenter", enter);
    wrap.addEventListener("pointerleave", leave);
    wrap.addEventListener("focusin", enter);
    wrap.addEventListener("focusout", leave);
    return () => {
      io.disconnect();
      wrap.removeEventListener("pointerenter", enter);
      wrap.removeEventListener("pointerleave", leave);
      wrap.removeEventListener("focusin", enter);
      wrap.removeEventListener("focusout", leave);
      tween.current = null;
    };
  });

  const toggle = () => {
    const tw = tween.current;
    setPaused((p) => {
      const next = !p;
      if (tw) gsap.to(tw, { timeScale: next ? 0 : 1, duration: 0.6, overwrite: true });
      return next;
    });
  };

  return (
    <section id="avaliacoes" ref={root} className="fit-section relative overflow-clip bg-ivory">
      <div className="container-site w-full">
        <FitBox>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow n="06">Acolhimento</Eyebrow>
              <SplitHeading className="h2-section [&_em]:text-pink">{rich("O cuidado, *nas palavras de quem já passou por aqui.*")}</SplitHeading>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <a
                data-badge
                href={clinic.doctoralia}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-5 rounded-[1.5rem] border border-blue/15 bg-cream px-6 py-4 shadow-soft transition-shadow duration-500 hover:shadow-card"
              >
                <span data-rating-num className="font-display text-[3.25rem] font-medium leading-[.82] text-ink">
                  {clinic.rating.value}
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="flex gap-0.5 text-sun" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} data-star className="size-[1.05rem] fill-current" strokeWidth={0} />
                    ))}
                  </span>
                  <span className="text-[.85rem] text-text">
                    {clinic.rating.count} {clinic.rating.label} →
                    <span className="sr-only"> (abre em nova aba)</span>
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div data-marquee-wrap className="no-scrollbar -mx-5 mt-10 overflow-x-auto sm:-mx-10 lg:mx-[calc(50%-50vw)] lg:mt-[clamp(1.25rem,4svh,2.5rem)]">
            <div data-marquee className="flex w-max gap-5 pr-5">
              {reviews.map((r, i) => (
                <Card key={`a${i}`} r={r} />
              ))}
              {reviews.map((r, i) => (
                <Card key={`b${i}`} r={r} hidden />
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 lg:mt-[clamp(.75rem,2.5svh,1.5rem)]">
            <p className="max-w-[40rem] text-[.85rem] text-muted">{reviewsNote}</p>
            <button
              type="button"
              onClick={toggle}
              aria-pressed={paused}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-blue/25 px-4 text-[.85rem] text-blue"
            >
              {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
              Pausar o movimento das avaliações
            </button>
          </div>
        </FitBox>
      </div>
    </section>
  );
}
