import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "../motion/setup";

/**
 * Faz o conteúdo caber em 100svh no desktop (>=1024px e >=480px de altura).
 * Calcula a escala s = (altura da janela - paddings dos ancestrais) / altura natural (mín. .5, máx. 1)
 * e encolhe também a margem, para a seção continuar com 100svh sem vão.
 */
export function FitBox({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = matchMedia("(min-width:1024px) and (min-height:480px)");
    let timer: number | undefined;
    let last = 1;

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
            chrome +=
              parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
            if (p.tagName === "SECTION" || p.tagName === "FOOTER") break;
            p = p.parentElement;
          }
          s = Math.max(0.5, Math.min(1, (window.innerHeight - chrome) / h));
          if (s < 0.995) {
            el.style.transformOrigin = "50% 50%";
            el.style.transform = `scale(${s})`;
            el.style.marginBlock = `${-(h * (1 - s)) / 2}px`;
          } else s = 1;
        }
      }
      el.dataset.fit = s.toFixed(3);
      if (Math.abs(s - last) > 0.002) {
        last = s;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      }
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
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
