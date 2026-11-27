import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./WhatsAppButton";
import { waLink, waText } from "../data/clinic";

export function FloatingWhatsApp() {
  const [past, setPast] = useState(false);
  const [avoid, setAvoid] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let io: IntersectionObserver | undefined;
    const t = window.setTimeout(() => {
      const hidden = new Set<Element>();
      io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => (e.isIntersecting ? hidden.add(e.target) : hidden.delete(e.target)));
          setAvoid(hidden.size > 0);
        },
        { rootMargin: "-66% 0px 0px 0px" },
      );
      document.querySelectorAll("[data-float-avoid], footer").forEach((n) => io!.observe(n));
      const dk = new IntersectionObserver(
        (es) => {
          const on = es.some((e) => e.isIntersecting);
          setDark(on);
        },
        { rootMargin: "-85% 0px 0px 0px" },
      );
      document.querySelectorAll('[data-theme="dark"]').forEach((n) => dk.observe(n));
    }, 400);
    return () => {
      window.clearTimeout(t);
      io?.disconnect();
    };
  }, []);

  const show = past && !avoid;
  return (
    <a
      href={waLink(waText("header"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar conversa pelo WhatsApp (abre em nova aba)"
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-4 right-4 z-40 flex h-[3.625rem] items-center gap-0 rounded-full px-[1.0rem] shadow-pink transition-all duration-500 ease-[var(--ease-silk)] hover:gap-3 focus-visible:gap-3 sm:bottom-6 sm:right-6 lg:h-[3.75rem] ${
        dark ? "bg-ivory text-pink" : "bg-pink text-ivory"
      } ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[.95rem] font-medium opacity-0 transition-all duration-500 group-hover:max-w-[10rem] group-hover:opacity-100 group-focus-visible:max-w-[10rem] group-focus-visible:opacity-100">
        Agendar conversa
      </span>
      <WhatsAppIcon className="size-[1.65rem]" />
    </a>
  );
}
