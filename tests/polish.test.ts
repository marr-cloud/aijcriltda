import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import unoConfig from "../uno.config";
import { dist } from "./helpers";

function htmlFiles(dir = "dist"): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith(".html") ? [join(dir, e.name)] : [],
  );
}

/** Contraste WCAG entre dos colores hex. */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const toml = readFileSync("netlify.toml", "utf8");

describe("contenido", () => {
  it("la visión no tiene un año que caduque", () => {
    const html = dist("nosotros/index.html");
    expect(html).not.toMatch(/Para 20\d\d/);
    expect(html).toContain("Ser reconocida en la costa Caribe");
  });
});

describe("accesibilidad", () => {
  it("el botón de WhatsApp (icono blanco) tiene contraste ≥ 3:1 (WCAG 1.4.11)", () => {
    const colors = (unoConfig.theme as { colors: { whatsapp: { button: string } } }).colors;
    expect(contrast("#ffffff", colors.whatsapp.button)).toBeGreaterThanOrEqual(3);
    expect(dist("index.html")).toMatch(/aria-label="Escribir por WhatsApp"[^>]*class="[^"]*bg-whatsapp-button/);
  });

  it.each(htmlFiles())("%s: los títulos no saltan niveles", (f) => {
    const levels = [...dist(relative("dist", f)).matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i] - levels[i - 1], `h${levels[i - 1]} → h${levels[i]}`).toBeLessThanOrEqual(1);
    }
  });

  it("el menú móvil se cierra con Escape y al tocar fuera (script externo)", () => {
    const js = readdirSync("dist/_astro")
      .filter((f) => f.endsWith(".js"))
      .map((f) => readFileSync(`dist/_astro/${f}`, "utf8"))
      .join("\n");
    expect(js).toContain("Escape");
    expect(dist("index.html")).toMatch(/<script type="module" src="\/_astro\/[^"]+\.js"/);
  });
});

describe("seguridad y rendimiento (netlify.toml)", () => {
  it("no hay scripts inline ejecutables (compatibles con la CSP)", () => {
    for (const f of htmlFiles()) {
      for (const tag of dist(relative("dist", f)).match(/<script\b[^>]*>/g) ?? []) {
        expect(tag, f).toMatch(/type="application\/ld\+json"|\bsrc="/);
      }
    }
  });

  it("envía cabeceras de seguridad con una CSP estricta", () => {
    for (const h of [
      'X-Content-Type-Options = "nosniff"',
      'X-Frame-Options = "DENY"',
      'Referrer-Policy = "strict-origin-when-cross-origin"',
      "Permissions-Policy",
      'Cross-Origin-Opener-Policy = "same-origin"',
    ]) {
      expect(toml).toContain(h);
    }
    const csp = toml.match(/Content-Security-Policy = "([^"]+)"/)?.[1] ?? "";
    for (const d of [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self'",
      "img-src 'self' data:",
      "font-src 'self'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ]) {
      expect(csp).toContain(d);
    }
    expect(csp).not.toContain("unsafe-inline");
  });

  it("cachea por un año los archivos con hash (/_astro y fuentes)", () => {
    for (const path of ["/_astro/*", "/assets/fonts/*"]) {
      expect(toml).toMatch(
        new RegExp(String.raw`for = "${path.replace(/[*/]/g, "\\$&")}"\s+\[headers\.values\]\s+Cache-Control = "public, max-age=31536000, immutable"`),
      );
    }
  });
});

describe("configuración", () => {
  it("pnpm-workspace.yaml no lista paquetes que ya no existen", () => {
    expect(readFileSync("pnpm-workspace.yaml", "utf8")).not.toContain("@parcel/watcher");
  });
});
