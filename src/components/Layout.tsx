import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ScrollTrigger, getLenis, startLenis, scrollToEl } from "../motion/setup";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Loader } from "./Loader";

export function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    startLenis();
  }, []);

  useEffect(() => {
    const go = () => {
      if (hash) {
        const el = document.getElementById(hash.slice(1));
        if (el) {
          scrollToEl(el, 1.1);
          return;
        }
      }
      const l = getLenis();
      if (l) l.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    };
    // espera a página nova montar e os ScrollTriggers medirem
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      go();
    }, 120);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return (
    <>
      <Loader />
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
