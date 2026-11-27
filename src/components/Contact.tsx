import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { gsap } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { clinic, contact, waLink } from "../data/clinic";
import { SplitHeading, rich } from "./ui";
import { Flower } from "./Flower";
import { FitBox } from "./FitBox";
import { WhatsAppButton } from "./WhatsAppButton";
import { Globe2 } from "lucide-react";

const WHO = ["Para mim", "Para um adolescente", "Para casal", "Para um familiar idoso"] as const;
const PERIOD = ["Manhã", "Tarde", "Noite"] as const;

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`h-11 rounded-full border px-4 text-[.9rem] transition-colors duration-500 lg:h-10 ${active ? "border-sun-soft bg-sun-soft text-blue-night" : "border-ivory/25 bg-ivory/5 text-ivory/90 hover:border-ivory/60"}`}
    >
      {children}
    </button>
  );
}

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [who, setWho] = useState<string>("Para mim");
  const [period, setPeriod] = useState<string>("Manhã");
  const [error, setError] = useState("");
  const [honey, setHoney] = useState("");

  useMM(root, ({ motion }) => {
    if (!motion) return;
    const el = root.current!;
    const panel = el.querySelector("[data-cta-panel]")!;
    const inner = el.querySelector("[data-cta-inner]")!;
    const glows = el.querySelectorAll("[data-cta-glow]");
    const flower = el.querySelector("[data-cta-flower] svg")!;
    const petals = flower.querySelectorAll(".flower-petal");
    const dot = flower.querySelectorAll(".flower-dot, .flower-bdot");
    const rules = flower.querySelectorAll(".flower-rule");
    const mobile = innerWidth < 640;

    gsap.fromTo(
      panel,
      { clipPath: mobile ? "inset(2.5% 3.5% 1.5% 3.5% round 2.5rem)" : "inset(5% 7% 3% 7% round 4rem)" },
      { clipPath: mobile ? "inset(0% round 1.75rem)" : "inset(0% round 2.5rem)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 22%", scrub: 0.8 } },
    );
    gsap.fromTo(inner, { y: mobile ? 40 : 90 }, { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 22%", scrub: 0.8 } });
    gsap.fromTo(glows, { yPercent: -12 }, { yPercent: 12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } });
    gsap.set(petals, { drawSVG: "50% 50%" });
    gsap.set(dot, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(rules, { drawSVG: "100% 100%" });
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } })
      .to(petals, { drawSVG: "0% 100%", duration: 1.6, stagger: 0.12, ease: "breath" }, 0)
      .to(rules, { drawSVG: "0% 100%", duration: 1.2 }, 0.5)
      .to(dot, { scale: 1, duration: 0.8, ease: "back.out(2)" }, 0.9);
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (honey) return;
    if (name.trim().length < 2) {
      setError("Por favor, escreva o seu nome (mínimo 2 letras).");
      (document.getElementById("cta-name") as HTMLInputElement | null)?.focus();
      return;
    }
    setError("");
    const text = `Olá, ${clinic.firstName}! Meu nome é ${name.trim()}. Vim pelo site e gostaria que você me chamasse. A terapia é ${who.toLowerCase()}. Prefiro o período da ${period.toLowerCase()}.`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" ref={root} className="relative bg-cream px-2.5 py-16 sm:px-4 sm:py-20 lg:py-24">
      <div
        data-cta-panel
        data-theme="dark"
        className="grain relative isolate overflow-hidden rounded-[2.5rem] bg-blue-night text-ivory"
      >
        <div data-cta-glow className="pointer-events-none absolute -left-20 top-0 -z-10 size-[34rem] rounded-full bg-pink/35 blur-3xl" />
        <div data-cta-glow className="pointer-events-none absolute -right-20 bottom-0 -z-10 size-[30rem] rounded-full bg-blue/50 blur-3xl" />
        <div data-cta-inner className="container-site">
          <FitBox>
            <div className="grid gap-14 py-20 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-[clamp(2rem,6svh,5rem)]">
              <div className="lg:col-span-6">
                <div data-cta-flower className="mb-6 w-20 text-sun-soft lg:w-[clamp(4rem,10svh,6rem)]">
                  <Flower base strokeWidth={2} className="w-full" />
                </div>
                <SplitHeading className="!text-ivory text-[clamp(2.3rem,4.4vw,4.25rem)] leading-[1.02] [&_em]:text-sun-soft lg:!text-[clamp(2.1rem,min(4.4vw,7svh),4.25rem)]">
                  {rich(contact.title)}
                </SplitHeading>
                <p className="mt-6 max-w-[30rem] text-ivory/75">{contact.text}</p>
                <div className="mt-8">
                  <WhatsAppButton variant="light" size="lg" message="geral">
                    {contact.buttonLabel}
                  </WhatsAppButton>
                </div>
                <p className="mt-5 text-[.9rem] text-ivory/70">
                  {clinic.whatsapp ? `WhatsApp ${clinic.whatsapp} · ` : ""}
                  {contact.hoursLine}
                </p>
              </div>

              <div className="lg:col-span-6">
                <form data-float-avoid onSubmit={submit} noValidate className="rounded-[2rem] border border-ivory/15 bg-ivory/10 p-6 backdrop-blur sm:p-8 lg:p-[clamp(1.25rem,3svh,2rem)]">
                  <h3 className="text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[1.08] text-ivory">Prefere que eu te chame?</h3>
                  <p className="mt-2 text-[1rem] text-ivory/75">Deixe o seu nome e como prefere ser atendido. A mensagem abre no seu WhatsApp, pronta para enviar.</p>

                  <label htmlFor="cta-name" className="mt-5 block text-[.8rem] font-medium uppercase tracking-[0.2em] text-sun-soft">
                    Seu nome
                  </label>
                  <input
                    id="cta-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="given-name"
                    aria-invalid={!!error}
                    aria-describedby={error ? "cta-err" : undefined}
                    className="mt-2 h-12 w-full rounded-full border border-ivory/20 bg-ivory/10 px-5 text-ivory outline-none placeholder:text-ivory/40 focus:border-sun-soft lg:h-11"
                    placeholder="Como posso te chamar?"
                  />
                  {error && (
                    <p id="cta-err" role="alert" className="mt-2 text-[.88rem] text-sun-soft">
                      {error}
                    </p>
                  )}
                  <input type="text" name="site" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <fieldset>
                      <legend className="text-[.8rem] font-medium uppercase tracking-[0.2em] text-sun-soft">A terapia é</legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {WHO.map((w) => (
                          <Chip key={w} active={who === w} onClick={() => setWho(w)}>
                            {w}
                          </Chip>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset>
                      <legend className="text-[.8rem] font-medium uppercase tracking-[0.2em] text-sun-soft">Melhor período</legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {PERIOD.map((p) => (
                          <Chip key={p} active={period === p} onClick={() => setPeriod(p)}>
                            {p}
                          </Chip>
                        ))}
                      </div>
                    </fieldset>
                  </div>

                  <button type="submit" className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-ivory font-medium text-pink shadow-soft transition-colors duration-500 hover:bg-white lg:h-12">
                    Abrir mensagem no WhatsApp
                    <span className="sr-only"> (abre em nova aba)</span>
                  </button>
                  <p className="mt-4 text-[.82rem] leading-snug text-ivory/65">
                    Não peço informações sobre a sua saúde por aqui. Seus dados servem apenas para o retorno do contato.{" "}
                    <Link to="/privacidade" className="underline underline-offset-4">
                      Política de privacidade
                    </Link>
                  </p>
                </form>
              </div>
            </div>
            <div className="absolute bottom-5 right-6 hidden items-center gap-2 rounded-[1.25rem] border border-white/60 bg-ivory/85 px-4 py-2.5 text-[.85rem] text-ink shadow-card backdrop-blur-md lg:flex xl:right-12">
              <Globe2 className="size-4 text-blue" aria-hidden="true" />
              Online para todo o Brasil
            </div>
          </FitBox>
        </div>
      </div>
    </section>
  );
}
