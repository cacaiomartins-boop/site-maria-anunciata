import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText, CustomEase);
CustomEase.create("silk", "0.22, 1, 0.36, 1");
CustomEase.create("breath", "0.45, 0, 0.2, 1");
gsap.defaults({ ease: "silk", duration: 1.1 });

// Atalho de teste: ?motion=1 liga os movimentos mesmo com "reduzir movimento" ativo no navegador.
export const FORCE_MOTION = typeof location !== "undefined" && /[?&]motion=1/.test(location.search);

export const MQ = {
  motion: FORCE_MOTION ? "(min-width: 0px)" : "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 1024px) and (min-height: 480px)",
  fine: "(hover: hover) and (pointer: fine)",
};

export const reduceMotion = () =>
  !FORCE_MOTION && typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis: Lenis | null = null;

export function startLenis(): Lenis | null {
  if (lenis || reduceMotion() || matchMedia("(pointer: coarse)").matches) return lenis;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    wheelMultiplier: 0.95,
    anchors: true,
  } as ConstructorParameters<typeof Lenis>[0]);
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

export function scrollToY(y: number, duration = 1.1) {
  if (lenis) lenis.scrollTo(y, { duration });
  else window.scrollTo({ top: y, behavior: reduceMotion() ? "auto" : "smooth" });
}
export function scrollToEl(el: Element, duration = 1.1) {
  if (lenis) lenis.scrollTo(el as HTMLElement, { duration, offset: 0 });
  else el.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
}

// O hero só anima depois da abertura (evento "site:intro-done") ou do tempo de segurança.
export function whenIntroDone(cb: () => void): () => void {
  if (!(window as unknown as { __introActive?: boolean }).__introActive) {
    const id = requestAnimationFrame(cb);
    return () => cancelAnimationFrame(id);
  }
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    window.removeEventListener("site:intro-done", run);
    cb();
  };
  window.addEventListener("site:intro-done", run);
  const t = window.setTimeout(run, 3800);
  return () => {
    done = true;
    window.removeEventListener("site:intro-done", run);
    window.clearTimeout(t);
  };
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase };
