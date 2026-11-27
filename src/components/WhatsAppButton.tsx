import { useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "../motion/setup";
import { useMM } from "../motion/hooks";
import { waLink, waText } from "../data/clinic";

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.47 15.03L2 22l5.1-1.34A9.92 9.92 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.02.8.8-2.95-.2-.3a8.2 8.2 0 1 1 6.9 3.77Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.17.24-.64.8-.78.96-.14.17-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.14-.25 0-.38.1-.5.12-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.47-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31c-.22.25-.85.83-.85 2.03s.87 2.36.99 2.52c.12.17 1.71 2.6 4.14 3.65.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.46-.6 1.66-1.17.2-.57.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

type Variant = "primary" | "outline" | "light" | "ghost";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-pink text-ivory shadow-pink hover:bg-pink-deep",
  outline: "border border-pink/40 text-pink hover:border-pink hover:bg-pink hover:text-ivory",
  light: "bg-ivory text-pink shadow-soft hover:bg-white",
  ghost: "text-pink underline decoration-pink/30 underline-offset-[6px] hover:decoration-pink",
};

export function WhatsAppButton({
  message = "geral",
  children,
  variant = "primary",
  size = "md",
  icon = "whatsapp",
  className = "",
  magnetic = true,
  extra,
}: {
  message?: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  icon?: "whatsapp" | "arrow" | "none";
  className?: string;
  magnetic?: boolean;
  extra?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useMM(ref, ({ motion, fine }) => {
    if (!motion || !fine || !magnetic || variant === "ghost") return;
    const el = ref.current!;
    const qx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const qy = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      qx((e.clientX - (r.left + r.width / 2)) * 0.18);
      qy((e.clientY - (r.top + r.height / 2)) * 0.28);
    };
    const leave = () => {
      qx(0);
      qy(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  });

  const sizes = size === "lg" ? "h-14 px-7 text-[1.02rem] sm:h-[3.75rem] sm:px-8" : "h-12 px-6 text-[0.95rem]";
  const text = extra ? waText(`${message}`) : waText(message);

  const track = () => {
    const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
    w.dataLayer?.push({ event: "whatsapp_click", message });
    w.gtag?.("event", "whatsapp_click", { message });
    w.fbq?.("track", "Contact");
  };

  return (
    <a
      ref={ref}
      href={waLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={track}
      className={`inline-flex items-center justify-center gap-3 rounded-full font-medium tracking-[0.01em] transition-[color,background-color,border-color,box-shadow] duration-500 ease-[var(--ease-silk)] ${sizes} ${VARIANTS[variant]} ${className}`}
    >
      {icon === "whatsapp" && <WhatsAppIcon className="size-[1.15em]" />}
      <span>{children}</span>
      {icon === "arrow" && <ArrowRight className="size-[1.1em]" aria-hidden="true" />}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}
