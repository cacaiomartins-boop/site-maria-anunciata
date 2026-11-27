import { Leaf, Video, ArrowRight } from "lucide-react";
import { service } from "../data/clinic";
import { Eyebrow, SplitHeading, Reveal, rich } from "./ui";
import { FitBox } from "./FitBox";
import { WhatsAppButton } from "./WhatsAppButton";
import { Flower } from "./Flower";

export function Service() {
  return (
    <section id="atendimento" className="fit-section relative overflow-clip bg-cream">
      <div className="pointer-events-none absolute -left-32 top-10 w-[40rem] text-pink opacity-[0.06]" aria-hidden="true">
        <Flower strokeWidth={1.2} className="w-full" />
      </div>
      <div className="container-site relative w-full">
        <FitBox>
          <div className="max-w-[52rem]">
            <Eyebrow n="05">Atendimento online</Eyebrow>
            <SplitHeading className="h2-section [&_em]:text-pink lg:!text-[clamp(2rem,min(3.6vw,5.8svh),3.4rem)]">{rich(service.title)}</SplitHeading>
          </div>

          <div className="mt-10 grid gap-8 lg:mt-[clamp(1.25rem,4svh,2.5rem)] lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <article className="h-full rounded-[2rem] border border-blue/10 bg-ivory p-7 shadow-soft sm:p-9">
                <span data-reveal-item className="grid size-12 place-items-center rounded-full bg-blush/60 text-pink">
                  <Video className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 data-reveal-item className="mt-4 text-[1.9rem]">
                  Terapia online
                </h3>
                <p data-reveal-item className="mt-3 text-[.98rem] leading-[1.6] text-text lg:text-[clamp(.9rem,2.1svh,1rem)]">
                  {service.text}
                </p>
                <ul data-reveal-item className="mt-5 space-y-3">
                  {service.list.map((li) => (
                    <li key={li} className="flex gap-3 text-[.95rem] leading-snug text-text lg:text-[clamp(.85rem,2svh,.95rem)]">
                      <Leaf className="mt-0.5 size-4 shrink-0 text-blue" strokeWidth={1.5} aria-hidden="true" />
                      {li}
                    </li>
                  ))}
                </ul>
                <div data-reveal-item className="mt-6">
                  <WhatsAppButton variant="outline" message="online">
                    {service.cta}
                  </WhatsAppButton>
                </div>
              </article>
            </Reveal>

            <Reveal className="lg:col-span-7">
              <p data-reveal-item className="text-[.75rem] font-medium uppercase tracking-[0.3em] text-blue">
                {service.audienceTitle}
              </p>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {service.audience.map((a, i) => (
                  <li
                    key={a.title}
                    data-reveal-item
                    className="rounded-[1.75rem] border border-white/70 p-6 shadow-soft lg:p-[clamp(1rem,2.6svh,1.5rem)]"
                    style={{ background: ["var(--color-blush)", "var(--color-blue-soft)", "var(--color-sun-soft)", "var(--color-linen)"][i] + "99" }}
                  >
                    <span className="font-display text-[1.1rem] italic text-blue-deep">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1 text-[1.65rem] lg:text-[clamp(1.3rem,3.4svh,1.65rem)]">{a.title}</h3>
                    <p className="mt-2 text-[.95rem] leading-[1.55] text-text lg:text-[clamp(.85rem,2svh,.95rem)]">{a.text}</p>
                  </li>
                ))}
              </ul>
              <p data-reveal-item className="mt-5 flex items-center gap-2 text-[.9rem] text-muted">
                <ArrowRight className="size-4 text-blue" aria-hidden="true" />
                Atendo adolescentes, adultos, casais e pessoas na terceira idade. Não atendo crianças.
              </p>
            </Reveal>
          </div>
        </FitBox>
      </div>
    </section>
  );
}
