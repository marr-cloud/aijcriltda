/** Empresas con las que ha trabajado Asesorías Integrales (lista del sitio anterior, normalizada). */
export const DIRECT_CLIENTS: string[] = [
  "Páramo Industria de Refrigeración S.A.",
  "Procesos Metálicos",
  "C.I. Green Line S.A.",
  "EG Construcciones",
  "Transportes Max Páez S.A.",
  "Aceros Cortados",
  "Transportes Quiroga",
  "Gecolsa S.A.",
  "ARL Protección Laboral Seguro Social de Cartagena",
  "Agrodelnorte S.A.S.",
  "MATTO de Transportadores S.A.S.",
  "IST Training",
  "Pimsa",
  "Colombina",
];

export interface ArlGroup {
  arl: string;
  clients: string[];
}

/** Actividades realizadas por petición de las ARL a nivel nacional, agrupadas por ARL. */
export const ARL_GROUPS: ArlGroup[] = [
  {
    arl: "Colmena Seguros",
    clients: [
      "Fundación Huellas con Futuro",
      "Defensoría del Pueblo",
      "Colarquin Proveemos Soluciones",
      "Óptica Green",
      "IPS Clínica La Merced",
      "Tebsa",
      "Colserautos",
      "UCPL",
      "Aplus Norcontrol",
      "SEW Eurodrive",
      "Genserpower",
      "Ingecost",
      "Carolina Corporación",
      "Medicina Prepagada Colmédica",
      "Nimocom Ltda.",
      "Interlink",
      "Fundación Carulla",
      "Inspectorate",
    ],
  },
  {
    arl: "ARL SURA",
    clients: [
      "Promigas S.A.",
      "Construcciones Mafyl S.A.",
      "Promitel S.A.",
      "Centragas Transmisión de Gas de la Región Central",
      "Gazel S.A.",
      "Manpower de Colombia Ltda.",
      "Cementos Argos (Planta Caribe, Puerto y Planta Apolo)",
      "Chaneme Comercial S.A.",
      "Termoflores S.A.",
      "Siemens S.A.",
      "Monómeros S.A.",
      "Saint-Gobain de Colombia S.A.",
      "Vigon Colombia",
      "Empaques Industriales Colombianos S.A.",
      "Universidad Autónoma del Caribe",
      "Lasa S.A.",
      "Rama Judicial — Contraloría",
      "Fresenius Medical Care Colombia S.A.",
      "Sodexho Colombia S.A.",
      "Universidad del Norte",
      "Pastas Comarrico S.A.",
      "Hoteles Decameron Colombia S.A.",
      "Asociación Colegio Cristiano J. Vender Murphy",
      "Departamento Técnico Administrativo del Medio Ambiente de Barranquilla",
      "Precooperativa de Trabajo Asociado Metalmec",
      "Compañía Nacional de Vigilancia y Seguridad Privada Delthac 1 Ltda.",
      "Aviatur S.A.",
    ],
  },
  {
    arl: "AXA Colpatria",
    clients: [
      "Ryfield",
      "Templado S.A.",
      "Ticom",
      "Grescaribe",
      "Castrotcherassi",
      "Construseñales",
      "Cannon S.A.",
      "Servicios Eventuales de la Costa",
      "Diseleccsa",
      "Curtiembres Búfalo",
    ],
  },
];

export const ALL_CLIENTS: string[] = [...DIRECT_CLIENTS, ...ARL_GROUPS.flatMap((g) => g.clients)];

/** Alias usado por la portada y los tests. */
export const CLIENTS = ALL_CLIENTS;
