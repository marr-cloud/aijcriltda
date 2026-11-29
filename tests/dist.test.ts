import { describe, expect, it } from "vitest";
import { whatsappUrl } from "../src/data/site";
import { dist } from "./helpers";

describe("dist/index.html", () => {
  const html = () => dist("index.html");

  it("está en español", () => {
    expect(html()).toContain('<html lang="es"');
  });

  it("enlaza a WhatsApp y al teléfono", () => {
    expect(html()).toContain(`href="${whatsappUrl()}"`);
    expect(html()).toContain('href="tel:+573162488507"');
  });

  it("declara la URL canónica", () => {
    expect(html()).toMatch(/rel="canonical" href="https:\/\/aijcriltda\.netlify\.app\/"/);
  });

  it("no arrastra restos de la plantilla vieja", () => {
    expect(html()).not.toMatch(/github\.com|FOLLOW US/);
  });
});
