import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { Flower } from "../components/Flower";

export default function NotFound() {
  return (
    <section className="grid min-h-[100svh] place-items-center px-6 pt-24 text-center">
      <Seo title="Página não encontrada · Maria Anunciata Caporrino" description="Esta página não existe. Volte ao início do site." />
      <div>
        <Flower className="mx-auto w-16 text-accent" strokeWidth={16} />
        <h1 className="mt-6 text-[clamp(2.2rem,6vw,3.6rem)]">
          Essa página não <em>existe.</em>
        </h1>
        <p className="mt-3">Mas o caminho de volta é simples.</p>
        <Link to="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-accent px-6 font-medium text-ivory hover:bg-accent-deep">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
