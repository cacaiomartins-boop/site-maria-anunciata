import { useEffect, useState } from "react";
import { Emblem } from "./Flower";

// Abertura curta: o símbolo aparece e o nome entra em seguida. Só uma vez por visita, e não roda com "reduzir movimento".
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
        <Emblem className="intro-mark" />
        <p className="intro-name">Maria Anunciata</p>
        <p className="intro-role">Psicóloga</p>
      </div>
    </div>
  );
}
