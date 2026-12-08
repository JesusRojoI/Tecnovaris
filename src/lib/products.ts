export type Localized = { es: string; en: string };

export interface Product {
  id: number;
  slug: string;
  tier: Localized;
  title: Localized;
  description: Localized;
  result: Localized;
  deliverables: { es: string[]; en: string[] };
  price: number;
  image: string;
}

export const CUSTOM_PRODUCT_ID = 50;
export const MAX_CUSTOM_AMOUNT = 9999999.99;

/** El monto a medida es el subtotal: > 1.00, máximo 9,999,999.99 y 2 decimales. */
export function isValidCustomAmount(value: number): boolean {
  return (
    Number.isFinite(value) &&
    value > 1 &&
    value <= MAX_CUSTOM_AMOUNT &&
    Math.abs(value * 100 - Math.round(value * 100)) < 1e-6
  );
}

/**
 * Los títulos de los servicios se conservan tal cual; las descripciones,
 * resultados y entregables están parafraseados con un nivel medio.
 */
export const products: Product[] = [
  {
    id: 11,
    slug: "microactivacion-de-respuesta-instantanea",
    tier: { es: "01 · Esencial", en: "01 · Essential" },
    title: {
      es: "Microactivación de Respuesta Instantánea",
      en: "Instant Response Micro-Activation",
    },
    description: {
      es: "Tu negocio puede contestar lo más habitual al instante con reglas simples, sin depender de que una persona esté pendiente.",
      en: "A few simple rules are enough to answer the questions you get most often, the moment they arrive — no staff member has to be on hand.",
    },
    result: {
      es: "La empresa atiende al instante las preguntas frecuentes sin depender de que alguien responda.",
      en: "Your company answers recurring questions right away, with no one needed to reply.",
    },
    deliverables: {
      es: [
        "Configuramos respuestas automáticas (hasta 10 mensajes base)",
        "Reglas de activación mediante palabras clave",
        "Texto de respuestas optimizado",
        "Entregamos un archivo de configuración listo para usar en WhatsApp o redes sociales",
      ],
      en: [
        "Auto-reply configuration (up to 10 base messages)",
        "Activation rules driven by keywords",
        "Optimized response copy",
        "A configuration file ready to plug into WhatsApp or social networks",
      ],
    },
    price: 500,
    image: "/cover-01.jpg",
  },
  {
    id: 50,
    slug: "mr-personalizado",
    tier: { es: "02 · Operativo", en: "02 · Operational" },
    title: { es: "Personalizado", en: "Custom" },
    description: { es: "", en: "" },
    result: { es: "", en: "" },
    deliverables: { es: [], en: [] },
    price: 0,
    image: "/cover-11.jpg",
  },
  {
    id: 12,
    slug: "ordenamiento-autonomo-de-solicitudes-entrantes",
    tier: { es: "03 · Programado", en: "03 · Scheduled" },
    title: {
      es: "Ordenamiento Autónomo de Solicitudes Entrantes",
      en: "Autonomous Inbound Request Sorting",
    },
    description: {
      es: "En lugar de revisar una bandeja desordenada, tu equipo ve las solicitudes ya agrupadas según su tipo.",
      en: "Instead of digging through a messy inbox, your team sees requests already grouped by what they are about.",
    },
    result: {
      es: "Los mensajes llegan agrupados por categoría en lugar de forma desordenada.",
      en: "Messages arrive grouped by category instead of in a random order.",
    },
    deliverables: {
      es: [
        "Diseño del flujo que clasifica los mensajes",
        "Categorías a tu medida (por ejemplo: ventas, soporte, urgente)",
        "Lógica de priorización",
        "Documento con la estructura del sistema",
      ],
      en: [
        "A flow that classifies incoming messages",
        "Tailored categories (e.g. sales, support, urgent)",
        "Prioritization logic",
        "A document describing the system structure",
      ],
    },
    price: 1150,
    image: "/cover-02.jpg",
  },
  {
    id: 13,
    slug: "arquitectura-de-mensajeria-programada",
    tier: { es: "04 · Captación", en: "04 · Lead capture" },
    title: {
      es: "Arquitectura de Mensajería Programada",
      en: "Scheduled Messaging Architecture",
    },
    description: {
      es: "Define qué se comunica en cada fase de la venta y deja que los envíos ocurran en el momento oportuno.",
      en: "Decide what gets communicated at each stage of a sale and let the messages go out at the right time.",
    },
    result: {
      es: "Los clientes reciben seguimiento automático sin que tu equipo lo haga a mano.",
      en: "Customers get follow-ups without your team doing them by hand.",
    },
    deliverables: {
      es: [
        "Secuencia de mensajes automáticos (hasta 5 etapas)",
        "Flujo de seguimiento de clientes",
        "Plantillas de comunicación listas para usar",
        "Mapa del recorrido que sigue el cliente",
      ],
      en: [
        "Sequence of automated messages (up to 5 stages)",
        "A follow-up flow for customers",
        "Communication templates you can use right away",
        "A map of the customer journey",
      ],
    },
    price: 2400,
    image: "/cover-03.jpg",
  },
  {
    id: 14,
    slug: "motor-de-captura-y-filtrado-de-oportunidades",
    tier: { es: "05 · Recordatorios", en: "05 · Reminders" },
    title: {
      es: "Motor de Captura y Filtrado de Oportunidades",
      en: "Lead Capture & Filtering Engine",
    },
    description: {
      es: "De todos los contactos que entran, solo pasan los que de verdad podrían comprar; el resto queda fuera del camino del equipo comercial.",
      en: "Of all the contacts that come in, only those likely to buy are passed along; the rest never reach your sales team.",
    },
    result: {
      es: "Únicamente los contactos con posibilidades de negocio llegan al equipo comercial.",
      en: "Only leads with real business potential reach your sales team.",
    },
    deliverables: {
      es: [
        "Formulario inteligente para captar contactos",
        "Mecanismo que clasifica los leads",
        "Filtro que evalúa la calidad de los prospectos",
        "Base de datos organizada de contactos",
      ],
      en: [
        "An intelligent lead capture form",
        "A system that scores leads",
        "A filter that checks prospect quality",
        "An organized contact database",
      ],
    },
    price: 4900,
    image: "/cover-04.jpg",
  },
  {
    id: 15,
    slug: "sistema-de-recordatorios-operativos-inteligentes",
    tier: { es: "06 · Integración", en: "06 · Integration" },
    title: {
      es: "Sistema de Recordatorios Operativos Inteligentes",
      en: "Smart Operational Reminder System",
    },
    description: {
      es: "Las tareas pendientes avisan por sí solas cuando se acerca su fecha, para que nada se pase por alto en la rutina del equipo.",
      en: "Pending tasks signal their own deadlines, so nothing slips through the cracks during the team's busy days.",
    },
    result: {
      es: "Las tareas se ejecutan en su plazo sin seguimiento manual.",
      en: "Tasks are completed on schedule with no manual chasing.",
    },
    deliverables: {
      es: [
        "Recordatorios automáticos configurados",
        "Configuración de tareas que se repiten",
        "Alertas por correo electrónico o notificación",
        "Calendario operativo organizado",
      ],
      en: [
        "A system of automatic reminders",
        "Setup for tasks that repeat",
        "Alerts via email or notifications",
        "An organized operations calendar",
      ],
    },
    price: 8750,
    image: "/cover-05.jpg",
  },
  {
    id: 16,
    slug: "sincronizacion-total-entre-herramientas-digitales",
    tier: { es: "07 · Conductual", en: "07 · Behavioral" },
    title: {
      es: "Sincronización Total entre Herramientas Digitales",
      en: "Total Sync Across Digital Tools",
    },
    description: {
      es: "Cuando algo cambia en una herramienta, las demás lo reflejan solas: se acabó cargar el mismo dato en varios lugares.",
      en: "When something changes in one tool, the others reflect it automatically — no more entering the same data in several places.",
    },
    result: {
      es: "Los datos quedan al día en cada sistema y no se repiten.",
      en: "Data stays current in all systems and isn't repeated.",
    },
    deliverables: {
      es: [
        "Conexión entre 2 y 4 plataformas (CRM, correo, formularios, etc.)",
        "Flujo de datos automatizado",
        "Mapeo de los campos de información",
        "Documento con la arquitectura de la integración",
      ],
      en: [
        "Connection of 2 to 4 platforms (CRM, email, forms, etc.)",
        "Automated data flow",
        "Mapping of information fields",
        "A document detailing the integration architecture",
      ],
    },
    price: 14300,
    image: "/cover-06.jpg",
  },
  {
    id: 17,
    slug: "sistema-de-seguimiento-conductual-de-clientes",
    tier: { es: "08 · Multicanal", en: "08 · Multichannel" },
    title: {
      es: "Sistema de Seguimiento Conductual de Clientes",
      en: "Customer Behavior Tracking System",
    },
    description: {
      es: "El sistema observa lo que hace cada visitante mientras decide y ajusta su respuesta a esa conducta, sin esperar instrucciones.",
      en: "The system watches how each visitor behaves while deciding and adapts its reply to those actions on its own.",
    },
    result: {
      es: "El sistema reacciona solo a las acciones del cliente.",
      en: "The system responds on its own to customer actions.",
    },
    deliverables: {
      es: [
        "Reglas basadas en el comportamiento del usuario",
        "Flujos de respuesta automática según la acción",
        "Segmentación dinámica de los clientes",
        "Registro de seguimiento de las interacciones",
      ],
      en: [
        "Rules based on user behavior",
        "Automated reply flows triggered by each action",
        "Dynamic grouping of customers",
        "A system that tracks interactions",
      ],
    },
    price: 21900,
    image: "/cover-07.jpg",
  },
  {
    id: 18,
    slug: "infraestructura-de-automatizacion-multicanal",
    tier: { es: "09 · Orquestación", en: "09 · Orchestration" },
    title: {
      es: "Infraestructura de Automatización Multicanal",
      en: "Multichannel Automation Infrastructure",
    },
    description: {
      es: "Correo, WhatsApp, formularios y otros canales dejan de trabajar por separado: todos alimentan el mismo flujo de trabajo.",
      en: "Email, WhatsApp, forms and other channels stop working in isolation: they all feed one shared workflow.",
    },
    result: {
      es: "Los canales operan de forma conjunta, como una sola unidad.",
      en: "Every channel operates as one coordinated unit.",
    },
    deliverables: {
      es: [
        "Conexión de canales (correo, WhatsApp, formularios, CRM)",
        "Flujo de comunicación centralizado",
        "Panel de control básico",
        "Documentación de uso",
      ],
      en: [
        "Connection of channels (email, WhatsApp, forms, CRM)",
        "A centralized flow for communication",
        "Basic control panel",
        "Usage documentation",
      ],
    },
    price: 33750,
    image: "/cover-08.jpg",
  },
  {
    id: 19,
    slug: "plataforma-de-orquestacion-de-procesos-internos",
    tier: { es: "10 · Núcleo", en: "10 · Core" },
    title: {
      es: "Plataforma de Orquestación de Procesos Internos",
      en: "Internal Process Orchestration Platform",
    },
    description: {
      es: "Las áreas de la empresa dejan de coordinarse a mano: la secuencia de tareas internas se encadena y avanza sola.",
      en: "Departments no longer coordinate by hand: internal steps are linked together and move forward on their own.",
    },
    result: {
      es: "Los procesos internos se ejecutan solos y en orden.",
      en: "Processes run on their own and follow a clear sequence.",
    },
    deliverables: {
      es: [
        "Diseño de los procesos internos en formato digital",
        "Automatización de los flujos operativos",
        "Panel para gestionar los procesos",
        "Manual de operación del sistema",
      ],
      en: [
        "Design of internal processes in digital form",
        "Automation of operational workflows",
        "A dashboard for managing processes",
        "An operations manual for the system",
      ],
    },
    price: 52600,
    image: "/cover-09.jpg",
  },
  {
    id: 20,
    slug: "nucleo-de-operacion-inteligente-empresarial",
    tier: { es: "11 · Empresarial", en: "11 · Enterprise" },
    title: {
      es: "Núcleo de Operación Inteligente Empresarial",
      en: "Enterprise Intelligent Operations Core",
    },
    description: {
      es: "Toda la operación de la empresa pasa a un único centro de mando que decide y ejecuta las acciones con lógica propia.",
      en: "The whole operation runs from one command hub that makes and carries out decisions using automated logic.",
    },
    result: {
      es: "Tu empresa funciona con un sistema central que ejecuta y coordina las decisiones.",
      en: "Your company operates from a central hub that carries out and coordinates decisions.",
    },
    deliverables: {
      es: [
        "Arquitectura completa del sistema para empresas",
        "Automatización de los procesos críticos",
        "Integración de los datos operativos",
        "Panel de control para la dirección",
        "Documentación técnica completa",
      ],
      en: [
        "Full architecture for the enterprise system",
        "Automation of critical processes",
        "Integration of operational data",
        "A control dashboard for executives",
        "Full technical documentation",
      ],
    },
    price: 90000,
    image: "/cover-10.jpg",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(value: number, lang: "es" | "en" = "es", withCents = false): string {
  return new Intl.NumberFormat(lang === "es" ? "es-MX" : "en-US", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: withCents ? 2 : 0,
    maximumFractionDigits: withCents ? 2 : 0,
  }).format(value);
}
