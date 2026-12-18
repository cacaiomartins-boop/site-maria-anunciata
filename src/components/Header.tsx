import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { nav } from "../data/clinic";
import { Wordmark } from "./Flower";
import { WhatsAppButton } from "./WhatsAppButton";

/** Link para uma seção da página inicial (funciona também a partir das outras páginas). */
export function SectionLink({ href, className, children, onClick }: { href: string; className?: string; children: ReactNode; onClick?: () => void }) {
  const { pathname } = useLocation();
  if (href.startsWith("/")) {
    // Página própria (ex.: /terapia/brasileiros-no-exterior), não uma seção da inicial.
    return (
      <Link to={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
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

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${scrolled || open ? "bg-cream/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : ""}`}>
      <div data-bar className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link to="/" aria-label="Maria Anunciata Caporrino, início" className="text-ink">
          <Wordmark />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {nav.map((n) => (
            <SectionLink key={n.href} href={n.href} className="whitespace-nowrap text-[1rem] text-ink transition-colors hover:text-accent">
              {n.label}
            </SectionLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden whitespace-nowrap sm:inline-flex lg:hidden xl:inline-flex">
            <WhatsAppButton message="header" variant="outline">
              Agendar conversa
            </WhatsAppButton>
          </span>
          <button type="button" className="grid size-11 place-items-center text-ink lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-cream px-6 pb-8 pt-4 lg:hidden" role="dialog" aria-label="Menu">
          <ul className="divide-y divide-line">
            {nav.map((n) => (
              <li key={n.href}>
                <SectionLink href={n.href} className="block py-4 font-display text-[1.6rem] text-ink" onClick={() => setOpen(false)}>
                  {n.label}
                </SectionLink>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <WhatsAppButton message="header" size="lg" className="w-full">
              Agendar conversa
            </WhatsAppButton>
          </div>
        </div>
      )}
    </header>
  );
}
