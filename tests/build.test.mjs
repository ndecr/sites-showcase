import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = new URL("../dist/", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const base = process.env.DEPLOY_TARGET === "github-pages" ? "/sites-showcase/" : "/";

test("production HTML exposes the complete catalogue before JavaScript runs", () => {
  assert.equal((html.match(/<h1>/g) ?? []).length, 1);
  for (const name of ["Horizon", "Mouvement Studio", "Véloce", "Garage Élan", "Maison Levain", "Studio Parallèle", "Les Échappées", "Atelier Solide"]) assert.ok(html.includes(name));
  assert.equal((html.match(/class="template-card"/g) ?? []).length, 8);
  assert.ok(!html.includes("<!--app-html-->"));
});

test("SEO identifies the production domain, service and eight demo pages", () => {
  assert.ok(html.includes('<link rel="canonical" href="https://ndecr.github.io/sites-showcase/"'));
  assert.ok(html.includes('property="og:url" content="https://ndecr.github.io/sites-showcase/"'));
  const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(match);
  const graph = JSON.parse(match[1])["@graph"];
  assert.equal(graph.find(item => item["@type"] === "ItemList").itemListElement.length, 8);
  assert.equal(graph.find(item => item["@type"] === "Service").provider["@id"], "https://ndecressac.fr/#organization");
  assert.ok(readFileSync(new URL("robots.txt", root), "utf8").includes("Sitemap: https://ndecr.github.io/sites-showcase/sitemap.xml"));
  assert.ok(readFileSync(new URL("sitemap.xml", root), "utf8").includes("<loc>https://ndecr.github.io/sites-showcase/</loc>"));
});

test("all built local assets resolve under the selected deployment base", () => {
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const path = match[1];
    if (!path.startsWith("/") || path.startsWith("//")) continue;
    assert.ok(path.startsWith(base), path);
    assert.ok(existsSync(new URL(path.slice(base.length).split("?")[0], root)), path);
  }
  const notFound = readFileSync(new URL("404.html", root), "utf8");
  assert.ok(notFound.includes(`href="${base}"`));
  assert.ok(notFound.includes(`src="${base}brand/nd.svg"`));
  assert.ok(notFound.includes('name="robots" content="noindex"'));
  assert.ok(!notFound.includes("%BASE_URL%"));
});
