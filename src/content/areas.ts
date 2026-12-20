import type { AreaIconName } from "@/components/brand/area-icons";
import type { WhatsAppContext } from "@/config/whatsapp";
import type { ContactArea } from "@/lib/contact-schema";

/**
 * ÁREAS DE PRÁCTICA
 * ------------------------------------------------------------------
 * - Agregar, quitar o reordenar servicios: editar el array `services`.
 * - Ocultar un área completa (sitio, menú, sitemap): `published: false`.
 * Las áreas deben ser validadas por el estudio antes de publicar.
 */
export type Area = {
  slug: WhatsAppContext;
  name: string;
  icon: AreaIconName;
  published: boolean;
  /** Opción preseleccionada en el formulario de la página del área. */
  contactArea: ContactArea;
  summary: string;
  intro: string;
  services: { title: string; description: string }[];
  /** Qué conviene tener a mano para la primera consulta. */
  prepare: string[];
  seo: { title: string; description: string };
};

const allAreas: Area[] = [
  {
    slug: "derecho-penal",
    name: "Derecho penal",
    icon: "scales",
    published: true,
    contactArea: "penal",
    summary: "Asesoramiento y asistencia en investigaciones, denuncias y procesos penales.",
    intro:
      "Asesoramiento y asistencia jurídica en asuntos penales, con atención personalizada y análisis de las circunstancias particulares de cada caso.",
    services: [
      {
        title: "Defensa penal",
        description:
          "Asistencia a personas imputadas o investigadas, con estudio de la causa y de las garantías que rigen el proceso.",
      },
      {
        title: "Denuncias y procesos penales",
        description:
          "Orientación para formular una denuncia, intervenir en una causa en trámite o responder a una citación.",
      },
      {
        title: "Delitos contra la integridad sexual",
        description:
          "Intervención jurídica reservada y respetuosa en asuntos de especial sensibilidad para todas las personas involucradas.",
      },
      {
        title: "Asuntos vinculados a denuncias presuntamente falsas",
        description:
          "Análisis de la situación y de la prueba disponible. La veracidad de una denuncia solo puede determinarse judicialmente.",
      },
      {
        title: "Violencia de género y cuestiones penales relacionadas",
        description:
          "Asesoramiento sobre denuncias, medidas de protección y procesos vinculados, con un trato cuidadoso y neutral.",
      },
      {
        title: "Asistencia durante investigaciones y procesos judiciales",
        description:
          "Acompañamiento en declaraciones, audiencias y demás actos, según la etapa en que se encuentre la causa.",
      },
    ],
    prepare: [
      "Citaciones, notificaciones o cédulas recibidas, con sus fechas.",
      "Número de causa y dependencia donde tramita, si los conocés.",
      "Copia de la denuncia o de las actuaciones a las que tengas acceso.",
    ],
    seo: {
      title: "Abogados penalistas | Defensa penal",
      description:
        "Asesoramiento y defensa penal en denuncias, investigaciones y procesos judiciales. Atención personalizada y confidencial en Legal Libra.",
    },
  },
  {
    slug: "derecho-civil-y-comercial",
    name: "Derecho civil y comercial",
    icon: "contract",
    published: true,
    contactArea: "civil-comercial",
    summary: "Contratos, daños y conflictos patrimoniales entre particulares y empresas.",
    intro:
      "Asesoramiento para prevenir conflictos, formalizar acuerdos y reclamar o responder ante incumplimientos y daños.",
    services: [
      {
        title: "Contratos",
        description: "Redacción, revisión y negociación de contratos, y análisis ante su incumplimiento.",
      },
      {
        title: "Daños y perjuicios",
        description: "Evaluación del daño, de la prueba disponible y de las vías para reclamar su reparación.",
      },
      {
        title: "Responsabilidad civil",
        description: "Análisis de la responsabilidad de personas y empresas por hechos, actos u omisiones.",
      },
      {
        title: "Conflictos comerciales",
        description: "Intervención en diferencias entre socios, proveedores, clientes o empresas.",
      },
      {
        title: "Reclamos patrimoniales",
        description: "Gestión extrajudicial y judicial de deudas, créditos y otros derechos económicos.",
      },
    ],
    prepare: [
      "Contratos, presupuestos, facturas o comprobantes vinculados.",
      "Cartas documento, correos y mensajes intercambiados.",
      "Una cronología breve de los hechos.",
    ],
    seo: {
      title: "Abogados civiles y comerciales",
      description:
        "Contratos, daños y perjuicios, responsabilidad civil, conflictos comerciales y reclamos patrimoniales. Asesoramiento jurídico en Legal Libra.",
    },
  },
  {
    slug: "derecho-de-familia",
    name: "Derecho de familia",
    icon: "family",
    published: true,
    contactArea: "familia",
    summary: "Divorcios, alimentos y acuerdos familiares, tratados con cuidado y reserva.",
    intro:
      "Acompañamiento jurídico en momentos de cambio familiar, con atención a los acuerdos posibles y al interés de niños, niñas y adolescentes.",
    services: [
      {
        title: "Divorcios",
        description: "Presentación individual o conjunta y elaboración de la propuesta o convenio regulador.",
      },
      {
        title: "Cuota alimentaria",
        description: "Fijación, actualización, modificación y reclamo por incumplimiento.",
      },
      {
        title: "Régimen de comunicación",
        description: "Acuerdos y presentaciones para ordenar el contacto entre hijos, progenitores y familiares.",
      },
      {
        title: "Cuidado personal",
        description: "Asesoramiento sobre las modalidades de cuidado de los hijos y sus modificaciones.",
      },
      {
        title: "Compensación económica",
        description: "Análisis de su procedencia y de los plazos para solicitarla tras el divorcio o la convivencia.",
      },
      {
        title: "Conflictos familiares",
        description: "Orientación en otras situaciones familiares que requieran intervención jurídica.",
      },
    ],
    prepare: [
      "Partidas de matrimonio y nacimiento, si las tenés.",
      "Acuerdos previos o resoluciones judiciales existentes.",
      "Un detalle de gastos habituales, en consultas por alimentos.",
    ],
    seo: {
      title: "Abogados de familia | Divorcios y alimentos",
      description:
        "Divorcios, cuota alimentaria, régimen de comunicación, cuidado personal y compensación económica. Asesoramiento reservado en Legal Libra.",
    },
  },
  {
    slug: "derecho-administrativo-y-consumidor",
    name: "Derecho administrativo y defensa del consumidor",
    icon: "institution",
    published: true,
    contactArea: "administrativo",
    summary: "Reclamos frente al Estado, empresas y prestadores de servicios.",
    intro:
      "Asesoramiento y representación de personas y entidades frente a organismos públicos, proveedores y empresas de servicios.",
    services: [
      {
        title: "Reclamos ante organismos públicos",
        description: "Presentaciones, pedidos y seguimiento de expedientes ante la administración.",
      },
      {
        title: "Procedimientos administrativos",
        description: "Descargos, recursos e impugnación de decisiones, con atención a los plazos aplicables.",
      },
      {
        title: "Defensa del consumidor",
        description: "Reclamos por productos o servicios defectuosos, publicidad engañosa o trato indebido.",
      },
      {
        title: "Incumplimientos contractuales",
        description: "Intervención cuando un proveedor no respeta lo ofrecido o lo contratado.",
      },
      {
        title: "Reclamos de usuarios",
        description: "Problemas con servicios públicos, telefonía, entidades financieras y otros prestadores.",
      },
    ],
    prepare: [
      "Notificaciones, resoluciones o número de expediente.",
      "Facturas, contratos y comprobantes de pago.",
      "Números de reclamo y respuestas recibidas.",
    ],
    seo: {
      title: "Defensa del consumidor y derecho administrativo",
      description:
        "Reclamos ante organismos públicos, procedimientos administrativos y defensa del consumidor. Asesoramiento jurídico en Legal Libra.",
    },
  },
  {
    slug: "asesoramiento-institucional",
    name: "Asesoramiento institucional",
    icon: "association",
    published: true,
    contactArea: "institucional",
    summary: "Respaldo jurídico para asociaciones civiles y otras entidades.",
    intro:
      "Asesoramiento para crear, ordenar y acompañar la vida jurídica de asociaciones civiles e instituciones.",
    services: [
      {
        title: "Asociaciones civiles",
        description: "Orientación sobre estatutos, órganos de gobierno y obligaciones de la entidad.",
      },
      {
        title: "Asesoramiento jurídico institucional",
        description: "Consulta jurídica para comisiones directivas y responsables de instituciones.",
      },
      {
        title: "Constitución y funcionamiento de entidades",
        description: "Documentación, inscripción, asambleas y actos necesarios para su funcionamiento regular.",
      },
      {
        title: "Cuestiones administrativas y legales",
        description: "Presentaciones ante organismos de control, contratos y regularización de documentación.",
      },
    ],
    prepare: [
      "Estatuto y última acta de designación de autoridades.",
      "Constancias de inscripción ante el organismo de control.",
      "Para entidades nuevas, una idea de su objeto y de quiénes la integrarían.",
    ],
    seo: {
      title: "Asesoramiento jurídico para asociaciones civiles",
      description:
        "Constitución y funcionamiento de asociaciones civiles y otras entidades. Asesoramiento jurídico institucional en Legal Libra.",
    },
  },
];

export const areas = allAreas.filter((area) => area.published);
export const penalArea = areas.find((area) => area.slug === "derecho-penal");
export const getArea = (slug: string) => areas.find((area) => area.slug === slug);
export const areaHref = (area: Area) => `/areas-de-practica/${area.slug}`;
