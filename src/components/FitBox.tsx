import { useEffect, useRef, type ReactNode } from "react";

// Abaixo disso a seção passa a rolar (fica maior que a tela) em vez de encolher a letra.
const MIN_SCALE = 0.84;

/**
 * Faz o conteúdo caber em 100svh no desktop (>=1024px e >=480px de altura).
 * Escala s = (altura da janela - paddings dos ancestrais) / altura natural (mín. 0,84, máx. 1)
 * e encolhe a margem junto, para a seção continuar com 100svh sem vão.
 */
export function FitBox({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = matchMedia("(min-width:1024px) and (min-height:480px)");

    const apply = () => {
      el.style.transform = "";
      el.style.marginBlock = "";
      let s = 1;
      if (mq.matches) {
        const h = el.offsetHeight;
        if (h) {
          let chrome = 0;
          let p = el.parentElement;
          while (p) {
            const cs = getComputedStyle(p);
            chrome += parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
            if (p.tagName === "SECTION" || p.tagName === "FOOTER") break;
            p = p.parentElement;
          }
          // o cabeçalho fixo cobre o topo: garante que o conteúdo não fique por baixo dele
          const sec = el.closest("section");
          const pt = sec ? parseFloat(getComputedStyle(sec).paddingTop) : 0;
          const bar = document.querySelector<HTMLElement>("header [data-bar]")?.offsetHeight ?? 0;
          const reserve = Math.max(0, bar + 8 - pt) * 2;
          s = Math.max(MIN_SCALE, Math.min(1, (window.innerHeight - chrome - reserve) / h));
          if (s < 0.995) {
            el.style.transformOrigin = "50% 50%";
            el.style.transform = `scale(${s})`;
            el.style.marginBlock = `${-(h * (1 - s)) / 2}px`;
          } else s = 1;
        }
      }
      el.dataset.fit = s.toFixed(3);
    };

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    mq.addEventListener("change", apply);
    document.fonts?.ready.then(apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      mq.removeEventListener("change", apply);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
