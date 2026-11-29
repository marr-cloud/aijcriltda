export const SITE = {
  name: "Asesorías Integrales",
  legalName: "Asesorías Integrales Juan Carlos Rodríguez Iglesias Ltda.",
  url: "https://aijcriltda.netlify.app",
  description:
    "Asesoría en Seguridad y Salud en el Trabajo: implementación del SG-SST, seguridad e higiene industrial, capacitación, medicina preventiva y auditorías.",
  phoneE164: "+573162488507",
  phoneDisplay: "316 248 8507",
  email: "juancrodriguez6801@gmail.com",
  linkedin: "https://co.linkedin.com/in/juan-carlos-rodriguez-iglesias-1066931b4",
} as const;

const WHATSAPP_BASE = "Hola, vengo de la página web y quiero información";

/** Enlace a WhatsApp con mensaje precargado; si se indica, menciona el servicio. */
export function whatsappUrl(service?: string): string {
  const text = service ? `${WHATSAPP_BASE} sobre ${service}` : WHATSAPP_BASE;
  return `https://wa.me/${SITE.phoneE164.slice(1)}?text=${encodeURIComponent(text)}`;
}

export const telUrl = `tel:${SITE.phoneE164}`;
export const mailUrl = `mailto:${SITE.email}?subject=${encodeURIComponent("Contacto desde la página web")}`;
