import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { gsap, SplitText, whenIntroDone, FORCE_MOTION } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { clinic, hero } from "../data/clinic";
import { themes } from "../data/themes";
import { rich } from "./ui";
import { Flower } from "./Flower";
import { WhatsAppButton } from "./WhatsAppButton";
import { ThemeIcon } from "./ThemeIcon";
import { SectionLink } from "./Header";
import { FitBox } from "./FitBox";

const heroCards = ["dependencia-emocional", "terapia-de-casal", "ansiedade-panico-fobias"].map((s) => themes.find((t) => t.slug === s)!);
const cardPhrase: Record<string, string> = {
  "dependencia-emocional": "Recuperar a sua voz nas relações",
  "terapia-de-casal": "Voltar a conversar de verdade",
  "ansiedade-panico-fobias": "Uma mente mais leve",
};

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const underline = useRef<SVGSVGElement>(null);
  const textCol = useRef<HTMLDivElement>(null);

  // Posiciona o sublinhado à mão sob o trecho em itálico
  useEffect(() => {
    const place = () => {
      const h = h1.current, u = underline.current, c = textCol.current;
      if (!h || !u || !c) return;
      const em = h.querySelector("em");
      if (!em) return;
      const rects = em.getClientRects();
      const last = rects[rects.length - 1];
      if (!last) return;
      const cr = c.getBoundingClientRect();
      const fs = parseFloat(getComputedStyle(h).fontSize);
      u.style.left = `${last.left - cr.left - 0.08 * fs}px`;
      u.style.top = `${last.top - cr.top + 0.78 * last.height}px`;
      u.style.width = `${last.width + 0.16 * fs}px`;
      u.style.height = `${0.27 * fs}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    if (h1.current) ro.observe(h1.current);
    const mo = new MutationObserver(place);
    if (h1.current) mo.observe(h1.current, { childList: true, subtree: true });
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    const t = window.setTimeout(place, 1800);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", place);
      window.clearTimeout(t);
    };
  }, []);

  useMM(root, ({ motion, desktop, fine }) => {
    if (!motion) return;
    const el = root.current!;
    const q = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s);
    const qa = (s: string) => Array.from(el.querySelectorAll(s));
    const frame = q("[data-hero-frame]")!;
    const photo = q("[data-hero-photo]")!;
    const shadow = q("[data-hero-shadow]");
    const ghost = q("[data-ghost]");
    const eyebrow = q("[data-hero-eyebrow]");
    const eyLine = q("[data-hero-eyline]");
    const arc = q<SVGPathElement>("[data-hero-arc]");
    const arcDot = q("[data-hero-arcdot]");
    const sub = q("[data-hero-sub]");
    const ctas = qa("[data-hero-cta]");
    const cards = qa("[data-hero-card]");
    const cue = q("[data-hero-cue]");
    const cueLine = q("[data-hero-cueline]");
    const cueText = q("[data-hero-cuetext]");
    const strokes = qa("[data-hero-ul] path");
    const title = h1.current!;

    gsap.set(Array.from(el.querySelectorAll("[data-hero-in]")).filter((n) => n !== title), { autoAlpha: 1 });
    // estado inicial
    gsap.set(frame, { clipPath: "inset(38% 22% 0% 22% round 50cqw 50cqw 32px 32px)" });
    gsap.set(photo, { scale: 1.16, filter: "blur(14px)" });
    gsap.set([shadow, ghost, sub, ...cards, ...ctas, cueText].filter(Boolean) as Element[], { autoAlpha: 0 });
    gsap.set(strokes, { drawSVG: "0% 0%" });
    if (arc) gsap.set(arc, { drawSVG: "0% 0%" });
    if (arcDot) gsap.set(arcDot, { scale: 0 });
    if (cueLine) gsap.set(cueLine, { scaleY: 0, transformOrigin: "50% 0%" });
    if (eyLine) gsap.set(eyLine, { scaleX: 0, transformOrigin: "0% 50%" });
    if (eyebrow) gsap.set(eyebrow, { autoAlpha: 0 });

    let split: SplitText | null = null;
    let tl: gsap.core.Timeline | null = null;
    const stop = whenIntroDone(() => {
      split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap.set(split.lines, { yPercent: 140, rotate: 2, transformOrigin: "0% 100%" });
      gsap.set(title, { autoAlpha: 1 });
      tl = gsap.timeline({
        onComplete: () => {
          gsap.set(frame, { clearProps: "clipPath" });
        },
      });
      tl.to(frame, { clipPath: "inset(0% 0% 0% 0% round 50cqw 50cqw 32px 32px)", duration: 1.6, ease: "breath" }, 0)
        .to(photo, { scale: 1, duration: 2.2 }, 0)
        .to(photo, { filter: "blur(0px)", duration: 1.6, ease: "power2.out" }, 0)
        .to(shadow, { autoAlpha: 1, duration: 1.6 }, 0.2)
        .to(ghost, { autoAlpha: 1, duration: 2.4, ease: "breath" }, 0.2)
        .to(eyebrow, { autoAlpha: 1, duration: 1.6, ease: "power3.out" }, 0.15)
        .to(eyLine, { scaleX: 1, duration: 1.2 }, 0.15)
        .to(arc, { drawSVG: "0% 100%", duration: 1.9, ease: "power2.inOut" }, 0.55)
        .to(arcDot, { scale: 1, duration: 0.8, ease: "back.out(2)" }, 1.35)
        .to(split.lines, { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, delay: 0.35 }, 0)
        .fromTo(sub, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.95)
        .fromTo(ctas, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.5, stagger: 0.08, clearProps: "transform" }, 1.05)
        .fromTo(cards, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.12 }, 1.25);
      strokes.forEach((p, i) => tl!.to(p, { drawSVG: "0% 100%", duration: 1.1, ease: "power2.inOut" }, 1.5 + i * 0.22));
      if (cueLine) tl.to(cueLine, { scaleY: 1, duration: 1.4 }, 1.6);
      if (cueText) tl.fromTo(cueText, { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 1.1 }, 1.95);
    });

    // seta do cue
    const arrow = q("[data-cue-arrow]");
    const bounce = arrow ? gsap.to(arrow, { y: 4, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: -1 }) : null;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? bounce?.play() : bounce?.pause()));
    io.observe(el);

    // parallax na rolagem (desktop)
    if (desktop) {
      const tlp = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 } });
      tlp.to(q("[data-hero-portrait]"), { yPercent: 10, scale: 1.05, ease: "none" }, 0);
      const th = textCol.current?.offsetHeight ?? 0;
      tlp.to([textCol.current, cue].filter(Boolean) as Element[], { y: -0.14 * th, ease: "none" }, 0);
      cards.forEach((c, i) => tlp.to(c, { yPercent: -(6 + 5 * i), ease: "none" }, 0));
    }

    // parallax do mouse
    let cleanupMouse: (() => void) | undefined;
    if (fine) {
      const qx = gsap.quickTo(photo, "xPercent", { duration: 1.8, ease: "power3.out" });
      const qy = gsap.quickTo(photo, "yPercent", { duration: 1.8, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        qx(-(1.6 * (e.clientX / innerWidth - 0.5)));
        qy(-(1.2 * (e.clientY / innerHeight - 0.5)));
      };
      window.addEventListener("pointermove", move);
      cleanupMouse = () => window.removeEventListener("pointermove", move);
    }

    return () => {
      stop();
      io.disconnect();
      cleanupMouse?.();
      split?.revert();
      tl?.kill();
    };
  });

  void FORCE_MOTION;

  return (
    <section
      id="inicio"
      ref={root}
      className="relative isolate overflow-clip pt-[6.75rem] pb-14 sm:pt-32 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pt-[clamp(4.5rem,12svh,6.5rem)] lg:pb-4"
      style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, var(--color-cream) 55%, var(--color-blush) 150%)" }}
    >
      <div data-ghost className="pointer-events-none absolute -right-40 top-[42%] -z-10 sm:top-[8%] w-[36rem] max-w-none opacity-[0.06] sm:w-[58rem] sm:opacity-[0.13]">
        <Flower multi strokeWidth={1.4} className="w-full" />
      </div>
      <div className="container-site lg:max-w-[96rem]">
       <FitBox>
        <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:grid-rows-[1fr_auto] lg:gap-x-8">
        <div ref={textCol} data-hero-text className="relative min-w-0 lg:self-center">
          <div data-hero-in data-hero-eyebrow className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[.72rem] font-medium uppercase tracking-[0.3em] text-blue sm:text-[.75rem]">
            <span data-hero-eyline className="h-px w-8 shrink-0 bg-current sm:w-14" />
            {hero.eyebrow.map((w, i) => (
              <span key={w} className="flex items-center gap-3">
                {i > 0 && <span className="size-[3px] rounded-full bg-current" />}
                {w}
              </span>
            ))}
          </div>

          <h1
            ref={h1}
            data-hero-in
            className="mt-[clamp(1rem,3svh,1.75rem)] max-w-[7em] text-[clamp(2.6rem,11.5vw,4.25rem)] font-medium leading-[.98] tracking-[-0.015em] lg:max-w-none lg:text-[clamp(2.1rem,min(4.6vw,7svh),5.25rem)] [&_em]:text-pink"
          >
            {rich(hero.title)}
          </h1>
          <svg
            ref={underline}
            data-hero-ul
            viewBox="0 0 400 26"
            preserveAspectRatio="none"
            fill="none"
            stroke="var(--color-sun)"
            strokeLinecap="round"
            className="pointer-events-none absolute"
            aria-hidden="true"
          >
            <path d="M3 17.2C64 11.4 142 8.2 220 8.8c62 .5 118 3.5 177 8.6" strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
            <path d="M54 21.8c78-4.6 164-6.2 262-3.2" strokeWidth="1.25" opacity=".6" vectorEffect="non-scaling-stroke" />
          </svg>

          <p data-hero-in data-hero-sub className="mt-[clamp(.9rem,2.6svh,1.5rem)] max-w-[34rem] text-[1.1rem] leading-[1.6] text-text lg:text-[clamp(1rem,2.5svh,1.15rem)]">
            {hero.subtitle}
          </p>

          <div className="mt-[clamp(1rem,3.2svh,1.75rem)] flex flex-wrap items-center gap-x-7 gap-y-4">
            <span data-hero-in data-hero-cta>
              <WhatsAppButton size="lg" icon="arrow" message="geral">
                Começar meu processo
              </WhatsAppButton>
            </span>
            <span data-hero-in data-hero-cta>
              <SectionLink href="#processo" className="u-link text-pink">
                Como funciona
              </SectionLink>
            </span>
          </div>

          <p data-hero-in data-hero-cta className="mt-[clamp(.9rem,2.6svh,1.5rem)] text-[.9375rem] text-muted">
            {clinic.fullName.replace(" Ribeiro de Barros", "")} · {clinic.registry}
            <br />
            Terapia online para São Paulo e todo o Brasil
          </p>
        </div>

        <div data-hero-in data-hero-stage className="relative mx-auto mt-12 w-full min-w-0 max-w-[30rem] lg:mx-0 lg:mt-0 lg:flex lg:max-w-none lg:items-center lg:justify-center lg:gap-[clamp(.75rem,1.8vw,1.75rem)]">
          <div data-hero-portrait className="relative w-full @container lg:w-auto lg:min-w-0 lg:flex-1 lg:max-w-[min(36rem,calc((100svh_-_11rem)*0.8))]">
            <div className="relative aspect-[4/5]">
              <div data-hero-shadow className="absolute inset-x-[10%] -bottom-5 h-14 rounded-[50%] bg-blue-deep/25 blur-2xl" />
              <svg
                viewBox="0 0 100 125"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] overflow-visible sm:-inset-5 sm:h-[calc(100%+2.5rem)] sm:w-[calc(100%+2.5rem)] lg:-inset-6 lg:h-[calc(100%+3rem)] lg:w-[calc(100%+3rem)]"
              >
                <path data-hero-arc d="M0 125V50A50 50 0 0 1 100 50V125" stroke="var(--color-sun)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
              </svg>
              <span data-hero-arcdot className="absolute right-[-1.4rem] bottom-0 size-2.5 rounded-full bg-sun sm:right-[-2.2rem] lg:right-[-2.6rem]" />
              <div data-hero-frame className="absolute inset-0 overflow-hidden rounded-t-[50cqw] rounded-b-[2rem] bg-sand">
                <img
                  data-hero-photo
                  src={clinic.photo}
                  alt={clinic.photoAlt}
                  width={320}
                  height={320}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 22%" }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blue-deep/25 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/25" />
              </div>
            </div>
          </div>

          <ul className="no-scrollbar -mx-5 mt-8 flex snap-x gap-3 overflow-x-auto px-5 pb-2 lg:relative lg:z-10 lg:mx-0 lg:mt-0 lg:block lg:w-[12rem] lg:shrink-0 lg:space-y-3 lg:overflow-visible lg:p-0 xl:w-[13.5rem]">
            {heroCards.map((t, i) => (
              <li
                key={t.slug}
                data-hero-in
                data-hero-card
                className="w-[17.25rem] shrink-0 snap-start lg:w-full"
                data-i={i}
              >
                <Link
                  to={`/terapia/${t.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-white/60 bg-ivory/85 p-3 shadow-soft backdrop-blur lg:flex-col lg:items-start lg:gap-1.5 lg:p-[clamp(.55rem,1.6svh,.85rem)]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush/70 text-pink lg:size-[clamp(1.75rem,4.4svh,2.25rem)]">
                    <ThemeIcon name={t.icon} className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.1rem] font-medium leading-tight text-ink lg:text-[clamp(.9rem,2.4svh,1.05rem)]">{t.label}</span>
                    <span className="block text-[.8rem] leading-snug text-muted lg:text-[clamp(.68rem,1.7svh,.78rem)]">{cardPhrase[t.slug]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-hero-in data-hero-cue className="mt-10 hidden items-center gap-4 pt-4 lg:col-start-1 lg:mt-2 lg:flex lg:pb-0">
          <span data-hero-cueline className="h-10 w-px bg-blue/50" />
          <span className="grid size-8 place-items-center rounded-full border border-blue/30 text-blue">
            <ArrowDown data-cue-arrow className="size-4" aria-hidden="true" />
          </span>
          <span data-hero-cuetext className="font-display text-[1.1rem] italic text-muted">
            {hero.cue}
          </span>
        </div>
        </div>
       </FitBox>
      </div>
    </section>
  );
}
