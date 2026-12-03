import { createElement, Fragment, type ElementType, type ReactNode } from "react";

/** "texto *destaque* texto" -> destaque em <em>. */
export function rich(text: string): ReactNode {
  return text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>));
}

/** Bloco que aparece com um fade curto ao entrar na tela (controlado pelo Layout). */
export function Reveal({ children, className = "", as = "div", delay = 0 }: { children: ReactNode; className?: string; as?: ElementType; delay?: number }) {
  return createElement(as, { className: `reveal ${className}`, style: delay ? { transitionDelay: `${delay}ms` } : undefined }, children);
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-2.5 ${className}`}>
      <span>{children}</span>
    </p>
  );
}
