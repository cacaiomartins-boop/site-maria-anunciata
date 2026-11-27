import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { Flower } from "../components/Flower";

export default function NotFound() {
  return (
    <section className="grid min-h-[100svh] place-items-center bg-cream px-6 pt-24 text-center">
      <Seo title="Página não encontrada · Maria Anunciata Caporrino" description="Esta página não existe. Volte ao início do site." />
      <div>
        <div className="mx-auto w-20 text-blue">
          <Flower multi strokeWidth={2} className="w-full" />
        </div>
        <h1 className="mt-6 text-[clamp(2.4rem,6vw,4rem)]">Essa página não <em className="text-pink">existe.</em></h1>
        <p className="mt-3 text-text">Mas o caminho de volta é simples.</p>
        <Link to="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-pink px-6 font-medium text-ivory shadow-pink">
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
