import { describe, expect, it } from "vitest";
import { CLIENTS } from "../src/data/clients";
import { SERVICES } from "../src/data/services";
import { telUrl, whatsappUrl } from "../src/data/site";

describe("contacto", () => {
  it("whatsappUrl sin servicio usa el mensaje base codificado", () => {
    expect(whatsappUrl()).toBe(
      "https://wa.me/573162488507?text=Hola%2C%20vengo%20de%20la%20p%C3%A1gina%20web%20y%20quiero%20informaci%C3%B3n",
    );
  });

  it("whatsappUrl con servicio lo menciona y codifica las tildes", () => {
    expect(whatsappUrl("Formación y Capacitación")).toMatch(
      /sobre%20Formaci%C3%B3n%20y%20Capacitaci%C3%B3n$/,
    );
  });

  it("telUrl usa el número internacional", () => {
    expect(telUrl).toBe("tel:+573162488507");
  });
});

describe("datos", () => {
  it("hay 6 servicios con los slugs del diseño, en orden", () => {
    expect(SERVICES.map((s) => s.slug)).toEqual([
      "formacion-y-capacitacion",
      "seguridad-industrial",
      "higiene-industrial",
      "medicina-preventiva-y-del-trabajo",
      "prestacion-de-servicios-asistenciales",
      "medio-ambiente-y-auditorias",
    ]);
  });

  it("la lista de clientes está completa", () => {
    expect(CLIENTS.length).toBeGreaterThanOrEqual(40);
  });

  it("los textos no tienen las erratas conocidas", () => {
    const text = JSON.stringify([SERVICES, CLIENTS]);
    expect(text).not.toMatch(/OSHAS|Emergías/);
  });
});
