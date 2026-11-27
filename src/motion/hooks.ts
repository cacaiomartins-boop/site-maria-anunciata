import { type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, MQ } from "./setup";

export type Cond = { motion: boolean; desktop: boolean; fine: boolean };

/**
 * Registra animações com gsap.matchMedia e reverte tudo no cleanup.
 * `cb` só roda quando alguma condição vale; use c.motion / c.desktop / c.fine dentro dela.
 */
export function useMM(
  scope: RefObject<Element | null>,
  cb: (c: Cond, ctx: gsap.Context) => void | (() => void),
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MQ.motion, desktop: MQ.desktop, fine: MQ.fine }, (ctx) => {
        const c = (ctx.conditions ?? {}) as Record<string, boolean>;
        return cb({ motion: !!c.motion, desktop: !!c.desktop, fine: !!c.fine }, ctx);
      });
      return () => mm.revert();
    },
    { scope: scope as RefObject<HTMLElement>, dependencies: deps, revertOnUpdate: true },
  );
}
