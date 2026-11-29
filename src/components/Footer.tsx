import { Link } from "react-router-dom";
import { clinic, footer, nav } from "../data/clinic";
import { Wordmark } from "./Flower";
import { SectionLink } from "./Header";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ivory">
      <div className="container-site py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark className="text-ink" />
            <p className="mt-5 max-w-[22rem] text-[.92rem] text-muted">
              {clinic.fullName.replace(" Ribeiro de Barros", "")} · {clinic.registry}
              <br />
              Terapia online para todo o Brasil e brasileiros no exterior.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <p className="eyebrow !text-muted">Navegação</p>
            <ul className="mt-4 space-y-2 text-[.95rem]">
              {nav.map((n) => (
                <li key={n.href}>
                  <SectionLink href={n.href} className="text-ink/80 hover:text-accent">
                    {n.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow !text-muted">Contato</p>
            <ul className="mt-4 space-y-2 text-[.95rem]">
              <li>
                <SectionLink href="#contato" className="text-ink/80 hover:text-accent">
                  WhatsApp
                </SectionLink>
              </li>
              <li>
                <a href={clinic.doctoralia} target="_blank" rel="noopener noreferrer" className="text-ink/80 hover:text-accent">
                  Perfil no Doctoralia<span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
              <li>
                <a href={clinic.registryLink} target="_blank" rel="noopener noreferrer" className="text-ink/80 hover:text-accent">
                  Verificar registro no CFP<span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[.85rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.emergency}</p>
          <p className="flex flex-wrap gap-x-5">
            <Link to="/privacidade" className="hover:text-accent">
              Política de privacidade
            </Link>
            <span>
              © {clinic.name} · {new Date().getFullYear()}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
