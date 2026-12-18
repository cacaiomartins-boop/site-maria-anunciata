import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { themeBySlug, themes } from "../data/themes";
import { themeSeo } from "../data/seo";
import { Seo } from "../components/Seo";
import { Eyebrow, Reveal, rich } from "../components/ui";
import { FitBox } from "../components/FitBox";
import { PsiWatermark, Sparkles } from "../components/Flower";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { FaqList } from "../components/Sections";
import { SectionLink } from "../components/Header";
import NotFound from "./NotFound";

export default function ThemePage() {
  const { slug } = useParams();
  const theme = themeBySlug(slug);
  if (!theme) return <NotFound />;
  return <ThemeContent theme={theme} />;
}

function ThemeContent({ theme }: { theme: NonNullable<ReturnType<typeof themeBySlug>> }) {
  const p = theme.page;
  const seo = useMemo(() => themeSeo(theme), [theme]);
  const others = themes.filter((t) => t.slug !== theme.slug);
  const msg = theme.waMsg ?? `me identifiquei com o tema ${theme.label}. Gostaria de agendar um horário.`;

  return (
    <>
      <Seo page={seo} />

      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-clip pb-16 pt-28 lg:pt-[clamp(4.5rem,11svh,6rem)] lg:pb-4">
        <PsiWatermark className="-right-20 top-20 size-[34rem] max-lg:hidden" />
        <Sparkles className="right-[14%] top-[26%] hidden lg:block" />
        <div className="container-site relative z-[2]">
          <FitBox>
            <Reveal>
              <nav aria-label="Você está em" className="t-small text-muted">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link to="/" className="hover:text-accent">Início</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><SectionLink href="#como-ajudo" className="hover:text-accent">Como posso ajudar</SectionLink></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-ink">{theme.label}</li>
                </ol>
              </nav>
              <Eyebrow className="mt-10">{theme.eyebrow ?? `Psicoterapia · ${theme.label}`}</Eyebrow>
              <h1 className="mt-5 max-w-[18ch] text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.14] lg:text-[clamp(2.2rem,min(5vw,8svh),4.2rem)]">
                {p.h1a} <br />
                <em>{p.h1b}</em>
              </h1>
              <p className="t-lead mt-6 max-w-[38rem] text-ink/90">{p.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <WhatsAppButton size="lg" message={msg}>
                  Conversar sobre isso
                </WhatsAppButton>
                <SectionLink href="#como-funciona" className="u-link text-accent">
                  Como funciona a psicoterapia
                </SectionLink>
              </div>
            </Reveal>
          </FitBox>
        </div>
      </section>

      <section className="fit-section bg-ivory">
        <div className="container-site w-full">
          <FitBox>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <Eyebrow>Talvez seja com você</Eyebrow>
                <h2 className="h2-section">{rich("Você *se reconhece* em alguma destas situações?")}</h2>
              </Reveal>
              <Reveal as="ul" delay={120} className="border-b border-line lg:col-span-7">
                {p.recognize.map((r) => (
                  <li key={r} className="t-h3 border-t border-line py-5 !leading-snug lg:py-[clamp(.7rem,2.6svh,1.4rem)]">
                    {r}
                  </li>
                ))}
              </Reveal>
            </div>
          </FitBox>
        </div>
      </section>

      <section className="fit-section">
        <div className="container-site w-full">
          <FitBox>
            <Reveal>
              <Eyebrow>Como a psicoterapia ajuda</Eyebrow>
              <h2 className="h2-section max-w-[20ch]">{rich("Um caminho *no seu ritmo.*")}</h2>
            </Reveal>
            <Reveal as="ul" delay={120} className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-[clamp(1rem,4svh,2.5rem)]">
              {p.ways.map((w, i) => (
                <li key={w.title} className="border-t border-line pt-5">
                  <span className="font-display text-[1.3rem] italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h3 mt-1">{w.title}</h3>
                  <p className="t-body mt-2">{w.text}</p>
                </li>
              ))}
            </Reveal>
            <Reveal className="mt-10 max-w-[40rem] lg:mt-[clamp(1rem,4svh,2.5rem)]">
              <p className="t-body text-text">{p.approach}</p>
              <div className="mt-6">
                <WhatsAppButton message={msg} variant="outline">
                  Agendar uma conversa
                </WhatsAppButton>
              </div>
            </Reveal>
          </FitBox>
        </div>
      </section>

      {p.zones && (
        <section className="fit-section bg-blue-soft/70">
          <div className="container-site w-full">
            <FitBox>
              <Reveal className="max-w-[40rem]">
                <Eyebrow>Fusos horários</Eyebrow>
                <h2 className="h2-section">{rich(p.zones.title)}</h2>
                <p className="t-body mt-5">{p.zones.intro}</p>
              </Reveal>
              <Reveal as="ul" delay={120} className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-[clamp(1rem,3.5svh,2rem)]">
                {p.zones.items.map((z) => (
                  <li key={z.place} className="rounded-[1.25rem] border border-line bg-cream/70 p-7 lg:p-[clamp(1.1rem,3svh,1.75rem)]">
                    <h3 className="t-h3">{z.place}</h3>
                    <p className="t-small mt-1 text-muted">{z.cities}</p>
                    <p className="eyebrow mt-4 !text-accent">{z.diff}</p>
                    <p className="t-body mt-2">{z.hours}</p>
                  </li>
                ))}
              </Reveal>
              <Reveal className="mt-8 lg:mt-[clamp(1rem,3svh,1.75rem)]">
                <p className="t-body max-w-[40rem] font-display italic text-muted">{p.zones.note}</p>
                <div className="mt-5">
                  <WhatsAppButton message={msg} variant="outline">
                    Combinar meu horário
                  </WhatsAppButton>
                </div>
              </Reveal>
            </FitBox>
          </div>
        </section>
      )}

      <section className={`fit-section ${p.zones ? "" : "bg-blue-soft/70"}`}>
        <div className="container-site w-full">
          <FitBox>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-4">
                <Eyebrow>Dúvidas</Eyebrow>
                <h2 className="h2-section">{rich("Perguntas *sobre este tema.*")}</h2>
              </Reveal>
              <Reveal delay={120} className="lg:col-span-8">
                <FaqList items={p.faq} />
              </Reveal>
            </div>
          </FitBox>
        </div>
      </section>

      <section className="fit-section bg-ivory">
        <div className="container-site w-full">
          <FitBox>
            <Reveal>
              <Eyebrow>Outros temas</Eyebrow>
              <h2 className="h2-section">{rich("Também posso *ajudar com:*")}</h2>
            </Reveal>
            <Reveal as="ul" delay={120} className="mt-8 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:mt-[clamp(1rem,3svh,2rem)]">
              {others.map((t) => (
                <li key={t.slug} className="border-b border-line">
                  <Link to={`/terapia/${t.slug}`} className="group flex items-center justify-between gap-4 py-4 lg:py-[clamp(.5rem,1.8svh,1rem)]">
                    <span className="t-h3 transition-colors group-hover:text-accent">{t.label}</span>
                    <ArrowRight className="size-4 text-accent opacity-60" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </Reveal>
            <Reveal className="mt-10 text-center lg:mt-[clamp(1rem,4svh,2.5rem)]">
              <WhatsAppButton size="lg" message={msg}>
                Enviar uma mensagem
              </WhatsAppButton>
            </Reveal>
          </FitBox>
        </div>
      </section>
    </>
  );
}
