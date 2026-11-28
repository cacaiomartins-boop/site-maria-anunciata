import { Seo } from "../components/Seo";
import { clinic } from "../data/clinic";

export default function Privacy() {
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <Seo title={`Política de privacidade · ${clinic.name}`} description="Como este site trata os seus dados, conforme a LGPD." path="/privacidade" />
      <div className="container-site max-w-3xl">
        <h1 className="text-[clamp(2.2rem,6vw,3.6rem)]">
          Política de <em>privacidade</em>
        </h1>
        <div className="mt-8 space-y-5">
          <p>
            Este site é da psicóloga {clinic.name} ({clinic.registry}). Aqui explico, de forma simples, como os seus dados são tratados, de acordo com a Lei Geral de Proteção de Dados (LGPD).
          </p>
          <h2 className="!text-[1.7rem]">O que eu coleto</h2>
          <p>Este site não tem banco de dados nem guarda informações suas. Os botões apenas abrem uma mensagem no seu WhatsApp, e você decide se envia.</p>
          <h2 className="!text-[1.7rem]">Informações de saúde</h2>
          <p>Não peço nem recebo informações sobre a sua saúde por este site. Qualquer assunto clínico é tratado somente nas sessões, com sigilo profissional.</p>
          <h2 className="!text-[1.7rem]">Fontes e serviços de terceiros</h2>
          <p>O site usa fontes do Google Fonts e links para o WhatsApp e o Doctoralia. Ao clicar nesses links, você passa a seguir as políticas desses serviços.</p>
          <h2 className="!text-[1.7rem]">Seus direitos</h2>
          <p>Você pode pedir informações sobre os dados que eventualmente eu tenha recebido pelo WhatsApp, a correção ou a exclusão deles, a qualquer momento, pelo próprio WhatsApp.</p>
          <p className="text-[.9rem] text-muted">Última atualização: novembro de 2026.</p>
        </div>
      </div>
    </section>
  );
}
