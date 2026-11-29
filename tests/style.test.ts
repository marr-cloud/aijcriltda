import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { dist } from "./helpers";

function filesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? filesIn(join(dir, e.name)) : [join(dir, e.name)],
  );
}

describe("estilos (UnoCSS)", () => {
  dist("index.html");
  const files = filesIn("dist");
  const css = files.filter((f) => f.endsWith(".css")).map((f) => readFileSync(f, "utf8")).join("\n");

  it("las fuentes se sirven desde el propio sitio", () => {
    expect(files.filter((f) => f.endsWith(".woff2")).length).toBeGreaterThanOrEqual(2);
    expect(css).toMatch(/url\(["']?\/assets\/fonts\/[^)]+\.woff2/);
  });

  it("ningún archivo apunta a Google Fonts", () => {
    for (const f of files.filter((f) => /\.(html|css|js)$/.test(f))) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
    }
  });

  it("genera los iconos de Phosphor y el logo como icono", () => {
    expect(css).toContain(".i-ph-whatsapp-logo");
    expect(css).toContain(".i-brand-logo");
  });

  it("ya no depende de @unocss/reset", () => {
    expect(readFileSync("package.json", "utf8")).not.toContain("@unocss/reset");
  });
});
