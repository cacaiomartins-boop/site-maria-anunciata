import { Seo } from "../components/Seo";
import { Hero } from "../components/Hero";
import { About, Themes, How, Reviews, Faq, Contact } from "../components/Sections";

export default function Home() {
  return (
    <>
      <Seo
        home
        title="Psicóloga em São Paulo | Terapia online · Maria Anunciata Caporrino"
        description="Psicoterapia online com Maria Anunciata Caporrino, psicóloga em São Paulo (CRP 06/88169). Adolescentes, adultos, casais e terceira idade. Mais de 20 anos de experiência."
      />
      <Hero />
      <About />
      <Themes />
      <How />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
