import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Intro } from "./Intro";

export function Layout() {
  const { pathname, hash } = useLocation();

  // Entrada suave: observa os blocos .reveal da página atual
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    // com a abertura na tela, a página só entra quando ela sai
    const wait = document.documentElement.classList.contains("intro-on") ? 2500 : 0;
    let io: IntersectionObserver | undefined;
    const start = window.setTimeout(() => {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      els.forEach((e) => io?.observe(e));
    }, wait);
    // segurança: nada fica escondido se o observador falhar
    const t = window.setTimeout(() => els.forEach((e) => e.classList.add("is-in")), 6000 + wait);
    return () => {
      io?.disconnect();
      window.clearTimeout(start);
      window.clearTimeout(t);
    };
  }, [pathname]);

  // Topo ao trocar de página; âncora quando vier de outra página
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
      else window.scrollTo(0, 0);
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return (
    <>
      <Intro />
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
