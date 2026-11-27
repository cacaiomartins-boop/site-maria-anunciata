import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { gsap, getLenis, scrollToY } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { clinic, footer, nav, waLink, waText } from "../data/clinic";
import { themes } from "../data/themes";
import { rich } from "./ui";
import { Flower } from "./Flower";
import { FitBox } from "./FitBox";
import { WhatsAppButton, WhatsAppIcon } from "./WhatsAppButton";
import { SectionLink } from "./Header";

const WORD = "MARIA ANUNCIATA".split("");

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const topBtn = useRef<HTMLButtonElement>(null);

  useMM(root, ({ motion, fine }) => {
    const el = root.current!;
    if (motion) {
      const mobile = innerWidth < 640;
      const panel = el.querySelector("[data-footer-panel]")!;
      gsap.fromTo(
        panel,
        { clipPath: mobile ? "inset(0% 3% 0% 3% round 3.5rem 3.5rem 0 0)" : "inset(0% 4% 0% 4% round 6rem 6rem 0rem 0rem)" },
        { clipPath: mobile ? "inset(0% round 1.75rem 1.75rem 0 0)" : "inset(0% round 2.5rem 2.5rem 0rem 0rem)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true } },
      );
      const chars = el.querySelectorAll("[data-wm-char]");
      const lines = el.querySelectorAll("[data-wm-line]");
      const dots = el.querySelectorAll("[data-wm-dot]");
      const petals = el.querySelectorAll("[data-wm-flower] .flower-petal");
      gsap.set(petals, { drawSVG: "50% 50%" });
      gsap.set(lines, { scaleX: 0 });
      gsap.set(dots, { scale: 0 });
      gsap.set(chars, { yPercent: 108 });
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el.querySelector("[data-wordmark]"), start: "top bottom", end: "bottom bottom", scrub: 1.2 } })
        .to(petals, { drawSVG: "0% 100%", duration: 0.9, stagger: 0.08 }, 0)
        .to(lines, { scaleX: 1, duration: 1, ease: "power2.out" }, 0.15)
        .to(dots, { scale: 1, duration: 0.35, ease: "back.out(2)" }, 0.3)
        .to(chars, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "power2.out" }, 0.35);
    }
    const btn = topBtn.current;
    if (motion && fine && btn) {
      const qx = gsap.quickTo(btn, "x", { duration: 0.8, ease: "power3.out" });
      const qy = gsap.quickTo(btn, "y", { duration: 0.8, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        qx(gsap.utils.clamp(-12, 12, (e.clientX - (r.left + r.width / 2)) * 0.28));
        qy(gsap.utils.clamp(-12, 12, (e.clientY - (r.top + r.height / 2)) * 0.35));
      };
      const leave = () => {
        qx(0);
        qy(0);
      };
      btn.addEventListener("pointermove", move);
      btn.addEventListener("pointerleave", leave);
      return () => {
        btn.removeEventListener("pointermove", move);
        btn.removeEventListener("pointerleave", leave);
      };
    }
  });

  const toTop = () => {
    if (getLenis()) getLenis()!.scrollTo(0, { duration: 2.4 });
    else scrollToY(0);
    document.getElementById("inicio")?.setAttribute("tabindex", "-1");
    (document.getElementById("inicio") as HTMLElement | null)?.focus({ preventScroll: true });
  };

  const label = "mb-4 text-[.75rem] font-medium uppercase tracking-[0.3em] text-sun-soft";
  const link = "block py-0.5 text-[.95rem] text-ivory/80 transition-colors hover:text-ivory";

  return (
    <footer ref={root} data-theme="dark" className="relative bg-cream pt-16">
      <div data-footer-panel className="grain relative isolate overflow-hidden bg-blue-night text-ivory" style={{ backgroundImage: "radial-gradient(60% 80% at 15% 0%, rgba(192,26,99,.3), transparent 60%), radial-gradient(50% 70% at 100% 100%, rgba(33,71,201,.45), transparent 60%)" }}>
        <div className="container-site">
          <FitBox>
            <div className="py-16 lg:py-[clamp(1.5rem,5svh,4rem)]">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
                <p className="max-w-[18ch] font-display text-[clamp(2rem,9vw,3rem)] leading-[1.02] text-ivory sm:text-[clamp(2.2rem,5vw,3.5rem)] lg:max-w-[20ch] lg:text-[clamp(1.8rem,min(4.4vw,6svh),4rem)] [&_em]:text-sun-soft">
                  {rich(footer.tagline)}
                </p>
                <WhatsAppButton variant="light" message="header">
                  Agendar conversa
                </WhatsAppButton>
              </div>

              <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-[clamp(1.25rem,5svh,3.5rem)] lg:grid-cols-4">
                <nav aria-label="Rodapé">
                  <h2 className={label + " !font-sans !text-[.75rem] !font-medium"} style={{ color: "var(--color-sun-soft)" }}>
                    Navegação
                  </h2>
                  {nav.map((n) => (
                    <SectionLink key={n.href} href={n.href} className={link + " lg:py-0.5"}>
                      {n.label}
                    </SectionLink>
                  ))}
                </nav>
                <div>
                  <h2 className={label + " !font-sans !text-[.75rem] !font-medium"} style={{ color: "var(--color-sun-soft)" }}>
                    Temas
                  </h2>
                  {themes.map((t) => (
                    <Link key={t.slug} to={`/terapia/${t.slug}`} className={link}>
                      {t.label}
                    </Link>
                  ))}
                </div>
                <div>
                  <h2 className={label + " !font-sans !text-[.75rem] !font-medium"} style={{ color: "var(--color-sun-soft)" }}>
                    Contato
                  </h2>
                  <a href={waLink(waText("header"))} target="_blank" rel="noopener noreferrer" className={link + " flex items-center gap-2"}>
                    <WhatsAppIcon className="size-4" /> WhatsApp
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                  <a href={clinic.doctoralia} target="_blank" rel="noopener noreferrer" className={link}>
                    Perfil no Doctoralia
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                  <p className="mt-2 text-[.9rem] text-ivory/70">Atendimento online · horários combinados pelo WhatsApp</p>
                </div>
                <div>
                  <h2 className={label + " !font-sans !text-[.75rem] !font-medium"} style={{ color: "var(--color-sun-soft)" }}>
                    Atendimento
                  </h2>
                  <p className="text-[.95rem] text-ivory/80">Online, para São Paulo e todo o Brasil</p>
                  <p className="mt-2 text-[.95rem] text-ivory/80">Adolescentes, adultos, casais e terceira idade</p>
                </div>
              </div>

              <div data-wordmark className="mt-12 flex items-center gap-3 lg:mt-[clamp(1.25rem,5svh,3.5rem)] sm:gap-5" aria-hidden="true">
                <span data-wm-line className="hidden h-px flex-1 origin-left bg-sun-soft/40 sm:block" />
                <span data-wm-dot className="hidden size-1.5 rounded-full bg-sun-soft sm:block" />
                <div data-wm-flower className="w-10 shrink-0 text-sun-soft sm:w-14 lg:w-[clamp(2.5rem,7svh,4rem)]">
                  <Flower strokeWidth={2} className="w-full" />
                </div>
                <span className="flex font-display text-[clamp(1.1rem,4.4vw,4.4rem)] font-medium uppercase leading-[1.05] tracking-[0.18em] text-ivory lg:text-[clamp(1.4rem,min(4.8vw,8svh),4.6rem)]">
                  {WORD.map((c, i) => (
                    <span key={i} className="inline-block overflow-hidden">
                      <span data-wm-char className="inline-block">
                        {c === " " ? " " : c}
                      </span>
                    </span>
                  ))}
                </span>
                <span data-wm-dot className="hidden size-1.5 rounded-full bg-sun-soft sm:block" />
                <span data-wm-line className="hidden h-px flex-1 origin-right bg-sun-soft/40 sm:block" />
              </div>

              <p className="mt-8 rounded-2xl border border-ivory/15 bg-ivory/5 px-5 py-3 text-center text-[.88rem] text-ivory/80 lg:mt-[clamp(1rem,3svh,2rem)]">{footer.emergency}</p>

              <div className="mt-8 flex flex-col gap-4 border-t border-ivory/15 pt-6 text-[.85rem] text-ivory/70 sm:flex-row sm:items-center sm:justify-between lg:mt-[clamp(.75rem,3svh,2rem)]">
                <div className="space-y-1">
                  <p>
                    {clinic.fullName.replace(" Ribeiro de Barros", "")} · {clinic.registry}
                  </p>
                  <p className="flex flex-wrap gap-x-4">
                    <a href={clinic.registryLink} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ivory">
                      Verificar registro no CFP
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                    <Link to="/privacidade" className="underline underline-offset-4 hover:text-ivory">
                      Política de privacidade
                    </Link>
                  </p>
                  <p>© {clinic.name} · {new Date().getFullYear()}</p>
                </div>
                <button ref={topBtn} type="button" onClick={toTop} className="inline-flex h-11 items-center gap-2 self-start rounded-full border border-ivory/25 px-5 text-ivory/90 hover:border-ivory sm:self-auto">
                  Voltar ao topo <ArrowUp className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </FitBox>
        </div>
      </div>
    </footer>
  );
}
