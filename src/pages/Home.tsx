import { Seo } from "../components/Seo";
import { Hero } from "../components/Hero";
import { Mirror } from "../components/Mirror";
import { Manifesto } from "../components/Manifesto";
import { Themes } from "../components/Themes";
import { About } from "../components/About";
import { Process } from "../components/Process";
import { Service } from "../components/Service";
import { Reviews } from "../components/Reviews";
import { Faq } from "../components/Faq";
import { Contact } from "../components/Contact";

export default function Home() {
  return (
    <>
      <Seo
        home
        title="Psicóloga em São Paulo | Terapia online · Maria Anunciata Caporrino"
        description="Psicoterapia online com Maria Anunciata Caporrino, psicóloga em São Paulo (CRP 06/88169). Adolescentes, adultos, casais e terceira idade. Mais de 20 anos de experiência."
      />
      <Hero />
      <Mirror />
      <Manifesto />
      <Themes />
      <About />
      <Process />
      <Service />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
