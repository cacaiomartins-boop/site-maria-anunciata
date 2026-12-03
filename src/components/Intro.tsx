import { useEffect, useState } from "react";

// Abertura curta: o símbolo Ψ se desenha e o nome aparece. Só uma vez por visita, e não roda com "reduzir movimento".
const KEY = "intro-vista";

export function Intro() {
  const [phase, setPhase] = useState<"off" | "on" | "out">(() => (typeof document !== "undefined" && document.documentElement.classList.contains("intro-on") ? "on" : "off"));

  useEffect(() => {
    if (phase === "off") return;
    const root = document.documentElement;
    const t1 = window.setTimeout(() => {
      setPhase("out");
      root.classList.remove("intro-on"); // libera a rolagem e o fundo enquanto a cortina sobe
    }, 2300);
    const t2 = window.setTimeout(() => {
      setPhase("off");
      root.classList.remove("intro-on");
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* sem armazenamento: tudo bem */
      }
    }, 3100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "off") return null;
  return (
    <div className={`intro ${phase === "out" ? "intro-out" : ""}`} onClick={() => setPhase("out")} aria-hidden="true">
      <div className="intro-inner">
        <svg viewBox="0 0 100 100" className="intro-mark" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="42" strokeWidth="2.6" pathLength="1" className="intro-draw" />
          <path d="M30 26V46C30 59 39 65 50 65C61 65 70 59 70 46V26M50 20V80" strokeWidth="4.5" pathLength="1" className="intro-draw intro-draw-2" />
        </svg>
        <p className="intro-name">Maria Anunciata</p>
        <p className="intro-role">Psicóloga</p>
      </div>
    </div>
  );
}
