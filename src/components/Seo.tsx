import { useEffect } from "react";
import { clinic, faq } from "../data/clinic";

type Props = { title: string; description: string; path?: string; faqItems?: { q: string; a: string }[]; home?: boolean };

function setMeta(sel: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(sel);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
const meta = (name: string, content: string) =>
  setMeta(`meta[name="${name}"]`, "content", content, () => {
    const m = document.createElement("meta");
    m.setAttribute("name", name);
    return m;
  });
const og = (prop: string, content: string) =>
  setMeta(`meta[property="${prop}"]`, "content", content, () => {
    const m = document.createElement("meta");
    m.setAttribute("property", prop);
    return m;
  });

export function Seo({ title, description, path = "/", faqItems, home }: Props) {
  useEffect(() => {
    document.title = title;
    meta("description", description);
    og("og:title", title);
    og("og:description", description);
    const url = clinic.siteUrl ? clinic.siteUrl.replace(/\/$/, "") + path : "";
    let canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (url) {
      if (!canon) {
        canon = document.createElement("link");
        canon.rel = "canonical";
        document.head.appendChild(canon);
      }
      canon.href = url;
      og("og:url", url);
    } else canon?.remove();

    const graph: unknown[] = [];
    if (home) {
      graph.push({
        "@type": ["Psychologist", "ProfessionalService"],
        name: `${clinic.name} · Psicóloga`,
        description,
        ...(clinic.siteUrl ? { url: clinic.siteUrl } : {}),
        image: clinic.siteUrl ? clinic.siteUrl + clinic.photo : undefined,
        areaServed: [{ "@type": "City", name: "São Paulo" }, { "@type": "Country", name: "Brasil" }],
        availableLanguage: "pt-BR",
        sameAs: [clinic.doctoralia],
        knowsAbout: ["Psicoterapia", "Terapia de casal", "Dependência emocional", "Luto", "Ansiedade", "Terceira idade", "Adolescentes"],
      });
    }
    const items = faqItems ?? (home ? faq : undefined);
    if (items?.length) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      });
    }
    let s = document.getElementById("ld-json") as HTMLScriptElement | null;
    if (graph.length) {
      if (!s) {
        s = document.createElement("script");
        s.id = "ld-json";
        s.type = "application/ld+json";
        document.head.appendChild(s);
      }
      s.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    } else s?.remove();
  }, [title, description, path, faqItems, home]);
  return null;
}
