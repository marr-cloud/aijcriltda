import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SERVICES } from "../src/data/services";
import { dist } from "./helpers";

const SITE = "https://aijcriltda.netlify.app";

describe("SEO", () => {
  const sitemaps = () =>
    readdirSync("dist")
      .filter((f) => /^sitemap-\d+\.xml$/.test(f))
      .map((f) => dist(f))
      .join("\n");

  it("el sitemap incluye contacto y los 6 servicios, y no la 404", () => {
    expect(dist("sitemap-index.xml")).toContain(`${SITE}/sitemap-0.xml`);
    const xml = sitemaps();
    expect(xml).toContain(`<loc>${SITE}/contacto/</loc>`);
    for (const s of SERVICES) expect(xml).toContain(`<loc>${SITE}/servicios/${s.slug}/</loc>`);
    expect(xml).not.toContain("404");
  });

  it("robots.txt no bloquea contacto y apunta al sitemap", () => {
    const robots = dist("robots.txt");
    expect(robots).not.toMatch(/Disallow:\s*\/contact/);
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  });

  it("la portada declara datos estructurados de la empresa", () => {
    const html = dist("index.html");
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
    expect(json).toBeDefined();
    const data = JSON.parse(json!);
    expect(data["@type"]).toBe("ProfessionalService");
    expect(data.telephone).toBe("+573162488507");
    expect(data.url).toBe(`${SITE}/`);
  });
});

describe("redirecciones (netlify.toml)", () => {
  const toml = readFileSync("netlify.toml", "utf8");
  const redirects = [...toml.matchAll(/\[\[redirects\]\]\s+from = "([^"]+)"\s+to = "([^"]+)"\s+status = (\d+)/g)].map(
    ([, from, to, status]) => ({ from, to, status: Number(status) }),
  );

  it.each([
    ["/about", "/nosotros/"],
    ["/about/", "/nosotros/"],
    ["/services", "/servicios/"],
    ["/services/", "/servicios/"],
    ["/ourExperience", "/clientes/"],
    ["/ourExperience/", "/clientes/"],
    ["/ourexperience", "/clientes/"],
    ["/ourexperience/", "/clientes/"],
    ["/contact", "/contacto/"],
    ["/contact/", "/contacto/"],
  ])("%s → %s (301)", (from, to) => {
    expect(redirects).toContainEqual({ from, to, status: 301 });
  });
});
