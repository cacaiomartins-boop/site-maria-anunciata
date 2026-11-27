import { createRoot } from "react-dom/client";
import "./motion/setup";
import "./index.css";
import App from "./App";

// Sem StrictMode de propósito: a abertura e o pin do GSAP não devem rodar duas vezes em desenvolvimento.
createRoot(document.getElementById("root")!).render(<App />);
