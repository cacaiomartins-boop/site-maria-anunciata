import { clinic, hero } from "../data/clinic";
import { Eyebrow, Reveal, rich } from "./ui";
import { WhatsAppButton } from "./WhatsAppButton";
import { SectionLink } from "./Header";
import { FitBox } from "./FitBox";
import { Flower, Psi } from "./Flower";

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] flex-col justify-center pb-16 pt-28 lg:pb-4 lg:pt-[clamp(4.5rem,11svh,6rem)]">
      <div className="container-site">
        <FitBox>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <Reveal className="min-w-0">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1 className="mt-5 max-w-[14ch] text-[clamp(2.3rem,6vw,3rem)] leading-[1.14] sm:max-w-[16ch] lg:max-w-[17ch] lg:text-[clamp(2.1rem,min(4vw,6.2svh),3.7rem)]">{rich(hero.title)}</h1>
              <p className="mt-6 max-w-[34rem] text-[1.12rem] text-ink/90 lg:text-[clamp(1rem,2.5svh,1.2rem)]">{hero.subtitle}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <WhatsAppButton size="lg" message="geral">
                  Começar meu processo
                </WhatsAppButton>
                <SectionLink href="#como-funciona" className="u-link text-accent">
                  Como funciona
                </SectionLink>
              </div>
              <p className="mt-8 text-[.9rem] text-muted">
                {clinic.name} · {clinic.registry}
              </p>
            </Reveal>

            <Reveal delay={150} className="relative mx-auto w-full max-w-[18rem] sm:max-w-[20rem] lg:max-w-[min(21rem,calc((100svh_-_14rem)*0.78))] lg:justify-self-center">
              <div className="@container relative">
                {/* detalhes ao redor da foto: só formas cheias, sem contornos */}
                <div aria-hidden="true" className="absolute -right-4 -top-5 size-[72%] rounded-full bg-blue-soft sm:-right-8" />
                <div aria-hidden="true" className="float-slow absolute -left-3 bottom-[14%] size-12 rounded-full bg-sun sm:-left-7 sm:size-16" />
                <div aria-hidden="true" className="float-slow absolute -left-2 top-[16%] z-20 grid size-14 place-items-center rounded-full bg-blue text-white shadow-soft [animation-delay:-2s] sm:-left-6 sm:size-16">
                  <Psi className="size-9 sm:size-10" />
                </div>
                <div aria-hidden="true" className="float-slow absolute -bottom-5 -right-3 z-20 grid size-[5.5rem] place-items-center rounded-full bg-white shadow-soft [animation-delay:-4s] sm:-right-7 sm:size-24">
                  <Flower className="w-14 text-accent sm:w-16" strokeWidth={13} />
                </div>
                <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-t-[50cqw] rounded-b-[1.75rem] bg-blush shadow-soft">
                  <img src={clinic.photo} alt={clinic.photoAlt} width={320} height={320} fetchPriority="high" className="h-full w-full object-cover" style={{ objectPosition: "50% 22%" }} />
                </div>
              </div>
            </Reveal>
          </div>
        </FitBox>
      </div>
    </section>
  );
}
