import { describe, expect, it } from "vitest";
import { dist } from "./helpers";

describe("página 404", () => {
  it("pide no ser indexada y no declara canonical", () => {
    const html = dist("404.html");
    expect(html).toContain('<meta name="robots" content="noindex">');
    expect(html).not.toContain('rel="canonical"');
  });

  it("las páginas normales sí son indexables", () => {
    for (const page of ["index.html", "servicios/index.html", "contacto/index.html"]) {
      const html = dist(page);
      expect(html, page).not.toContain("noindex");
      expect(html, page).toContain('rel="canonical"');
    }
  });
});
