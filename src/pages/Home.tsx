import { Seo } from "../components/Seo";
import { Hero } from "../components/Hero";
import { About, Approach, Themes, How, Reviews, Faq, Contact } from "../components/Sections";

export default function Home() {
  return (
    <>
      <Seo
        home
        title="Psicóloga online | Psicoterapia psicodinâmica · Maria Anunciata Caporrino"
        description="Psicoterapia psicodinâmica online com Maria Anunciata Caporrino (CRP 06/88169), para o Brasil e o exterior. Adolescentes, adultos, casais e terceira idade. Supervisão clínica."
      />
      <Hero />
      <About />
      <Approach />
      <Themes />
      <How />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
