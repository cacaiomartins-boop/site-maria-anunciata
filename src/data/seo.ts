// SEO de cada página (título, descrição, dados estruturados). Usado pelo componente Seo (navegador)
// e pelo scripts/prerender.mjs (HTML estático gerado no build), para os dois saírem iguais.
import { clinic, faq } from "./clinic";
import { themes, type Theme } from "./themes";

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  faqItems?: { q: string; a: string }[];
  home?: boolean;
  noindex?: boolean;
  theme?: Theme;
};

const BRAND = "Maria Anunciata";

/** Endereço completo (https + www). A home termina em "/", as demais não. */
export const absUrl = (path: string) => clinic.siteUrl + path;

export const homeSeo: PageSeo = {
  path: "/",
  home: true,
  title: `Psicóloga online | ${clinic.name}, ${clinic.registry}`,
  description: `Psicoterapia psicodinâmica online com ${clinic.name} (${clinic.registry}). Adolescentes, adultos, casais e terceira idade, no Brasil e no exterior.`,
  faqItems: faq,
};

export const privacySeo: PageSeo = {
  path: "/privacidade",
  title: `Política de privacidade | ${BRAND}`,
  description: "Como este site trata os seus dados, conforme a LGPD.",
};

export const notFoundSeo: PageSeo = {
  path: "/404",
  title: `Página não encontrada | ${BRAND}`,
  description: "Esta página não existe. Volte ao início do site.",
  noindex: true,
};

export const themeSeo = (t: Theme): PageSeo => ({
  path: `/terapia/${t.slug}`,
  title: `${t.seoTitle} | ${BRAND}`,
  description: t.seoDescription,
  faqItems: t.page.faq,
  theme: t,
});

/** Páginas reais e indexáveis (vão para o sitemap). */
export const indexablePages = (): PageSeo[] => [homeSeo, ...themes.map(themeSeo), privacySeo];

const id = (frag: string) => `${absUrl("/")}#${frag}`;
const KNOWS = ["Psicoterapia psicodinâmica", "Supervisão clínica", "Terapia de casal", "Dependência emocional", "Luto", "Ansiedade", "Terceira idade", "Adolescentes"];

export function buildGraph(p: PageSeo): object[] {
  const graph: object[] = [];
  const url = absUrl(p.path);
  const practice = { "@type": ["ProfessionalService", "MedicalBusiness"], "@id": id("pratica"), name: `${clinic.name} · Psicóloga`, url: absUrl("/") };

  if (p.home) {
    graph.push({ "@type": "WebSite", "@id": id("site"), url: absUrl("/"), name: `${clinic.name} · Psicóloga`, inLanguage: "pt-BR", publisher: { "@id": id("pratica") } });
    graph.push({
      ...practice,
      description: p.description,
      image: absUrl(clinic.photo),
      telephone: "+55 11 96715-4499",
      areaServed: { "@type": "Country", name: "Brasil" },
      knowsLanguage: "pt-BR",
      knowsAbout: KNOWS,
      identifier: { "@type": "PropertyValue", propertyID: "CRP", value: "06/88169" },
      founder: { "@id": id("maria") },
      contactPoint: { "@type": "ContactPoint", contactType: "agendamento", telephone: "+55 11 96715-4499", availableLanguage: "pt-BR" },
      sameAs: [clinic.doctoralia],
    });
    graph.push({
      "@type": "Person",
      "@id": id("maria"),
      name: clinic.name,
      jobTitle: "Psicóloga",
      url: absUrl("/"),
      image: absUrl(clinic.photo),
      identifier: { "@type": "PropertyValue", propertyID: "CRP", value: "06/88169" },
      alumniOf: { "@type": "EducationalOrganization", name: "Instituto Sedes Sapientiae" },
      knowsAbout: KNOWS,
      knowsLanguage: "pt-BR",
      worksFor: { "@id": id("pratica") },
      sameAs: [clinic.doctoralia],
    });
  }

  if (p.theme) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: absUrl("/") },
        { "@type": "ListItem", position: 2, name: "Como posso ajudar", item: `${absUrl("/")}#como-ajudo` },
        { "@type": "ListItem", position: 3, name: p.theme.label, item: url },
      ],
    });
    graph.push({
      "@type": "Service",
      name: p.theme.label,
      serviceType: "Psicoterapia online",
      description: p.description,
      url,
      provider: practice,
    });
  }

  if (p.faqItems?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: p.faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return graph;
}

export const jsonLd = (p: PageSeo): string | null => {
  const graph = buildGraph(p);
  return graph.length ? JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) : null;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Tags do <head> que mudam de página para página (entram no HTML estático no build). */
export function headTags(p: PageSeo): string {
  const out: string[] = [
    `<meta name="description" content="${esc(p.description)}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
  ];
  if (!p.noindex) {
    out.push(`<link rel="canonical" href="${absUrl(p.path)}" />`, `<meta property="og:url" content="${absUrl(p.path)}" />`);
  }
  if (p.home) out.push(`<link rel="preload" as="image" href="${clinic.photo}" fetchpriority="high" />`);
  const ld = jsonLd(p);
  if (ld) out.push(`<script id="ld-json" type="application/ld+json">${ld.replace(/</g, "\\u003c")}</script>`);
  return out.join("\n    ");
}
