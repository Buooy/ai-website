import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { site } from "../src/data/site.mjs";
import {
  render404Page,
  renderApproachPage,
  renderCapabilitiesPage,
  renderCompanyPage,
  renderContactPage,
  renderHomePage,
} from "../src/templates/pages.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");
const cssSource = path.join(rootDir, "src", "styles", "site.css");
const jsSource = path.join(rootDir, "src", "scripts", "site.js");

const pageDefinitions = [
  {
    route: "/",
    renderer: renderHomePage,
    includeInSitemap: true,
  },
  {
    route: "/capabilities/",
    renderer: renderCapabilitiesPage,
    includeInSitemap: true,
  },
  {
    route: "/approach/",
    renderer: renderApproachPage,
    includeInSitemap: true,
  },
  {
    route: "/company/",
    renderer: renderCompanyPage,
    includeInSitemap: true,
  },
  {
    route: "/contact/",
    renderer: renderContactPage,
    includeInSitemap: true,
  },
  {
    route: "/404.html",
    renderer: render404Page,
    includeInSitemap: false,
  },
];

function routeToOutputPath(route) {
  if (route === "/") {
    return path.join(distDir, "index.html");
  }

  if (route.endsWith(".html")) {
    return path.join(distDir, route.replace(/^\//, ""));
  }

  return path.join(distDir, route.replace(/^\//, ""), "index.html");
}

function renderSitemap(routes) {
  const urls = routes
    .filter((page) => page.includeInSitemap)
    .map((page) => {
      const url = new URL(page.route, site.domain).toString();
      return [
        "  <url>",
        `    <loc>${url}</loc>`,
        "    <changefreq>monthly</changefreq>",
        "    <priority>0.8</priority>",
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}

await rm(distDir, { recursive: true, force: true });
await mkdir(distDir, { recursive: true });
await cp(publicDir, distDir, { recursive: true });

await mkdir(path.join(distDir, "assets"), { recursive: true });
await cp(cssSource, path.join(distDir, "assets", "site.css"));
await cp(jsSource, path.join(distDir, "assets", "site.js"));

for (const page of pageDefinitions) {
  const outputPath = routeToOutputPath(page.route);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, page.renderer(), "utf8");
}

await writeFile(path.join(distDir, "sitemap.xml"), renderSitemap(pageDefinitions), "utf8");
