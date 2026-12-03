import { Seo } from "../components/Seo";
import { homeSeo } from "../data/seo";
import { Hero } from "../components/Hero";
import { About, Approach, Themes, How, Reviews, Faq, Contact } from "../components/Sections";

export default function Home() {
  return (
    <>
      <Seo page={homeSeo} />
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
