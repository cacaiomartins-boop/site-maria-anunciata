import { useRef } from "react";
import { gsap, ScrollTrigger } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { mirror } from "../data/clinic";
import { Eyebrow, SplitHeading, rich } from "./ui";
import { Flower } from "./Flower";
import { WhatsAppButton } from "./WhatsAppButton";

export function Mirror() {
  const root = useRef<HTMLElement>(null);

  useMM(root, ({ motion, desktop }) => {
    if (!motion) return;
    const el = root.current!;
    const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-mirror-line]"));
    const markers = Array.from(el.querySelectorAll("[data-mirror-marker]"));
    const closing = Array.from(el.querySelectorAll("[data-mirror-closing] > *"));
    const flower = el.querySelector("[data-mirror-flower] svg") as SVGSVGElement;
    const petals = Array.from(flower.querySelectorAll(".flower-petal"));
    const dot = Array.from(flower.querySelectorAll(".flower-dot, .flower-bdot"));
    const rules = Array.from(flower.querySelectorAll(".flower-rule"));
    const win = el.querySelector<HTMLElement>("[data-mirror-window]")!;
    const list = el.querySelector<HTMLElement>("[data-mirror-list]")!;
    gsap.set(lines.concat(closing as HTMLElement[]), { visibility: "visible" });

    if (desktop) {
      el.dataset.pinned = "true";
      // Maior fonte em que a lista inteira cabe na janela (busca binária entre 16px e a fonte padrão)
      const fit = () => {
        const def = Math.min(Math.max(1.15 * 16, Math.min(0.019 * innerWidth, 0.032 * innerHeight)), 32);
        let lo = 16, hi = def;
        win.style.setProperty("--mfs", `${hi}px`);
        if (list.scrollHeight <= win.clientHeight) return;
        for (let i = 0; i < 12; i++) {
          const mid = (lo + hi) / 2;
          win.style.setProperty("--mfs", `${mid}px`);
          if (list.scrollHeight <= win.clientHeight) lo = mid;
          else hi = mid;
        }
        win.style.setProperty("--mfs", `${lo}px`);
      };
      fit();
      document.fonts?.ready.then(fit);
      const onRefresh = () => fit();
      ScrollTrigger.addEventListener("refreshInit", onRefresh);

      gsap.set(lines, { opacity: 0.35, x: 16 });
      gsap.set(markers, { opacity: 0, scale: 0 });
      gsap.set(petals, { drawSVG: "50% 50%" });
      gsap.set(dot, { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(rules, { drawSVG: "100% 100%" });
      gsap.set(closing, { opacity: 0, y: 28 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => "+=" + 1.6 * innerHeight,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      });
      lines.forEach((ln, i) => {
        if (i > 0) {
          tl.to(lines[i - 1], { opacity: 0.75, duration: 0.4 }, i);
          tl.to(markers[i - 1], { scale: 0, opacity: 0, duration: 0.3 }, i);
        }
        tl.to(ln, { opacity: 1, x: 0, duration: 0.5, ease: "power1.out" }, i);
        tl.to(markers[i], { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, i + 0.08);
        if (petals[i]) tl.to(petals[i], { drawSVG: "0% 100%", duration: 0.9, ease: "power1.inOut" }, i);
      });
      const end = lines.length;
      tl.to(dot, { scale: 1, duration: 0.4, ease: "back.out(2)" }, end);
      tl.to(rules, { drawSVG: "0% 100%", duration: 0.8 }, end);
      tl.to(closing, { opacity: 1, y: 0, duration: 0.7, stagger: 0.2, ease: "power2.out" }, end);
      tl.to({}, { duration: 0.4 });

      const onFocus = () => tl.scrollTrigger?.scroll(tl.scrollTrigger.end);
      closing.forEach((c) => c.addEventListener("focusin", onFocus));
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", onRefresh);
        closing.forEach((c) => c.removeEventListener("focusin", onFocus));
        delete el.dataset.pinned;
        win.style.removeProperty("--mfs");
      };
    }

    // Mobile / tela baixa: sem pin
    gsap.set(lines, { opacity: 0.35, x: 16 });
    gsap.set(markers, { opacity: 0, scale: 0 });
    gsap.set(closing, { opacity: 0, y: 28 });
    lines.forEach((ln, i) => {
      const set = (o: number, x: number, m: boolean) => {
        gsap.to(ln, { opacity: o, x, duration: 0.9 });
        gsap.to(markers[i], { opacity: m ? 1 : 0, scale: m ? 1 : 0, duration: 0.6, ease: "back.out(2)" });
      };
      ScrollTrigger.create({
        trigger: ln,
        start: "top 65%",
        end: "bottom 65%",
        onEnter: () => set(1, 0, true),
        onLeave: () => set(0.75, 0, false),
        onEnterBack: () => set(1, 0, true),
        onLeaveBack: () => set(0.35, 16, false),
      });
    });
    gsap.set(petals, { drawSVG: "50% 50%" });
    gsap.set(dot, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(rules, { drawSVG: "100% 100%" });
    gsap
      .timeline({ scrollTrigger: { trigger: flower, start: "top 85%", once: true } })
      .to(petals, { drawSVG: "0% 100%", duration: 1.4, stagger: 0.12, ease: "power2.inOut" }, 0)
      .to(dot, { scale: 1, duration: 0.6, ease: "back.out(2)" }, 0.8)
      .to(rules, { drawSVG: "0% 100%", duration: 1.1 }, 0.8);
    gsap.to(closing, { opacity: 1, y: 0, duration: 1.2, stagger: 0.14, scrollTrigger: { trigger: closing[0], start: "top 85%", once: true } });
  });

  return (
    <section
      id="espelho"
      ref={root}
      className="relative overflow-clip bg-linen py-24 sm:py-28 lg:py-32 [&[data-pinned=true]]:flex [&[data-pinned=true]]:h-svh [&[data-pinned=true]]:items-center [&[data-pinned=true]]:py-0"
    >
      <div className="container-site w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow n="01">Talvez seja com você</Eyebrow>
            <SplitHeading className="h2-section max-w-[14ch]">{rich(mirror.title)}</SplitHeading>
            <div data-mirror-flower className="mt-8 hidden w-[min(100%,24rem,36svh)] text-blue lg:block">
              <Flower base multi strokeWidth={2} className="w-full" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div data-mirror-window>
              <div data-mirror-list>
                <ol>
                  {mirror.lines.map((l, i) => (
                    <li
                      key={i}
                      data-mirror-line
                      className="grid grid-cols-[1.75rem_1fr_auto] items-center gap-x-5 border-b border-blue/25 py-6 first:border-t sm:grid-cols-[2rem_1fr_auto] sm:gap-x-7 sm:py-7"
                    >
                      <span className="text-[.8rem] font-medium tracking-wider text-blue">{String(i + 1).padStart(2, "0")}</span>
                      <span data-mirror-text className="font-display text-[1.4rem] leading-[1.2] text-ink sm:text-[1.6rem]">
                        {l}
                      </span>
                      <span data-mirror-marker className="size-3 rounded-full bg-pink" />
                    </li>
                  ))}
                </ol>
                <div data-mirror-closing className="pt-8 lg:pt-[clamp(.75rem,2.5svh,1.75rem)]">
                  <p className="max-w-[34rem] text-[1.05rem] text-text lg:text-[clamp(.9rem,2.2svh,1.0625rem)]">{mirror.closing}</p>
                  <div className="mt-5 lg:mt-[clamp(.5rem,2svh,1.25rem)]">
                    <WhatsAppButton variant="outline" message="espelho">
                      {mirror.cta}
                    </WhatsAppButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
