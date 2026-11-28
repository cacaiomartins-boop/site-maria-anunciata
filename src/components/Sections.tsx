import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import { about, clinic, contact, faq, how, reviews, reviewsNote } from "../data/clinic";
import { themes } from "../data/themes";
import { Eyebrow, Reveal, rich } from "./ui";
import { FitBox } from "./FitBox";
import { WhatsAppButton } from "./WhatsAppButton";

/* ---------- Sobre ---------- */
export function About() {
  return (
    <section id="sobre" className="fit-section bg-ivory">
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Sobre</Eyebrow>
              <h2 className="h2-section max-w-[14ch]">{rich(about.title)}</h2>
              <p className="mt-6 text-[.95rem] text-muted">
                {clinic.registry} ·{" "}
                <a href={clinic.registryLink} target="_blank" rel="noopener noreferrer" className="u-link text-accent">
                  Verificar no Cadastro Nacional
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </p>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7">
              <div className="space-y-4 lg:text-[clamp(.95rem,2.3svh,1.0625rem)] lg:leading-[1.65]">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:mt-[clamp(1rem,3.5svh,2rem)]">
                {about.facts.map((f) => (
                  <div key={f.label} className="border-t border-line pt-3">
                    <dt className="eyebrow !tracking-[0.2em]">{f.label}</dt>
                    <dd className="mt-1 text-[.95rem] leading-snug text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </FitBox>
      </div>
    </section>
  );
}

/* ---------- Como posso ajudar ---------- */
export function Themes() {
  return (
    <section id="como-ajudo" className="fit-section">
      <div className="container-site w-full">
        <FitBox>
          <Reveal className="max-w-[40rem]">
            <Eyebrow>Como posso ajudar</Eyebrow>
            <h2 className="h2-section">{rich("Um espaço para compreender o que se repete *e construir outros caminhos.*")}</h2>
          </Reveal>
          <Reveal as="ul" delay={120} className="mt-10 grid gap-x-8 gap-y-0 border-t border-line sm:grid-cols-2 lg:mt-[clamp(1rem,4svh,2.5rem)]">
            {themes.map((t) => (
              <li key={t.slug} className="border-b border-line">
                <Link to={`/terapia/${t.slug}`} className="group flex items-start justify-between gap-4 py-5 lg:py-[clamp(.6rem,2svh,1.25rem)]">
                  <span>
                    <span className="block font-display text-[1.45rem] leading-tight text-ink transition-colors group-hover:text-accent lg:text-[clamp(1.15rem,2.9svh,1.45rem)]">{t.label}</span>
                    <span className="mt-1 block text-[.92rem] leading-snug text-muted lg:text-[clamp(.8rem,1.9svh,.92rem)]">{t.summary}</span>
                  </span>
                  <ArrowRight className="mt-2 size-4 shrink-0 text-accent opacity-60 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </Reveal>
        </FitBox>
      </div>
    </section>
  );
}

/* ---------- Como funciona ---------- */
export function How() {
  return (
    <section id="como-funciona" className="fit-section bg-blush/60">
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Eyebrow>Como funciona</Eyebrow>
              <h2 className="h2-section max-w-[16ch]">{rich(how.title)}</h2>
              <p className="mt-6 max-w-[30rem] lg:text-[clamp(.95rem,2.3svh,1.0625rem)]">{how.text}</p>
              <p className="mt-4 text-[.95rem] text-muted">{how.audience}</p>
              <div className="mt-8">
                <WhatsAppButton message="online" variant="outline">
                  Saber sobre a terapia online
                </WhatsAppButton>
              </div>
            </Reveal>
            <Reveal as="ol" delay={120} className="self-center">
              {how.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-6 last:border-b lg:py-[clamp(.8rem,3svh,1.6rem)]">
                  <span className="font-display text-[1.5rem] italic leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[1.45rem] lg:text-[clamp(1.15rem,2.9svh,1.45rem)]">{s.title}</h3>
                    <p className="mt-1 text-[.95rem] leading-[1.6] text-text lg:text-[clamp(.82rem,2svh,.95rem)]">{s.text}</p>
                  </div>
                </li>
              ))}
              <li className="pt-5 font-display text-[1.15rem] italic text-muted">{how.note}</li>
            </Reveal>
          </div>
        </FitBox>
      </div>
    </section>
  );
}

/* ---------- Avaliações ---------- */
export function Reviews() {
  return (
    <section id="avaliacoes" className="fit-section bg-ivory">
      <div className="container-site w-full">
        <FitBox>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[34rem]">
              <Eyebrow>Acolhimento</Eyebrow>
              <h2 className="h2-section">{rich("Nas palavras de quem *já passou por aqui.*")}</h2>
            </div>
            <a href={clinic.doctoralia} target="_blank" rel="noopener noreferrer" className="u-link text-[.9rem] text-muted">
              <span className="font-display text-[1.6rem] text-ink">{clinic.rating.value}</span> {clinic.rating.count} {clinic.rating.label}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </Reveal>
          <Reveal as="ul" delay={120} className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-[clamp(1rem,4svh,2.5rem)]">
            {reviews.map((r) => (
              <li key={r.initials}>
                <figure className="flex h-full flex-col rounded-[1.25rem] border border-line bg-cream/60 p-7 lg:p-[clamp(1.1rem,3svh,1.75rem)]">
                  <blockquote className="font-display text-[1.25rem] leading-[1.4] text-ink lg:text-[clamp(1rem,2.5svh,1.25rem)]">“{r.text}”</blockquote>
                  <figcaption className="mt-auto pt-5 text-[.72rem] font-medium uppercase tracking-[0.2em] text-muted">{r.initials} · Doctoralia</figcaption>
                </figure>
              </li>
            ))}
          </Reveal>
          <p className="mt-6 text-[.85rem] text-muted">{reviewsNote}</p>
        </FitBox>
      </div>
    </section>
  );
}

/* ---------- Dúvidas ---------- */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const uid = useId();
  return (
    <ul className="border-b border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.q} className="border-t border-line">
            <h3 className="!text-[1rem]">
              <button type="button" id={`${uid}-b${i}`} aria-expanded={isOpen} aria-controls={`${uid}-${i}`} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center justify-between gap-6 py-5 text-left lg:py-[clamp(.6rem,2svh,1.25rem)]">
                <span className="font-display text-[1.35rem] leading-snug text-ink transition-colors group-hover:text-accent lg:text-[clamp(1.05rem,2.6svh,1.35rem)]">{it.q}</span>
                <Plus className={`size-5 shrink-0 text-accent transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`${uid}-${i}`} role="region" aria-labelledby={`${uid}-b${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-soft)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                <p className="max-w-[40rem] pb-6 text-[.98rem] leading-[1.7] lg:pb-[clamp(.6rem,2svh,1.25rem)] lg:text-[clamp(.85rem,2.1svh,.98rem)]">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Faq() {
  return (
    <section id="duvidas" className="fit-section">
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <Eyebrow>Dúvidas</Eyebrow>
              <h2 className="h2-section">{rich("Antes de começar, *talvez você se pergunte…*")}</h2>
              <p className="mt-5 max-w-[22rem] text-[.98rem] text-muted">Se a sua dúvida não estiver aqui, me escreva. Respondo com calma.</p>
              <div className="mt-6">
                <WhatsAppButton message="duvida" variant="outline">
                  Ainda tenho uma dúvida
                </WhatsAppButton>
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-8">
              <FaqList items={faq} />
            </Reveal>
          </div>
        </FitBox>
      </div>
    </section>
  );
}

/* ---------- Contato ---------- */
export function Contact() {
  return (
    <section id="contato" className="fit-section bg-blush/60 text-center">
      <div className="container-site w-full">
        <FitBox>
          <Reveal className="mx-auto max-w-[40rem]">
            <Eyebrow>Contato</Eyebrow>
            <h2 className="h2-section">{rich(contact.title)}</h2>
            <p className="mx-auto mt-5 max-w-[30rem]">{contact.text}</p>
            <div className="mt-8">
              <WhatsAppButton size="lg" message="geral">
                Enviar uma mensagem
              </WhatsAppButton>
            </div>
            <p className="mt-5 text-[.9rem] text-muted">
              {clinic.whatsapp ? `WhatsApp ${clinic.whatsapp} · ` : ""}
              {contact.hoursLine}
            </p>
          </Reveal>
        </FitBox>
      </div>
    </section>
  );
}
