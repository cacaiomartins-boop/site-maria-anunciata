import { clinic, hero } from "../data/clinic";
import { Eyebrow, Reveal, rich } from "./ui";
import { WhatsAppButton } from "./WhatsAppButton";
import { SectionLink } from "./Header";
import { FitBox } from "./FitBox";

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] flex-col justify-center pb-16 pt-28 lg:pb-4 lg:pt-[clamp(4.5rem,11svh,6rem)]">
      <div className="container-site">
        <FitBox>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <Reveal className="min-w-0">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1 className="mt-5 max-w-[14ch] text-[clamp(2.5rem,6vw,3.1rem)] leading-[1.06] sm:max-w-[16ch] lg:max-w-[17ch] lg:text-[clamp(2.4rem,min(4.8vw,7.2svh),4.4rem)]">{rich(hero.title)}</h1>
              <p className="mt-6 max-w-[32rem] text-[1.05rem] text-text lg:text-[clamp(.95rem,2.3svh,1.1rem)]">{hero.subtitle}</p>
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

            <Reveal delay={150} className="relative mx-auto w-full max-w-[24rem] lg:max-w-[min(28rem,calc((100svh_-_12rem)*0.8))] lg:justify-self-center">
              <div className="@container relative">
                <div aria-hidden="true" className="absolute -bottom-4 -right-4 left-6 top-6 rounded-t-[999px] rounded-b-[1.75rem] bg-blush" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[50cqw] rounded-b-[1.75rem] bg-blush shadow-soft">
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
