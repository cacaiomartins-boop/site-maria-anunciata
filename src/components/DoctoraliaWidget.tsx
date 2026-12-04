import { useEffect } from "react";

// Widget de agendamento do Doctoralia (código enviado por eles para anexar o site ao perfil).
// O link abaixo vai no HTML; o script do Doctoralia o transforma no widget depois que a página carrega.
const PROFILE = "https://www.doctoralia.com.br/perfil/maria-anunciata-caporrino-ribeiro-de-barros";

export function DoctoraliaWidget({ className = "" }: { className?: string }) {
  useEffect(() => {
    if (document.getElementById("zl-widget-s")) return;
    const js = document.createElement("script");
    js.id = "zl-widget-s";
    js.src = "https://platform.docplanner.com/js/widget.js";
    document.body.appendChild(js);
  }, []);

  return (
    <div className={className}>
      <a
        id="zl-url"
        className="zl-url"
        href={PROFILE}
        rel="nofollow"
        data-zlw-doctor="maria-anunciata-caporrino-ribeiro-de-barros"
        data-zlw-type="big_with_calendar"
        data-zlw-opinion="false"
        data-zlw-hide-branding="true"
        data-zlw-saas-only="true"
        data-zlw-a11y-title="Widget de marcação de consultas médicas"
      >
        Marque uma consulta
      </a>
    </div>
  );
}
