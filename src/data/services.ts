export interface Service {
  slug: string;
  name: string;
  summary: string;
}

export const SERVICES: Service[] = [
  {
    slug: "formacion-y-capacitacion",
    name: "Formación y Capacitación en SST",
    summary:
      "Capacitación teórico-práctica en tareas críticas de alto riesgo: alturas, espacios confinados, trabajo en caliente, energías peligrosas, montacargas y puente grúa.",
  },
  {
    slug: "seguridad-industrial",
    name: "Seguridad Industrial",
    summary:
      "Normas, procedimientos y manuales a la medida de su organización para que todas las operaciones se realicen de forma segura.",
  },
  {
    slug: "higiene-industrial",
    name: "Higiene Industrial",
    summary:
      "Estudios ambientales de riesgos físicos, químicos, biológicos y por carga física para identificarlos, valorarlos y controlarlos.",
  },
  {
    slug: "medicina-preventiva-y-del-trabajo",
    name: "Medicina Preventiva y del Trabajo",
    summary:
      "Exámenes médicos ocupacionales, historia clínica ocupacional y programas de vigilancia epidemiológica y rehabilitación integral.",
  },
  {
    slug: "prestacion-de-servicios-asistenciales",
    name: "Prestación de Servicios Asistenciales",
    summary:
      "Programas de vigilancia epidemiológica, prevención de riesgos psicosociales y ergonómicos, y reducción del ausentismo laboral.",
  },
  {
    slug: "medio-ambiente-y-auditorias",
    name: "Medio Ambiente y Auditorías",
    summary:
      "Estudios de impacto social y ambiental, saneamiento, interventorías, auditorías y capacitación ambiental.",
  },
];
