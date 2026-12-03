import { useEffect } from "react";
import { absUrl, jsonLd, type PageSeo } from "../data/seo";

// No navegador, mantém o <head> em dia quando o visitante troca de página sem recarregar.
// O HTML estático de cada página já sai com estas mesmas tags (scripts/prerender.mjs).
function setTag(sel: string, create: () => HTMLElement, set: (el: HTMLElement) => void) {
  let el = document.head.querySelector<HTMLElement>(sel);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  set(el);
}
const meta = (attr: "name" | "property", key: string, content: string) =>
  setTag(
    `meta[${attr}="${key}"]`,
    () => {
      const m = document.createElement("meta");
      m.setAttribute(attr, key);
      return m;
    },
    (el) => el.setAttribute("content", content),
  );

export function Seo({ page }: { page: PageSeo }) {
  useEffect(() => {
    document.title = page.title;
    meta("name", "description", page.description);
    meta("name", "robots", page.noindex ? "noindex, follow" : "index, follow");
    meta("property", "og:title", page.title);
    meta("property", "og:description", page.description);
    meta("name", "twitter:title", page.title);
    meta("name", "twitter:description", page.description);

    const canon = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (page.noindex) {
      canon?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    } else {
      setTag(
        'link[rel="canonical"]',
        () => {
          const l = document.createElement("link");
          l.rel = "canonical";
          return l;
        },
        (el) => el.setAttribute("href", absUrl(page.path)),
      );
      meta("property", "og:url", absUrl(page.path));
    }

    const ld = jsonLd(page);
    const s = document.getElementById("ld-json");
    if (ld) {
      setTag(
        "#ld-json",
        () => {
          const el = document.createElement("script");
          el.id = "ld-json";
          el.setAttribute("type", "application/ld+json");
          return el;
        },
        (el) => {
          el.textContent = ld;
        },
      );
    } else s?.remove();
  }, [page]);
  return null;
}
