// Só roda no build (scripts/prerender.mjs): gera o HTML de cada página para o Google e as IAs lerem sem JavaScript.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App";
import { absUrl, headTags, indexablePages, notFoundSeo, type PageSeo } from "./data/seo";

export function render(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <AppRoutes />
    </StaticRouter>,
  );
}

export { absUrl, headTags, indexablePages, notFoundSeo };
export type { PageSeo };
