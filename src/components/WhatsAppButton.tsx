import { type ReactNode } from "react";
import { waLink, waText } from "../data/clinic";

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.47 15.03L2 22l5.1-1.34A9.92 9.92 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.02.8.8-2.95-.2-.3a8.2 8.2 0 1 1 6.9 3.77Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.17.24-.64.8-.78.96-.14.17-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.14-.25 0-.38.1-.5.12-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.55-1.33-.76-1.82-.2-.47-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.31c-.22.25-.85.83-.85 2.03s.87 2.36.99 2.52c.12.17 1.71 2.6 4.14 3.65.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.46-.6 1.66-1.17.2-.57.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

const VARIANTS = {
  primary: "bg-accent text-ivory hover:bg-accent-deep",
  outline: "border border-accent/50 text-accent hover:border-accent hover:bg-accent hover:text-ivory",
  light: "bg-sun text-ink hover:bg-white",
};

export function WhatsAppButton({
  message = "geral",
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  message?: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: "md" | "lg";
  className?: string;
}) {
  const sizes = size === "lg" ? "min-h-[3.5rem] px-8 py-2.5 text-[1.12rem]" : "min-h-12 px-5 py-2 text-[1.02rem]";
  return (
    <a
      href={waLink(waText(message))}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full text-center font-medium leading-snug transition-colors duration-500 ${sizes} ${VARIANTS[variant]} ${className}`}
    >
      <WhatsAppIcon className="size-[1.1em] shrink-0" />
      <span>{children}</span>
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}
