import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, SplitText, whenIntroDone } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { themeBySlug, themes } from "../data/themes";
import { clinic, waLink, waText } from "../data/clinic";
import { Seo } from "../components/Seo";
import { Eyebrow, Reveal, SplitHeading, rich } from "../components/ui";
import { FitBox } from "../components/FitBox";
import { Flower } from "../components/Flower";
import { ThemeIcon } from "../components/ThemeIcon";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { FaqList } from "../components/Faq";
import { SectionLink } from "../components/Header";
import NotFound from "./NotFound";

export default function ThemePage() {
  const { slug } = useParams();
  const theme = themeBySlug(slug);
  if (!theme) return <NotFound />;
  return <ThemeContent key={theme.slug} theme={theme} />;
}

function ThemeContent({ theme }: { theme: NonNullable<ReturnType<typeof themeBySlug>> }) {
  const hero = useRef<HTMLElement>(null);
  const p = theme.page;
  const others = themes.filter((t) => t.slug !== theme.slug);
  const msg = `me identifiquei com o tema ${theme.label}. Gostaria de agendar um horário.`;

  useMM(hero, ({ motion }) => {
    if (!motion) return;
    const el = hero.current!;
    const h1 = el.querySelector("h1")!;
    const rest = Array.from(el.querySelectorAll("[data-in]"));
    gsap.set(rest, { autoAlpha: 0, y: 24 });
    let split: SplitText | undefined;
    const stop = whenIntroDone(() => {
      gsap.set(h1, { autoAlpha: 1 });
      split = SplitText.create(h1, { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap.from(split.lines, { yPercent: 130, duration: 1.3, stagger: 0.12 });
      gsap.to(rest, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1, delay: 0.3 });
    });
    return () => {
      stop();
      split?.revert();
    };
  });

  return (
    <>
      <Seo
        title={`Terapia para ${theme.label.toLowerCase()} em São Paulo e online · ${clinic.name}`}
        description={`${theme.summary} Psicoterapia online com ${clinic.name}, psicóloga (${clinic.registry}).`}
        path={`/terapia/${theme.slug}`}
        faqItems={p.faq}
      />
      <section ref={hero} className="relative isolate overflow-clip bg-cream pb-16 pt-32 sm:pt-36 lg:min-h-[100svh] lg:pt-[clamp(6rem,16svh,8rem)]" style={{ background: "linear-gradient(180deg, var(--color-cream) 55%, var(--color-blush) 160%)" }}>
        <div className="pointer-events-none absolute -right-32 top-10 -z-10 w-[44rem] opacity-[0.12]">
          <Flower multi strokeWidth={1.4} className="w-full" />
        </div>
        <div className="container-site">
          <nav aria-label="Você está em" data-in className="text-[.85rem] text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to="/" className="hover:text-pink">Início</Link></li>
              <li aria-hidden="true">/</li>
              <li><SectionLink href="#como-ajudo" className="hover:text-pink">Como posso ajudar</SectionLink></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{theme.label}</li>
            </ol>
          </nav>
          <p data-in className="mt-8 flex items-center gap-3 text-[.75rem] font-medium uppercase tracking-[0.3em] text-blue">
            <span className="h-px w-10 bg-current opacity-60" /> Psicoterapia · {theme.label}
          </p>
          <h1 data-reveal className="mt-6 max-w-[18ch] text-[clamp(2.6rem,7vw,5.5rem)] leading-[.98] lg:text-[clamp(2.6rem,min(6vw,9svh),5.5rem)]">
            {p.h1a} <br />
            <em className="text-pink">{p.h1b}</em>
          </h1>
          <p data-in className="mt-6 max-w-[40rem] text-[1.15rem] text-text">{p.intro}</p>
          <div data-in className="mt-8 flex flex-wrap items-center gap-6">
            <WhatsAppButton size="lg" icon="arrow" message={msg}>
              Conversar sobre isso
            </WhatsAppButton>
            <SectionLink href="#processo" className="u-link text-pink">
              Como funciona a terapia
            </SectionLink>
          </div>
        </div>
      </section>

      <section id="reconhecer" className="fit-section relative bg-linen">
        <div className="container-site w-full">
          <FitBox>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <Eyebrow n="01">Talvez seja com você</Eyebrow>
                <SplitHeading className="h2-section [&_em]:text-pink">{rich("Você *se reconhece* em alguma destas situações?")}</SplitHeading>
              </div>
              <Reveal as="ul" className="lg:col-span-7">
                {p.recognize.map((r, i) => (
                  <li key={r} data-reveal-item className="grid grid-cols-[2rem_1fr] gap-x-5 border-b border-blue/25 py-5 first:border-t lg:py-[clamp(.6rem,2.2svh,1.4rem)]">
                    <span className="text-[.8rem] font-medium text-blue">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[1.4rem] leading-[1.2] text-ink lg:text-[clamp(1.15rem,2.8svh,1.6rem)]">{r}</span>
                  </li>
                ))}
              </Reveal>
            </div>
          </FitBox>
        </div>
      </section>

      <section id="caminhos" className="fit-section relative bg-cream">
        <div className="container-site w-full">
          <FitBox>
            <Eyebrow n="02">Como a terapia ajuda</Eyebrow>
            <SplitHeading className="h2-section max-w-[20ch] [&_em]:text-pink">{rich("Um caminho *no seu ritmo.*")}</SplitHeading>
            <Reveal as="ul" className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-[clamp(1.25rem,4svh,2.5rem)]">
              {p.ways.map((w, i) => (
                <li key={w.title} data-reveal-item className="rounded-[1.75rem] border border-blue/10 bg-ivory p-7 shadow-soft lg:p-[clamp(1.1rem,3svh,2rem)]">
                  <span className="grid size-11 place-items-center rounded-full bg-blush/60 text-pink">
                    <ThemeIcon name={theme.icon} className="size-5" />
                  </span>
                  <p className="mt-4 font-display text-[1.1rem] italic text-blue">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-[1.6rem] lg:text-[clamp(1.25rem,3.4svh,1.6rem)]">{w.title}</h3>
                  <p className="mt-2 text-[.98rem] leading-[1.6] text-text lg:text-[clamp(.88rem,2.1svh,.98rem)]">{w.text}</p>
                </li>
              ))}
            </Reveal>
          </FitBox>
        </div>
      </section>

      <section id={`abordagem-${theme.slug}`} className="fit-section relative bg-ivory">
        <div className="container-site w-full">
          <FitBox>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <Eyebrow n="03">Como eu trabalho</Eyebrow>
                <SplitHeading className="h2-section [&_em]:text-pink">{rich("Escuta, ética *e cuidado.*")}</SplitHeading>
                <Reveal className="mt-6 max-w-[38rem] space-y-4 text-text">
                  <p data-reveal-item>{p.approach}</p>
                  <p data-reveal-item className="text-[.95rem] text-muted">
                    {clinic.name} · {clinic.registry}
                  </p>
                  <div data-reveal-item className="pt-2">
                    <WhatsAppButton message={msg}>Agendar uma conversa</WhatsAppButton>
                  </div>
                </Reveal>
              </div>
              <div className="hidden justify-self-center text-blue lg:col-span-5 lg:block lg:w-[min(100%,20rem,34svh)]">
                <Flower base multi strokeWidth={1.5} className="w-full" />
              </div>
            </div>
          </FitBox>
        </div>
      </section>

      <section id={`duvidas-tema-${theme.slug}`} className="fit-section relative bg-linen">
        <div className="container-site w-full">
          <FitBox>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <Eyebrow n="04">Dúvidas</Eyebrow>
                <SplitHeading className="h2-section [&_em]:text-pink">{rich("Perguntas *sobre este tema.*")}</SplitHeading>
              </div>
              <div className="lg:col-span-8">
                <FaqList items={p.faq} />
              </div>
            </div>
          </FitBox>
        </div>
      </section>

      <section id="outros-temas" className="fit-section relative bg-cream">
        <div className="container-site w-full">
          <FitBox>
            <Eyebrow n="05">Outros temas</Eyebrow>
            <SplitHeading className="h2-section [&_em]:text-pink">{rich("Também posso *ajudar com:*")}</SplitHeading>
            <Reveal as="ul" className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-[clamp(1rem,3svh,2rem)] lg:grid-cols-4">
              {others.map((t) => (
                <li key={t.slug} data-reveal-item>
                  <Link to={`/terapia/${t.slug}`} className="flex h-full items-center gap-3 rounded-2xl border border-blue/10 bg-ivory p-4 shadow-soft transition-shadow duration-500 hover:shadow-card lg:p-[clamp(.6rem,1.8svh,1rem)]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush/60 text-pink">
                      <ThemeIcon name={t.icon} className="size-4" />
                    </span>
                    <span className="flex-1 text-[.95rem] leading-snug text-ink">{t.label}</span>
                    <ArrowRight className="size-4 shrink-0 text-blue" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </Reveal>
          </FitBox>
        </div>
      </section>

      <section className="relative bg-cream px-2.5 pb-16 sm:px-4 sm:pb-20" data-float-avoid>
        <div data-theme="dark" className="grain relative isolate overflow-hidden rounded-[2.5rem] bg-blue-night px-6 py-16 text-center text-ivory sm:py-20" style={{ backgroundImage: "radial-gradient(60% 80% at 50% 0%, rgba(192,26,99,.35), transparent 65%)" }}>
          <div className="mx-auto w-16 text-sun-soft">
            <Flower strokeWidth={2} className="w-full" />
          </div>
          <h2 className="mx-auto mt-6 max-w-[18ch] text-[clamp(2.1rem,4.4vw,3.6rem)] !text-ivory [&_em]:text-sun-soft">{rich("Dar o primeiro passo *pode ser só uma mensagem.*")}</h2>
          <p className="mx-auto mt-4 max-w-[30rem] text-ivory/75">Conte em poucas palavras o que você procura. Respondo com calma e discrição.</p>
          <div className="mt-8">
            <a
              href={waLink(waText(msg))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-full bg-ivory px-8 font-medium text-pink shadow-soft transition-colors hover:bg-white"
            >
              Enviar uma mensagem
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
