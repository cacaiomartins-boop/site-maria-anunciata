// Roda depois do build: escreve o HTML final de cada página (com texto, <head> e dados estruturados),
// a página 404 e o sitemap.xml. O visual não muda: ao carregar, o React troca este HTML pelo mesmo conteúdo.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");

const MARK_ROOT = '<div id="root"></div>';
const MARK_HEAD = "<!--seo-head-->";
const template = readFileSync(join(dist, "index.html"), "utf8");
if (!template.includes(MARK_ROOT) || !template.includes(MARK_HEAD)) {
  throw new Error("prerender: marcador não encontrado no dist/index.html (<div id=\"root\"></div> ou <!--seo-head-->)");
}

const { render, headTags, indexablePages, notFoundSeo, absUrl } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function build(page, renderPath) {
  const body = render(renderPath);
  const h1 = (body.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) throw new Error(`prerender: ${renderPath} tem ${h1} tags H1 (deveria ter 1)`);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(page.title)}</title>`)
    .replace(MARK_HEAD, () => headTags(page))
    .replace(MARK_ROOT, () => `<div id="root">${body}</div>`);
  if (page.noindex) html = html.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');
  return html;
}

function write(file, html) {
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

const pages = indexablePages();
for (const page of pages) {
  // "/" -> index.html · "/privacidade" -> privacidade.html · "/terapia/x" -> terapia/x.html (a Vercel serve sem o .html)
  write(page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`, build(page, page.path));
}
write("404.html", build(notFoundSeo, "/404"));

const urls = pages.map((p) => `  <url>\n    <loc>${absUrl(p.path)}</loc>\n  </url>`).join("\n");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

rmSync(ssr, { recursive: true, force: true });
console.log(`prerender: ${pages.length} páginas + 404.html + sitemap.xml`);
