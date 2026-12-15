import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, ".ssr-tmp");

const ROUTES = [
  "/",
  "/course",
  "/why-japan",
  "/trainer",
  "/services",
  "/contact",
  "/japanese-school-medavakkam",
  "/japanese-school-guindy",
  "/japanese-school-pallikaranai",
];

function escapeAttr(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, replacement) : html;
}

async function run() {
  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  const ssrEntryFile = path.join(ssrDir, "entry-server.js");
  const { renderRoute } = await import(pathToFileURL(ssrEntryFile).href);

  for (const route of ROUTES) {
    const { appHtml, headMeta } = renderRoute(route);

    let html = template;
    html = replaceTag(
      html,
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(headMeta.title)}</title>`
    );
    html = replaceTag(
      html,
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeAttr(headMeta.description)}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+name="keywords"[\s\S]*?\/>/,
      `<meta name="keywords" content="${escapeAttr(headMeta.keywords)}" />`
    );
    html = replaceTag(
      html,
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${escapeAttr(headMeta.canonicalUrl)}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:url"[\s\S]*?\/>/,
      `<meta property="og:url" content="${escapeAttr(headMeta.canonicalUrl)}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeAttr(headMeta.ogTitle)}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeAttr(headMeta.ogDescription)}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${escapeAttr(headMeta.ogTitle)}" />`
    );
    html = replaceTag(
      html,
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${escapeAttr(headMeta.ogDescription)}" />`
    );

    const routeSchemasHtml = headMeta.schemas
      .map(
        (schema) =>
          `    <script type="application/ld+json" data-route-seo="true">${JSON.stringify(
            schema
          )}</script>`
      )
      .join("\n");

    if (routeSchemasHtml) {
      html = html.replace("</head>", `${routeSchemasHtml}\n  </head>`);
    }

    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    const outPath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.replace(/^\//, ""), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf-8");
    console.log(`Prerendered: ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
