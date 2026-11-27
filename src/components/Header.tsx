import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { gsap, ScrollTrigger, getLenis } from "../motion/setup";
import { nav } from "../data/clinic";
import { themes } from "../data/themes";
import { Wordmark } from "./Flower";
import { WhatsAppButton } from "./WhatsAppButton";
import { ThemeIcon } from "./ThemeIcon";

export function SectionLink({ href, className, children, onClick }: { href: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  const { pathname } = useLocation();
  if (pathname === "/") {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link to={{ pathname: "/", hash: href }} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

const linkCls =
  "relative text-[.9rem] xl:text-[.95rem] text-ink/85 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-blue after:transition-transform after:duration-500 after:ease-[var(--ease-silk)] hover:after:origin-left hover:after:scale-x-100 focus-visible:after:scale-x-100";

export function Header() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [menu, setMenu] = useState(false);
  const [dd, setDd] = useState(false);
  const [acc, setAcc] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenu(false);
    setDd(false);
  }, [pathname]);

  // Esconde ao descer, mostra ao subir
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const q = gsap.quickTo(el, "yPercent", { duration: 0.6, ease: "silk" });
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setScrolled(self.scroll() > 40);
        if (self.scroll() < 160 || el.contains(document.activeElement) || menu) q(0);
        else q(self.direction === 1 ? -140 : 0);
      },
    });
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      st.kill();
      window.removeEventListener("scroll", onScroll);
    };
  }, [menu]);

  // Tom escuro sobre seções escuras
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          (e.target as HTMLElement).dataset.hv = e.isIntersecting ? "1" : "0";
        });
        const any = document.querySelector('[data-theme="dark"][data-hv="1"]');
        setTone(any ? "dark" : "light");
      },
      { rootMargin: "0px 0px -94% 0px" },
    );
    const t = window.setTimeout(() => document.querySelectorAll('[data-theme="dark"]').forEach((n) => io.observe(n)), 300);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const l = getLenis();
    if (menu) l?.stop();
    else l?.start();
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menu]);

  const dark = tone === "dark" && !menu;
  const bg = menu
    ? "bg-cream"
    : scrolled
      ? dark
        ? "bg-blue-night/80 backdrop-blur-xl shadow-[0_1px_0_rgba(251,224,138,.18)]"
        : "bg-cream/85 backdrop-blur-xl shadow-[0_1px_0_rgba(33,71,201,.14)]"
      : "";

  return (
    <header
      ref={ref}
      data-scrolled={scrolled}
      data-tone={tone}
      data-menu-open={menu}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color,height] duration-700 ${bg} ${dark ? "text-ivory" : "text-ink"}`}
    >
      <div
        className={`container-site flex items-center justify-between gap-6 transition-[height] duration-700 ease-[var(--ease-silk)] ${scrolled ? "h-[4.25rem] lg:h-[4.75rem]" : "h-[5.5rem] lg:h-[6.25rem]"}`}
      >
        <Link to="/" aria-label="Maria Anunciata Caporrino, início" className={dark ? "text-ivory" : "text-ink"}>
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-8 min-[1400px]:gap-10">
          {nav.map((n) =>
            n.dropdown ? (
              <div key={n.href} className="relative" onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)} onFocus={() => setDd(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDd(false)}>
                <SectionLink href={n.href} className={`${linkCls} inline-flex items-center gap-1 ${dark ? "!text-ivory/85" : ""}`}>
                  {n.label}
                  <ChevronDown className="size-4" aria-hidden="true" />
                </SectionLink>
                <div
                  className={`absolute left-1/2 top-full w-[35rem] -translate-x-1/2 pt-4 transition-all duration-500 ease-[var(--ease-silk)] ${dd ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
                >
                  <div className="rounded-3xl border border-white/70 bg-ivory p-4 text-ink shadow-card">
                    <ul className="grid grid-cols-2 gap-1">
                      {themes.map((t) => (
                        <li key={t.slug}>
                          <Link to={`/terapia/${t.slug}`} className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-linen" onClick={() => setDd(false)}>
                            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blush/60 text-pink">
                              <ThemeIcon name={t.icon} className="size-4" />
                            </span>
                            <span className="text-[.9rem] leading-tight">{t.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <SectionLink href="#como-ajudo" className="u-link mt-2 px-3 py-2 text-blue" onClick={() => setDd(false)}>
                      Ver todos os temas <ArrowRight className="size-4" aria-hidden="true" />
                    </SectionLink>
                  </div>
                </div>
              </div>
            ) : (
              <SectionLink key={n.href} href={n.href} className={`${linkCls} ${n.xlOnly ? "hidden xl:inline" : ""} ${dark ? "!text-ivory/85" : ""}`}>
                {n.label}
              </SectionLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <WhatsAppButton message="header" className={dark ? "!bg-ivory !text-pink !shadow-none" : ""}>
              Agendar conversa
            </WhatsAppButton>
          </span>
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-label={menu ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menu && (
        <div data-lenis-prevent className="fixed inset-x-0 bottom-0 top-[5.5rem] overflow-y-auto overscroll-contain bg-cream px-6 pb-10 pt-4 text-ink" role="dialog" aria-label="Menu">
          <ul className="divide-y divide-blue/15">
            {nav.map((n) => (
              <li key={n.href}>
                {n.dropdown ? (
                  <>
                    <button type="button" className="flex w-full items-center justify-between py-4 font-display text-[2rem]" aria-expanded={acc} onClick={() => setAcc((a) => !a)}>
                      {n.label}
                      <ChevronDown className={`size-6 text-blue transition-transform duration-500 ${acc ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-silk)] ${acc ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <ul className="grid min-h-0 grid-cols-1 gap-1 overflow-hidden sm:grid-cols-2" inert={!acc}>
                        {themes.map((t) => (
                          <li key={t.slug}>
                            <Link to={`/terapia/${t.slug}`} className="flex items-center gap-3 rounded-2xl p-2.5 text-[1rem]" onClick={() => setMenu(false)}>
                              <span className="grid size-9 place-items-center rounded-full bg-blush/60 text-pink">
                                <ThemeIcon name={t.icon} className="size-4" />
                              </span>
                              {t.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <SectionLink href={n.href} className="flex items-center justify-between py-4 font-display text-[2rem]" onClick={() => setMenu(false)}>
                    {n.label}
                    <ArrowRight className="size-6 text-blue" aria-hidden="true" />
                  </SectionLink>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <WhatsAppButton size="lg" message="header" className="w-full">
              Agendar conversa no WhatsApp
            </WhatsAppButton>
            <p className="mt-6 text-center text-[.85rem] text-muted">Maria Anunciata Caporrino · CRP 06/88169</p>
          </div>
        </div>
      )}
    </header>
  );
}
