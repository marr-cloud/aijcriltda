export interface Service {
  slug: string;
  name: string;
  /** Resumen corto para tarjetas y meta description. */
  summary: string;
  /** Párrafo introductorio (texto del sitio anterior, corregido). */
  intro: string;
  /** Principales servicios. */
  items: string[];
  /** Párrafo final, solo donde el sitio anterior lo tenía. */
  closing?: string;
}

/** Párrafo de cierre común a varios servicios en el sitio anterior. */
export const SERVICES_CLOSING =
  "Lo anterior con el fin de garantizar en sus empresas niveles altos de productividad, desarrollo seguro en sus procesos, disminución del ausentismo laboral, mejoramiento en la calidad de vida de sus trabajadores y aplicación de sistemas de control en el medio, en la fuente y en el trabajador.";

export const SERVICES: Service[] = [
  {
    slug: "formacion-y-capacitacion",
    name: "Formación y Capacitación en SST",
    summary:
      "Capacitación teórico-práctica en tareas críticas de alto riesgo: alturas, espacios confinados, trabajo en caliente, energías peligrosas, montacargas y puente grúa.",
    intro:
      "Brindamos un servicio integral de capacitaciones dirigido al personal de la organización, con el fin de cultivar y fortalecer los conocimientos necesarios para desarrollar actividades de manera eficaz, a través de conferencias, talleres teórico-prácticos y grupos de trabajo interdisciplinarios, con apoyo de materiales didácticos suministrados a los participantes, en las siguientes áreas:",
    items: [
      "Formación en tareas críticas de alto riesgo (alturas, espacios confinados, trabajo en caliente, energías peligrosas y trabajo en zanjas y excavaciones).",
      "Entrenamiento práctico de cada una de las tareas, en sus instalaciones o en un centro de entrenamiento certificado y autorizado por el SENA.",
      "Formación y entrenamiento en operación de montacargas.",
      "Formación y entrenamiento en operación de puente grúa.",
      "Mejoramiento de procesos.",
      "Seguridad e higiene industrial.",
      "Salud ocupacional.",
      "Prevención de riesgos.",
      "Programas de inducción, entrenamiento al cargo y reentrenamiento.",
    ],
    closing: SERVICES_CLOSING,
  },
  {
    slug: "seguridad-industrial",
    name: "Seguridad Industrial",
    summary:
      "Normas, procedimientos y manuales a la medida de su organización para que todas las operaciones se realicen de forma segura.",
    intro:
      "Un eficiente desempeño empresarial debe estar enlazado con un ambiente laboral ampliamente seguro; para ello se hace necesaria la creación de normas, procedimientos y manuales que contemplen parámetros diseñados de acuerdo con las necesidades específicas de la organización, de manera que todas las operaciones se realicen en forma segura, minimizando las pérdidas que puedan generar. Dentro de los principales servicios se encuentran:",
    items: [
      "Diagnóstico de las condiciones de trabajo.",
      "Diseño e implementación del SG-SST.",
      "Elaboración del panorama de riesgos ocupacionales.",
      "Diseño e implementación de normas de seguridad.",
      "Estudio de señalización y demarcación de áreas.",
      "Diseño e implementación de procedimientos de trabajo seguro.",
      "Programa de liderazgo en el control integral de pérdidas.",
      "Programa integral de mejoramiento y aseguramiento de condiciones y operaciones.",
      "Diseño e implementación de programas de atención a emergencias.",
      "Planes de emergencia, evacuación y contra incendio.",
      "Diseño y ejecución de programas de inspecciones planeadas.",
      "Diseño e implementación de programas de mantenimiento preventivo y predictivo de maquinaria, herramientas y equipos.",
      "Estudio técnico sobre dotación de elementos de protección personal.",
      "Diseño e implementación de listas de chequeo para dotación y uso de elementos de protección personal, y uso de maquinaria, herramientas y equipos en inspecciones planeadas.",
    ],
  },
  {
    slug: "higiene-industrial",
    name: "Higiene Industrial",
    summary:
      "Estudios ambientales de riesgos físicos, químicos, biológicos y por carga física para identificarlos, valorarlos y controlarlos.",
    intro:
      "Los riesgos son el producto de la combinación de una probabilidad con una consecuencia de que un evento no deseado ocurra. Este servicio ofrece una serie de programas encaminados a determinar cuáles son los riesgos con los que a diario laboramos y que generan a corto, mediano o largo plazo una enfermedad profesional, valorarlos en términos cuantitativos y priorizarlos, para tomar medidas pertinentes sobre cada uno de ellos con el fin de eliminarlos o minimizarlos al punto de que no sean generadores de pérdidas para la organización. Dentro de los principales servicios se encuentran:",
    items: [
      "Elaboración de estudios ambientales para riesgos físicos, químicos, biológicos y por carga física presentes en las diferentes áreas de la empresa.",
    ],
  },
  {
    slug: "medicina-preventiva-y-del-trabajo",
    name: "Medicina Preventiva y del Trabajo",
    summary:
      "Exámenes médicos ocupacionales, historia clínica ocupacional y programas de vigilancia epidemiológica y rehabilitación integral.",
    intro:
      "Mediante estos programas brindamos apoyo a las empresas con el fin de disminuir las pérdidas por incapacidades prolongadas no pertinentes; en ellos se consideran las tres esferas del ser: funcional, social y laboral. Dentro de los principales servicios se encuentran:",
    items: [
      "Elaboración de la historia clínica ocupacional.",
      "Realización de exámenes médicos ocupacionales de ingreso, periódicos y de retiro.",
      "Realización de exámenes paraclínicos de ingreso, periódicos y de retiro según los riesgos propios de cada cargo.",
      "Realización de exámenes clínicos y paraclínicos de apoyo a los programas de vigilancia epidemiológica (audiometría clínica y tamiz, visiometría, optometría, espirometría, KOH, frotis y cultivo faríngeo, entre otros).",
      "Programa de rehabilitación integral.",
    ],
  },
  {
    slug: "prestacion-de-servicios-asistenciales",
    name: "Prestación de Servicios Asistenciales",
    summary:
      "Programas de vigilancia epidemiológica, prevención de riesgos psicosociales y ergonómicos, y reducción del ausentismo laboral.",
    intro:
      "Le ofrecemos un servicio integral de programas dirigidos a la mitigación o minimización de los riesgos prioritarios a los que pueden estar expuestos los trabajadores; la implementación de programas acordes con las necesidades de la organización garantiza un mejoramiento continuo de las condiciones básicas de trabajo. Los principales servicios son:",
    items: [
      "Diseño e implementación de programas de vigilancia epidemiológica para riesgos prioritarios.",
      "Diseño de programas de prevención de riesgos.",
      "Diseño e implementación de programas para la disminución del ausentismo laboral.",
      "Diseño e implementación de programas para riesgos psicosociales.",
      "Diseño e implementación de programas para riesgos ergonómicos.",
      "Diseño de perfiles de cargos.",
      "Elaboración del diagnóstico de condiciones de salud.",
      "Definición de exámenes clínicos y paraclínicos de ingreso, periódicos y de retiro según los riesgos de cada cargo.",
    ],
  },
  {
    slug: "medio-ambiente-y-auditorias",
    name: "Medio Ambiente y Auditorías",
    summary:
      "Estudios de impacto social y ambiental, saneamiento, interventorías, auditorías y capacitación ambiental.",
    intro:
      "El ser humano, durante su proceso de desarrollo, ha transgredido la capacidad tolerable de oferta de su medio ambiente: los avances tecnológicos, la industrialización, el crecimiento poblacional desmedido y la falta de planeación han vulnerado los sistemas ecológicos, convirtiéndose en una amenaza para su sostenimiento. La experiencia señala que el medio más eficiente para reducir la generación de impactos es la creación de actividades de promoción de la salud y prevención de enfermedades. Conscientes de esta necesidad, en Asesorías Integrales adquirimos este compromiso ofreciendo, con el mayor rigor ético, los siguientes servicios:",
    items: [
      "Estudios de impacto social y ambiental.",
      "Asesorías técnicas en impacto y saneamiento ambiental.",
      "Interventorías y auditorías.",
      "Gerencia de proyectos.",
      "Capacitación ambiental.",
      "Evaluación integral.",
    ],
  },
];

export const serviceUrl = (s: Service) => `/servicios/${s.slug}/`;
