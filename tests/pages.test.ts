import { existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { CLIENTS } from "../src/data/clients";
import { SERVICES } from "../src/data/services";
import { whatsappUrl } from "../src/data/site";
import { dist } from "./helpers";

/** Deshace los escapes HTML más comunes para comparar texto y atributos. */
const unescape = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"');

function htmlFiles(dir = "dist"): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : [],
  );
}

describe("páginas", () => {
  it.each(["servicios", "nosotros", "clientes", "contacto"])("existe /%s/", (p) => {
    expect(existsSync(`dist/${p}/index.html`)).toBe(true);
  });

  it.each(SERVICES.map((s) => [s.slug, s] as const))("servicio %s: h1 y WhatsApp con su nombre", (slug, s) => {
    const html = unescape(dist(`servicios/${slug}/index.html`));
    const name = s.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    expect(html).toMatch(new RegExp(String.raw`<h1[^>]*>\s*${name}\s*</h1>`));
    expect(html).toContain(`href="${whatsappUrl(s.name)}"`);
  });

  it("clientes lista todas las empresas", () => {
    const html = unescape(dist("clientes/index.html"));
    for (const c of CLIENTS) expect(html, c).toContain(c);
  });

  it("404 en español con salida a WhatsApp", () => {
    const html = dist("404.html");
    expect(html).toContain('lang="es"');
    expect(html).toContain("wa.me/573162488507");
  });

  it("contacto no tiene formulario de texto", () => {
    expect(dist("contacto/index.html")).not.toContain("<textarea");
  });

  describe("en todos los HTML", () => {
    dist("index.html");
    const files = htmlFiles();

    it.each(files)("%s: sin erratas ni palabras pegadas al número", (f) => {
      const html = unescape(dist(relative("dist", f)));
      const text = html.replace(/<[^>]+>/g, " ");
      expect(text).not.toMatch(/OSHAS|Emergías|Mision\b|Vision\b/);
      // Las etiquetas de bloque separan; las inline no: así detecta "al</span>316…"
      // sin confundirlo con "<h2>WhatsApp</h2><p>316…".
      const joined = html
        .replace(/<\/?(?:p|div|h[1-6]|li|ul|ol|section|header|footer|nav|main|article|aside|br|summary|details)\b[^>]*>/g, " ")
        .replace(/<[^>]+>/g, "");
      expect(joined).not.toMatch(/[A-Za-zÁ-ú]316 ?248/);
    });

    it.each(files)("%s: toda imagen tiene alt", (f) => {
      const html = dist(relative("dist", f));
      for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
        expect(img).toMatch(/\balt="[^"]+"/);
      }
    });
  });
});
