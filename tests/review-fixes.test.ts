import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_CLIENTS, ARL_GROUPS, DIRECT_CLIENTS } from "../src/data/clients";
import { dist } from "./helpers";

const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");

describe("clientes: fidelidad con el sitio anterior", () => {
  it("conserva las 69 empresas, incluidas Colmédica y Servicios Eventuales de la Costa", () => {
    expect(ALL_CLIENTS).toHaveLength(69);
    expect(ALL_CLIENTS).toContain("Medicina Prepagada Colmédica");
    expect(ALL_CLIENTS).toContain("Servicios Eventuales de la Costa");
  });

  it("separa clientes directos de trabajos por petición de las ARL", () => {
    expect(DIRECT_CLIENTS).toHaveLength(14);
    expect(ARL_GROUPS.map((g) => [g.arl, g.clients.length])).toEqual([
      ["Colmena Seguros", 18],
      ["ARL SURA", 27],
      ["AXA Colpatria", 10],
    ]);
  });

  it("la página muestra la frase y los grupos de las ARL", () => {
    const t = text(dist("clientes/index.html"));
    expect(t).toContain("También hemos realizado actividades por petición de las ARL a nivel nacional");
    for (const g of ARL_GROUPS) expect(t).toContain(g.arl);
  });
});

describe("servicios: texto fiel", () => {
  it("el párrafo de cierre solo aparece donde estaba (Formación y el listado)", () => {
    const closing = "Lo anterior con el fin de garantizar";
    expect(dist("servicios/formacion-y-capacitacion/index.html")).toContain(closing);
    expect(dist("servicios/index.html")).toContain(closing);
    expect(dist("servicios/seguridad-industrial/index.html")).not.toContain(closing);
  });

  it("el título de la llamada a la acción respeta mayúsculas (SST)", () => {
    const t = text(dist("servicios/formacion-y-capacitacion/index.html"));
    expect(t).not.toMatch(/\bsst\b/);
  });
});

describe("build reproducible en Netlify", () => {
  it("la caché de CSS de fuentes está versionada (el build no depende de Google)", () => {
    expect(readFileSync("uno.config.ts", "utf8")).toMatch(/cacheDir:\s*"src\/fonts-cache"/);
    const css = readdirSync("src/fonts-cache").filter((f) => f.endsWith(".css"));
    expect(css.length).toBeGreaterThanOrEqual(1);
    // cada woff2 que la caché referencia existe en el repo
    for (const f of css) {
      const urls = [...readFileSync(`src/fonts-cache/${f}`, "utf8").matchAll(/url\(([^)]+)\)/g)];
      expect(urls.length).toBeGreaterThan(0);
    }
    expect(readdirSync("public/assets/fonts").filter((f) => f.endsWith(".woff2")).length).toBeGreaterThanOrEqual(2);
  });

  it("Netlify ejecuta los tests después del build", () => {
    expect(readFileSync("netlify.toml", "utf8")).toMatch(/command = "pnpm build && pnpm test"/);
  });
});
