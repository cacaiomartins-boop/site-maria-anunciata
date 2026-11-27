import { useRef } from "react";
import { gsap } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { about, clinic } from "../data/clinic";
import { Eyebrow, SplitHeading, Reveal, rich } from "./ui";
import { Flower } from "./Flower";
import { FitBox } from "./FitBox";
import { WhatsAppButton } from "./WhatsAppButton";

function Seal({ className = "" }: { className?: string }) {
  const id = "seal-path";
  const text = `PSICÓLOGA · ${clinic.registry} · TERAPIA ONLINE · SÃO PAULO · `;
  return (
    <div className={`${className} grid size-[8rem] place-items-center rounded-full bg-ivory shadow-soft sm:size-[9.5rem]`} data-seal>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full text-blue-deep" aria-hidden="true">
        <defs>
          <path id={id} d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
        </defs>
        <g data-seal-ring style={{ transformOrigin: "100px 100px" }}>
          <text fill="currentColor" fontSize="13.4" fontWeight="500" letterSpacing="3" fontFamily="Jost, sans-serif">
            <textPath href={`#${id}`}>{text}</textPath>
          </text>
        </g>
      </svg>
      <Flower multi strokeWidth={3} className="size-12" />
    </div>
  );
}

export function About() {
  const root = useRef<HTMLElement>(null);

  useMM(root, ({ motion }) => {
    if (!motion) return;
    const el = root.current!;
    const arch = el.querySelector("[data-arch]")!;
    const flower = el.querySelector("[data-arch-flower] svg")!;
    const petals = Array.from(flower.querySelectorAll(".flower-petal"));
    const dot = Array.from(flower.querySelectorAll(".flower-dot, .flower-bdot"));
    const rules = Array.from(flower.querySelectorAll(".flower-rule"));
    const quoteLines = Array.from(el.querySelectorAll("[data-arch-line]"));
    const seal = el.querySelector("[data-seal]")!;
    const ring = el.querySelector("[data-seal-ring]")!;
    const stat = el.querySelector("[data-stat]")!;
    const num = el.querySelector<HTMLElement>("[data-stat-num]")!;

    gsap.fromTo(
      arch,
      { clipPath: "inset(38% 22% 0% 22% round 999px 999px 28px 28px)" },
      { clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)", duration: 1.6, ease: "breath", scrollTrigger: { trigger: arch, start: "top 85%", once: true } },
    );
    gsap.set(petals, { drawSVG: "50% 50%" });
    gsap.set(dot, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(rules, { drawSVG: "100% 100%" });
    gsap
      .timeline({ scrollTrigger: { trigger: arch, start: "top 75%", end: "center 40%", scrub: 0.8 } })
      .to(petals, { drawSVG: "0% 100%", stagger: 0.12, ease: "power1.inOut" }, 0)
      .to(dot, { scale: 1, ease: "back.out(2)" }, ">-0.2")
      .to(rules, { drawSVG: "0% 100%" }, "<");
    gsap.fromTo(quoteLines, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.14, scrollTrigger: { trigger: arch, start: "top 55%", once: true } });

    gsap.fromTo(seal, { scale: 0.4, rotate: -120, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 1.8, scrollTrigger: { trigger: arch, start: "top 90%", once: true } });
    const spin = gsap.to(ring, { rotation: 360, duration: 36, ease: "none", repeat: -1 });
    let back: gsap.core.Tween | undefined;
    const onScroll = () => {
      /* acelera com a velocidade da rolagem */
    };
    void onScroll;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? spin.play() : spin.pause()));
    io.observe(seal);
    let lastY = window.scrollY, lastT = performance.now();
    const speed = () => {
      const now = performance.now();
      const v = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT) * 1000;
      lastY = window.scrollY;
      lastT = now;
      spin.timeScale(1 + Math.min(v / 400, 6));
      back?.kill();
      back = gsap.to(spin, { timeScale: 1, duration: 1.8, ease: "power2.out", delay: 0.1 });
    };
    window.addEventListener("scroll", speed, { passive: true });

    gsap.fromTo(stat, { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 1.3, delay: 0.35, scrollTrigger: { trigger: stat, start: "top 90%", once: true } });
    const o = { v: 0 };
    gsap.to(o, { v: clinic.years, duration: 2.2, delay: 0.45, ease: "power2.out", scrollTrigger: { trigger: stat, start: "top 90%", once: true }, onUpdate: () => (num.textContent = String(Math.round(o.v))) });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", speed);
      back?.kill();
    };
  });

  const [lead, ...rest] = [about.quoteLead, about.quoteRest];

  return (
    <section id="sobre" ref={root} className="relative overflow-x-clip fit-section" style={{ background: "linear-gradient(180deg, var(--color-ivory) 0%, var(--color-ivory) 30%, var(--color-cream) 100%)" }}>
      <div className="container-site w-full">
        <FitBox>
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-[min(30rem,calc((100svh_-_14rem)*0.8))]">
              <div data-arch className="grain @container relative">
                <div className="relative rounded-t-[999px] rounded-b-[1.75rem] border border-blue/20 bg-cream p-2" data-arch-box>
                  <div className="rounded-t-[999px] rounded-b-[1.4rem] border border-blue/20 px-[13%] pb-[14%] pt-[20%] text-center">
                    <div data-arch-flower className="mx-auto w-[62%] text-blue">
                      <Flower base multi strokeWidth={1.5} className="w-full" />
                    </div>
                    <p className="mt-6 font-display text-[clamp(1.3rem,2.1vw,1.85rem)] leading-[1.3] text-ink">
                      <span data-arch-line className="block">{lead}</span>
                      {rest.map((r) => (
                        <span key={r} data-arch-line className="mt-2 block text-[.86em] text-ink/75">
                          {r}
                        </span>
                      ))}
                    </p>
                    <p data-arch-line className="mt-6 text-[.78rem] font-medium uppercase tracking-[0.28em] text-blue-deep">
                      Maria Anunciata · Psicóloga
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative -mt-8 flex items-end justify-between gap-3 px-1 sm:-mt-10 sm:px-2">
                <Seal className="relative shrink-0" />
                <div data-stat className="relative rounded-[1.5rem] border border-white/60 bg-ivory/75 px-4 py-3.5 shadow-soft backdrop-blur-xl sm:px-6 sm:py-5">
                  <div className="flex items-baseline gap-1 font-display font-medium leading-[.9] tabular-nums text-blue">
                    <span className="text-[2.4rem] sm:text-[3.6rem]">+<span data-stat-num>{clinic.years}</span></span>
                  </div>
                  <div className="mt-1 text-[.875rem] text-ink sm:text-[.98rem]">anos de experiência</div>
                  <div className="font-display text-[1rem] italic text-muted">na clínica</div>
                </div>
              </div>
            </div>

            <div>
              <Eyebrow n="03">Quem vai caminhar com você</Eyebrow>
              <SplitHeading className="h2-section [&_em]:text-pink">{rich(about.title)}</SplitHeading>
              <Reveal className="mt-6 space-y-4 text-text lg:text-[clamp(.95rem,2.3svh,1.0625rem)] lg:leading-[1.6]">
                {about.paragraphs.map((p) => (
                  <p key={p} data-reveal-item>
                    {p}
                  </p>
                ))}
                <dl data-reveal-item className="grid gap-x-8 gap-y-4 pt-3 sm:grid-cols-2">
                  {about.facts.map((f) => (
                    <div key={f.label} className="border-t border-blue/20 pt-3">
                      <dt className="text-[.72rem] font-medium uppercase tracking-[0.24em] text-blue">{f.label}</dt>
                      <dd className="mt-1 text-[.95rem] leading-snug text-ink">{f.value}</dd>
                    </div>
                  ))}
                  <div className="border-t border-blue/20 pt-3">
                    <dt className="text-[.72rem] font-medium uppercase tracking-[0.24em] text-blue">Registro</dt>
                    <dd className="mt-1 text-[.95rem] leading-snug text-ink">
                      {clinic.registry} ·{" "}
                      <a href={clinic.registryLink} target="_blank" rel="noopener noreferrer" className="u-link text-pink">
                        Verificar no Cadastro Nacional
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                    </dd>
                  </div>
                </dl>
                <div data-reveal-item className="pt-2">
                  <WhatsAppButton message="sobre">{about.cta}</WhatsAppButton>
                </div>
              </Reveal>
            </div>
          </div>
        </FitBox>
      </div>
    </section>
  );
}
