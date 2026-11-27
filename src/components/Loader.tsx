import { useEffect, useRef, useState } from "react";
import { gsap, getLenis, reduceMotion } from "../motion/setup";
import { Flower } from "./Flower";

const KEY = "site-intro-seen";

export function shouldShowIntro(): boolean {
  if (typeof window === "undefined") return false;
  if (reduceMotion()) return false;
  if (/[?&]intro=1/.test(location.search)) return true;
  try {
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export function Loader() {
  const [show] = useState(() => {
    const s = shouldShowIntro();
    (window as unknown as { __introActive?: boolean }).__introActive = s;
    return s;
  });
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!show) return;
    const el = root.current;
    if (!el) return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    const html = document.documentElement;
    html.style.overflow = "hidden";
    getLenis()?.stop();
    const block = (e: Event) => e.preventDefault();
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      html.style.overflow = "";
      getLenis()?.start();
      window.removeEventListener("wheel", block);
      window.removeEventListener("touchmove", block);
      (window as unknown as { __introActive?: boolean }).__introActive = false;
      window.dispatchEvent(new Event("site:intro-done"));
    };

    const petals = el.querySelectorAll(".flower-petal");
    const dot = el.querySelectorAll(".flower-dot, .flower-bdot");
    const rules = el.querySelectorAll(".flower-rule");
    const word = el.querySelector("[data-word]");
    const role = el.querySelector("[data-role]");
    const bar = el.querySelector("[data-bar]");

    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    tl.fromTo(petals, { drawSVG: "50% 50%" }, { drawSVG: "0% 100%", duration: 1.2, stagger: 0.12, ease: "power2.inOut" }, 0)
      .fromTo(dot, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.4)
      .fromTo(rules, { autoAlpha: 0, drawSVG: "100% 100%" }, { autoAlpha: 1, drawSVG: "0% 100%", duration: 0.9, ease: "breath" }, 0.45)
      .fromTo(word, { yPercent: 105 }, { yPercent: 0, duration: 0.9 }, 0.65)
      .fromTo(role, { autoAlpha: 0, scaleX: 1.22 }, { autoAlpha: 1, scaleX: 1, duration: 1, ease: "power3.out" }, 0.8)
      .fromTo(bar, { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
      .add(() => {
        el.style.pointerEvents = "none";
        finish();
      }, 1.85)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "expo.inOut" }, 1.85);

    const safety = window.setTimeout(() => {
      finish();
      setGone(true);
    }, 3800);

    return () => {
      window.clearTimeout(safety);
      tl.kill();
      finish();
    };
  }, [show]);

  if (!show || gone) return null;
  return (
    <div
      ref={root}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-cream text-blue"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center">
        <Flower base multi strokeWidth={3} className="w-[7.5rem] sm:w-[8.75rem]" />
        <div className="mt-5 flex flex-col items-center text-ink">
          <span className="overflow-hidden">
            <span data-word className="block font-display text-[1.6rem] font-semibold uppercase tracking-[0.22em] sm:text-[1.9rem]">
              Maria Anunciata
            </span>
          </span>
          <span data-role className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.5em] text-blue">
            Psicóloga
          </span>
        </div>
        <div className="mt-7 h-px w-36 bg-blue/15 sm:w-44">
          <div data-bar className="h-full w-full bg-blue/80" />
        </div>
      </div>
    </div>
  );
}
