import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import { about, approach, clinic, contact, faq, how, reviews, reviewsNote } from "../data/clinic";
import { publicos, temas, type Theme } from "../data/themes";
import { Flower, PsiWatermark, Sparkles } from "./Flower";
import { Eyebrow, Reveal, rich } from "./ui";
import { FitBox } from "./FitBox";
import { WhatsAppButton } from "./WhatsAppButton";

/* ---------- Sobre ---------- */
export function About() {
  return (
    <section id="sobre" className="fit-section bg-ivory">
      <PsiWatermark className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[30rem]" />
      <Sparkles className="right-[6%] top-[12%] hidden lg:block" />
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Sobre</Eyebrow>
              <div className="relative">
                <h2 className="h2-section max-w-[14ch]">{rich(about.title)}</h2>
                <img src="/img/simbolo-psicologia.png" alt="" width={334} height={391} loading="lazy" className="absolute -top-14 right-0 h-[4.5rem] w-auto sm:h-24" />
              </div>
              <p className="t-small mt-6 text-muted">
                {clinic.registry} ·{" "}
                <a href={clinic.registryLink} target="_blank" rel="noopener noreferrer" className="u-link text-accent">
                  Verificar no Cadastro Nacional
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </p>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7">
              <div className="t-body space-y-4">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:mt-[clamp(1rem,3.5svh,2rem)]">
                {about.facts.map((f) => (
                  <div key={f.label} className="border-t border-line pt-3">
                    <dt className="eyebrow !tracking-[0.2em]">{f.label}</dt>
                    <dd className="t-small mt-1 !leading-snug text-ink">{f.value}</dd>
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

/* ---------- Abordagem ---------- */
export function Approach() {
  return (
    <section id="abordagem" className="fit-section">
      <Sparkles className="bottom-[8%] left-[4%] hidden lg:block" />
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <Eyebrow>Abordagem</Eyebrow>
              <div className="flex items-center gap-5">
                <h2 className="h2-section">{rich(approach.title)}</h2>
                <img src="/img/simbolo-sementes.svg" alt="" width={224} height={220} loading="lazy" className="-my-3 h-24 w-auto shrink-0 sm:h-32" />
              </div>
              <div className="t-body mt-6 space-y-4">
                {approach.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="t-h3 mt-6 border-l-[3px] border-blue pl-5 !text-[1.35rem] font-medium italic !leading-[1.4] !text-blue lg:!text-[clamp(1.2rem,2.9svh,1.5rem)]">{approach.goal}</p>
            </Reveal>
            <Reveal as="ol" delay={120} className="self-center lg:col-span-6">
              {approach.practices.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-5 last:border-b lg:py-[clamp(.6rem,2.4svh,1.3rem)]">
                  <span className="font-display text-[1.6rem] font-semibold italic leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="t-h3">{s.title}</h3>
                    <p className="t-body mt-1">{s.text}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
          <Reveal delay={200} className="mt-10 lg:mt-[clamp(1rem,4svh,2.25rem)]">
            <p className="eyebrow">{approach.momentsTitle}</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {approach.moments.map((m) => (
                <li key={m} className="rounded-full border border-blue/30 bg-blue-soft px-5 py-2 font-medium text-ink t-small">
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </FitBox>
      </div>
    </section>
  );
}

/* ---------- Como posso ajudar ---------- */
function ThemeList({ title, items }: { title: string; items: Theme[] }) {
  return (
    <div>
      <p className="eyebrow !text-accent">{title}</p>
      <ul className="mt-3 border-t border-line">
        {items.map((t) => (
          <li key={t.slug} className="border-b border-line">
            <Link to={`/terapia/${t.slug}`} className="group flex items-start justify-between gap-4 py-4 lg:py-[clamp(.5rem,1.8svh,1rem)]">
              <span>
                <span className="t-h3 block font-semibold transition-colors group-hover:text-accent">{t.label}</span>
                <span className="t-body mt-1 block !leading-snug text-text">{t.summary}</span>
              </span>
              <ArrowRight className="mt-2 size-4 shrink-0 text-accent transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Themes() {
  return (
    <section id="como-ajudo" className="fit-section bg-blue-soft/70">
      <PsiWatermark className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[32rem]" />
      <Sparkles className="right-[8%] top-[9%] hidden lg:block" />
      <div className="container-site w-full">
        <FitBox>
          <Reveal className="max-w-[40rem]">
            <Eyebrow>Como posso ajudar</Eyebrow>
            <h2 className="h2-section">{rich("Um espaço para compreender o que se repete *e construir novos caminhos.*")}</h2>
          </Reveal>
          <Reveal delay={120} className="mt-8 grid gap-x-12 gap-y-10 lg:mt-[clamp(.8rem,3svh,2rem)] lg:grid-cols-2">
            <ThemeList title="O que eu trabalho" items={temas} />
            <ThemeList title="Com quem eu trabalho" items={publicos} />
          </Reveal>
        </FitBox>
      </div>
    </section>
  );
}

/* ---------- Como funciona ---------- */
export function How() {
  return (
    <section id="como-funciona" className="fit-section bg-blue-soft/70">
      <PsiWatermark className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[30rem]" />
      <Sparkles className="bottom-[10%] left-[44%] hidden lg:block" />
      <div className="container-site w-full">
        <FitBox>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <Eyebrow>Como funciona</Eyebrow>
              <h2 className="h2-section max-w-[16ch]">{rich(how.title)}</h2>
              <p className="t-body mt-6 max-w-[32rem] text-blue">{how.text}</p>
              <p className="t-body mt-4 max-w-[32rem] font-medium text-blue">{how.audience}</p>
              <div className="mt-8">
                <WhatsAppButton message="geral">
                  Agendar pelo WhatsApp
                </WhatsAppButton>
              </div>
            </Reveal>
            <Reveal as="ol" delay={120} className="self-center">
              {how.steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-line py-6 last:border-b lg:py-[clamp(.8rem,3svh,1.6rem)]">
                  <span className="font-display text-[1.5rem] italic leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="t-h3">{s.title}</h3>
                    <p className="t-body mt-1 text-blue">{s.text}</p>
                  </div>
                </li>
              ))}
              <li className="t-body pt-5 font-display italic text-muted">{how.note}</li>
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
            <div className="flex items-center gap-5">
              <div className="max-w-[34rem]">
                <Eyebrow>Acolhimento</Eyebrow>
                <h2 className="h2-section">{rich("Nas palavras de quem *já passou por aqui.*")}</h2>
              </div>
              <img src="/img/simbolo-acolhimento.svg" alt="" width={200} height={180} loading="lazy" className="-my-3 h-20 w-auto shrink-0 sm:h-28" />
            </div>
            <a href={clinic.doctoralia} target="_blank" rel="noopener noreferrer" className="u-link t-small text-muted">
              <span className="font-display text-[1.6rem] font-semibold text-ink">{clinic.rating.value}</span> {clinic.rating.count} {clinic.rating.label}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </Reveal>
          <Reveal as="ul" delay={120} className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-[clamp(1rem,4svh,2.5rem)]">
            {reviews.map((r) => (
              <li key={r.initials}>
                <figure className="flex h-full flex-col rounded-[1.25rem] border border-line bg-cream/60 p-7 lg:p-[clamp(1.1rem,3svh,1.75rem)]">
                  <blockquote className="t-body font-display !text-[1.3rem] !leading-[1.4] text-ink lg:!text-[clamp(1.1rem,2.7svh,1.4rem)]">“{r.text}”</blockquote>
                  <figcaption className="mt-auto pt-5 text-[.82rem] font-medium uppercase tracking-[0.2em] text-muted">{r.initials} · Doctoralia</figcaption>
                </figure>
              </li>
            ))}
          </Reveal>
          <p className="t-small mt-6 text-muted">{reviewsNote}</p>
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
                <span className="t-h3 !leading-snug transition-colors group-hover:text-accent">{it.q}</span>
                <Plus className={`size-5 shrink-0 text-accent transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`${uid}-${i}`} role="region" aria-labelledby={`${uid}-b${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-soft)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="min-h-0 overflow-hidden" inert={!isOpen}>
                <p className="t-body max-w-[42rem] pb-6 lg:pb-[clamp(.6rem,2svh,1.25rem)]">{it.a}</p>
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
              <p className="t-body mt-5 max-w-[24rem] text-muted">Se a sua dúvida não estiver aqui, me escreva. Respondo com calma.</p>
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
    <section id="contato" className="fit-section bg-blue-soft/70 text-center">
      <PsiWatermark className="left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 !text-blue/[0.05]" />
      <Sparkles className="left-[12%] top-[18%] hidden lg:block" />
      <Sparkles className="bottom-[16%] right-[12%] hidden lg:block" />
      <div className="container-site w-full">
        <FitBox>
          <Reveal className="mx-auto max-w-[40rem]">
            <Flower className="mx-auto mb-5 w-12 text-accent" strokeWidth={14} />
            <Eyebrow className="justify-center">Contato</Eyebrow>
            <h2 className="h2-section">{rich(contact.title)}</h2>
            <p className="t-body mx-auto mt-5 max-w-[32rem]">{contact.text}</p>
            <div className="mt-8">
              <WhatsAppButton size="lg" message="geral">
                Enviar uma mensagem
              </WhatsAppButton>
            </div>
            <p className="t-small mt-5 text-muted">
              {contact.hoursLine}
            </p>
          </Reveal>
        </FitBox>
      </div>
    </section>
  );
}
