import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, getLenis } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { themes } from "../data/themes";
import { waLink, waText } from "../data/clinic";
import { Eyebrow, SplitHeading, rich } from "./ui";
import { Flower } from "./Flower";
import { ThemeIcon } from "./ThemeIcon";
import { WhatsAppButton } from "./WhatsAppButton";

const pad = (n: number) => String(n).padStart(2, "0");

export function Themes() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [idx, setIdx] = useState(1);
  const total = themes.length;

  useMM(root, ({ motion, desktop, fine }) => {
    const el = root.current!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const track = el.querySelector<HTMLElement>("[data-track]")!;

    // Hover avançado: marca-d'água de flor redesenha
    let offHover: (() => void) | undefined;
    if (motion && fine) {
      const handlers = cards.map((c) => {
        const marks = c.querySelectorAll(".flower-petal");
        const fn = () => marks.length && gsap.fromTo(marks, { drawSVG: "50% 50%" }, { drawSVG: "0% 100%", duration: 1.6, stagger: 0.09, ease: "breath", overwrite: true });
        c.addEventListener("pointerenter", fn);
        return () => c.removeEventListener("pointerenter", fn);
      });
      offHover = () => handlers.forEach((h) => h());
    }

    if (motion && desktop) {
      el.dataset.reel = "on";
      const head = el.querySelector<HTMLElement>("[data-head]")!;
      const distance = () => track.scrollWidth - el.clientWidth;
      const move: gsap.core.Tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        onUpdate(this: gsap.core.Tween) {
          const n = cards.filter((c) => c.getBoundingClientRect().left < innerWidth * 0.58).length;
          setIdx(Math.max(1, Math.min(total, n)));
          const bar = el.querySelector<HTMLElement>("[data-bar]");
          if (bar) bar.style.transform = `scaleX(${1 / total + (1 - 1 / total) * this.progress()})`;
        },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => "+=" + 0.8 * distance(),
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(head, { xPercent: 20, opacity: 0, ease: "none", scrollTrigger: { trigger: head, containerAnimation: move, start: "left 15%", end: "right 0%", scrub: true } });

      // Entrada de cada card
      const reveal = (c: HTMLElement, delay = 0) => {
        const art = c.querySelector("article")!;
        const inner = c.querySelector("[data-card-inner]")!;
        gsap
          .timeline({ delay })
          .fromTo(art, { clipPath: "circle(0% at 50% 100%)" }, { clipPath: "circle(140% at 50% 100%)", duration: 1.9, ease: "power3.inOut" }, 0)
          .fromTo(inner, { scale: 1.1, transformOrigin: "50% 100%" }, { scale: 1, duration: 2.1 }, 0);
      };
      cards.forEach((c, i) => {
        const art = c.querySelector("article")!;
        gsap.set(art, { clipPath: "circle(0% at 50% 100%)" });
        const left = c.getBoundingClientRect().left;
        if (left < innerWidth * 0.9) reveal(c, 0.15 + 0.16 * i);
        else
          ScrollTrigger.create({ trigger: c, containerAnimation: move, start: "left 90%", once: true, onEnter: () => reveal(c) });
      });

      // Foco por teclado leva o card ao centro
      const onFocus = (e: FocusEvent) => {
        const c = (e.target as HTMLElement).closest<HTMLElement>("[data-card]");
        const st = move.scrollTrigger;
        if (!c || !st) return;
        const cx = c.getBoundingClientRect().left + c.offsetWidth / 2 - innerWidth / 2;
        const target = Math.max(st.start, Math.min(st.end, window.scrollY + (cx / distance()) * (st.end - st.start)));
        const l = getLenis();
        if (l) l.scrollTo(target, { duration: 1.1 });
        else window.scrollTo({ top: target });
      };
      el.addEventListener("focusin", onFocus);
      return () => {
        el.removeEventListener("focusin", onFocus);
        offHover?.();
        delete el.dataset.reel;
        setIdx(1);
      };
    }

    // Mobile / tablet: rolagem horizontal nativa
    if (motion) {
      gsap.set(cards, { autoAlpha: 0, y: 36 });
      cards.forEach((c, i) =>
        gsap.to(c, { autoAlpha: 1, y: 0, duration: 1.2, delay: 0.14 * Math.min(i, 2), scrollTrigger: { trigger: c, start: "top 88%", once: true } }),
      );
    }
    return () => offHover?.();
  });

  const scrollBy = (dir: number) => {
    const l = list.current;
    if (!l) return;
    const w = (l.querySelector("[data-card]") as HTMLElement | null)?.offsetWidth ?? 320;
    l.scrollBy({ left: dir * (w + 24), behavior: "smooth" });
  };
  const onListScroll = () => {
    const l = list.current;
    if (!l || root.current?.dataset.reel === "on") return;
    const w = (l.querySelector("[data-card]") as HTMLElement | null)?.offsetWidth ?? 320;
    const i = Math.round(l.scrollLeft / (w + 24)) + 1;
    setIdx(Math.max(1, Math.min(total, i)));
    const bar = root.current?.querySelector<HTMLElement>("[data-bar]");
    const max = l.scrollWidth - l.clientWidth;
    if (bar) bar.style.transform = `scaleX(${1 / total + (1 - 1 / total) * (max ? l.scrollLeft / max : 0)})`;
  };

  const tens = Math.floor(idx / 10), ones = idx % 10;
  const tT = Math.floor(total / 10), tO = total % 10;

  return (
    <section id="como-ajudo" ref={root} className="theme-reel relative isolate overflow-clip bg-cream py-24 sm:py-28 lg:py-0">
      <div className="pointer-events-none absolute -bottom-40 -right-40 -z-10 w-[44rem] text-blue opacity-[0.07]">
        <Flower base strokeWidth={1.2} className="w-full" />
      </div>
      <div data-track className="theme-track">
        <div data-head className="theme-head container-site lg:px-0">
          <Eyebrow n="02">Como posso ajudar</Eyebrow>
          <SplitHeading className="h2-section max-w-[18ch] lg:!text-[clamp(2.25rem,3.3vw,3.4rem)]">
            {rich("Um espaço para compreender o que se repete *e construir outros caminhos.*")}
          </SplitHeading>
          <p className="mt-6 max-w-[30rem] text-text">
            Cada pessoa chega com a sua história. Estes são alguns dos temas que acompanho, com escuta cuidadosa e no tempo de cada um.
          </p>
        </div>

        <ul ref={list} onScroll={onListScroll} data-list className="theme-list no-scrollbar group/help">
          {themes.map((t, i) => (
            <li key={t.slug} data-card className="theme-card @container relative">
              <article className="theme-article grain relative h-full overflow-hidden rounded-t-[50cqw] rounded-b-[2rem] bg-ivory shadow-card" style={{ backgroundImage: "radial-gradient(70% 60% at 50% 0%, var(--color-linen), transparent)" }}>
                <div className="pointer-events-none absolute inset-2.5 rounded-t-[50cqw] rounded-b-[1.5rem] border border-blue/15" />
                <div data-card-inner className="relative flex h-full flex-col items-center px-6 pb-[clamp(1rem,2.6svh,1.75rem)] pt-[clamp(1.1rem,4svh,2.75rem)] text-center sm:px-8">
                  <span className="font-display text-[clamp(1.6rem,5svh,2.9rem)] italic leading-none text-blue tabular-nums">{pad(i + 1)}</span>
                  <span className="mt-[clamp(.3rem,1.2svh,.75rem)] grid size-[clamp(1.75rem,4.6svh,2.5rem)] place-items-center rounded-full bg-blush/60 text-pink">
                    <ThemeIcon name={t.icon} className="size-[55%]" />
                  </span>
                  <span className="mt-[clamp(.3rem,1.2svh,.75rem)] text-[clamp(.66rem,1.5svh,.78rem)] font-medium uppercase tracking-[0.22em] text-blue-deep">{t.label}</span>
                  <h3 className="mt-[clamp(.3rem,1.2svh,.75rem)] text-[clamp(1.1rem,3.4svh,1.65rem)] font-medium leading-[1.1] [&_em]:text-pink">{rich(t.question)}</h3>
                  <p className="mt-[clamp(.3rem,1.2svh,.75rem)] text-[clamp(.78rem,2svh,1rem)] leading-[1.45] text-text">{t.summary}</p>
                  <div className="mt-auto w-full pt-[clamp(.4rem,1.5svh,1rem)]">
                    <div className="mx-auto mb-[clamp(.3rem,1.2svh,1rem)] flex items-center justify-center gap-2 text-blue/45" aria-hidden="true">
                      <span className="h-px w-10 bg-current" />
                      <span className="size-1 rounded-full bg-current" />
                      <span className="h-px w-10 bg-current" />
                    </div>
                    <a
                      href={waLink(waText(`me identifiquei com o tema ${t.label}. Gostaria de agendar um horário.`))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-full items-center justify-center rounded-full border border-pink/40 text-[.92rem] font-medium text-pink transition-colors duration-500 hover:border-pink hover:bg-pink hover:text-ivory lg:h-[clamp(2.1rem,5.2svh,2.75rem)]"
                    >
                      {t.cta}
                      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
                    </a>
                    <Link to={`/terapia/${t.slug}`} className="u-link mt-[clamp(.25rem,1svh,.75rem)] text-[.9rem] text-blue">
                      Saiba mais <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="pointer-events-none absolute -bottom-8 left-1/2 w-40 -translate-x-1/2 text-blue opacity-0 transition-opacity duration-700 [.theme-card:hover_&]:opacity-[0.13]">
                    <Flower base strokeWidth={1.5} className="w-full" />
                  </div>
                </div>
              </article>
            </li>
          ))}
          <li data-card className="theme-card @container relative">
            <article className="theme-article grain relative h-full overflow-hidden rounded-t-[50cqw] rounded-b-[2rem] bg-blue-deep text-ivory shadow-card" data-theme="dark">
              <div data-card-inner className="relative flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
                <Flower multi={false} strokeWidth={1.6} className="w-24 text-sun-soft" />
                <h3 className="text-[1.65rem] text-ivory [&_em]:text-sun-soft">{rich("Não encontrou o *seu tema* aqui?")}</h3>
                <p className="text-[.98rem] text-ivory/80">Cada história é única. Conte para mim o que você está vivendo e vemos juntos como posso ajudar.</p>
                <WhatsAppButton variant="light" message="geral">
                  Conversar comigo
                </WhatsAppButton>
              </div>
            </article>
          </li>
        </ul>
      </div>

      <div className="theme-controls container-site mt-6 flex items-center gap-6 lg:px-0">
        {/* controles fora do trilho (o trilho recebe transform) */}
        <div className="contents">
          <div className="flex items-center gap-2 font-display text-[1.4rem] italic leading-none text-blue" aria-live="polite">
            <span className="theme-roll" aria-hidden="true">
              <span style={{ transform: `translateY(${-tens * 10}%)` }}>{"0123456789".split("").map((d) => <span key={d}>{d}</span>)}</span>
            </span>
            <span className="theme-roll" aria-hidden="true">
              <span style={{ transform: `translateY(${-ones * 10}%)` }}>{"0123456789".split("").map((d) => <span key={d}>{d}</span>)}</span>
            </span>
            <span className="text-blue/60">/ {pad(total)}</span>
            <span className="sr-only">
              Tema {idx} de {total}
            </span>
          </div>
          <div className="h-px flex-1 bg-blue/20">
            <div data-bar className="h-full origin-left bg-blue" style={{ transform: `scaleX(${1 / total})` }} />
          </div>
          <div className="flex gap-2 lg:hidden">
            <button type="button" onClick={() => scrollBy(-1)} aria-label="Tema anterior" disabled={idx <= 1} className="grid size-11 place-items-center rounded-full border border-blue/35 text-blue disabled:opacity-35">
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scrollBy(1)} aria-label="Próximo tema" disabled={idx >= total} className="grid size-11 place-items-center rounded-full border border-blue/35 text-blue disabled:opacity-35">
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <span className="hidden">{tT}{tO}</span>
      </div>
    </section>
  );
}
