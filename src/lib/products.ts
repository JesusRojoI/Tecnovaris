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
      es: "Tu negocio responde por sí solo las consultas que más se repiten, con respuestas previamente configuradas.",
      en: "Your business handles its most common questions on its own, using replies you set up in advance.",
    },
    result: {
      es: "Las consultas habituales se despachan al momento, aunque no haya nadie disponible para contestar.",
      en: "Routine questions get answered immediately even when nobody is available to type a reply.",
    },
    deliverables: {
      es: [
        "Respuestas automáticas configuradas (hasta 10 mensajes base)",
        "Reglas de activación basadas en palabras clave",
        "Redacción de las respuestas optimizada",
        "Archivo de configuración listo para integrar en WhatsApp o redes",
      ],
      en: [
        "Configured auto-replies (up to 10 base messages)",
        "Activation rules based on keywords",
        "Polished copy for the replies",
        "A configuration file ready to use in WhatsApp or social networks",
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
      es: "Tu bandeja deja de ser un caos: los mensajes se presentan ordenados por tipo antes de que tu equipo los abra.",
      en: "No more messy inboxes: messages are arranged by type before your team even opens them.",
    },
    result: {
      es: "Cada mensaje queda en su categoría, sin desorden ni mezcla de asuntos.",
      en: "Every message lands in its own category instead of piling up at random.",
    },
    deliverables: {
      es: [
        "Diseño del recorrido que separa los mensajes",
        "Categorías personalizadas (p. ej. ventas, soporte, urgente)",
        "Reglas para priorizar",
        "Documento que describe la estructura del sistema",
      ],
      en: [
        "A flow that sorts incoming messages",
        "Custom categories (e.g. sales, support, urgent)",
        "Rules for setting priorities",
        "A document outlining how the system is structured",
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
      es: "Los mensajes se programan según la etapa de la venta, para que cada cliente reciba el adecuado a su debido tiempo.",
      en: "Messages are scheduled around the sales stages so each customer hears the right thing at the right moment.",
    },
    result: {
      es: "Cada cliente recibe su seguimiento sin que nadie del equipo tenga que escribirlo.",
      en: "Customers get follow-ups without anyone on the team having to write them.",
    },
    deliverables: {
      es: [
        "Cadena de mensajes automáticos (hasta 5 etapas)",
        "Recorrido de seguimiento para clientes",
        "Plantillas de comunicación preparadas para usar",
        "Mapa del camino del cliente",
      ],
      en: [
        "A sequence of automated messages (up to 5 stages)",
        "A follow-up path for customers",
        "Ready-to-use communication templates",
        "A map of the customer's path",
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
      es: "El sistema revisa los contactos nuevos y aparta solo los que tienen posibilidades reales de cerrar negocio.",
      en: "The system reviews new contacts and keeps only those with a genuine chance of closing a deal.",
    },
    result: {
      es: "Ventas recibe únicamente los prospectos con probabilidades reales de compra.",
      en: "Sales receives only the prospects with a real chance of buying.",
    },
    deliverables: {
      es: [
        "Formulario inteligente de captación",
        "Sistema de clasificación de prospectos",
        "Filtro de calidad de prospectos",
        "Base de contactos estructurada",
      ],
      en: [
        "A smart form for capturing leads",
        "A lead scoring system",
        "A filter that checks lead quality",
        "A structured contact database",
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
      es: "Cada pendiente avisa cuando su fecha se acerca, así ninguna tarea se pierde entre la rutina diaria.",
      en: "Each pending task gives notice as its deadline approaches, so nothing gets lost in the daily routine.",
    },
    result: {
      es: "Las obligaciones se cumplen en tiempo sin nadie que las persiga.",
      en: "Tasks get done on time with no one chasing them.",
    },
    deliverables: {
      es: [
        "Configuración de recordatorios automáticos",
        "Ajuste de tareas recurrentes",
        "Avisos por correo o notificación",
        "Calendario de operaciones estructurado",
      ],
      en: [
        "Automatic reminders set up for you",
        "Setup for recurring tasks",
        "Notifications by email or alert",
        "A structured operations calendar",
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
      es: "Un cambio en una plataforma se replica en las demás al instante, sin que tengas que volver a cargarlo.",
      en: "A change in one platform shows up in the others right away, with no need to enter it again.",
    },
    result: {
      es: "Todos los sistemas muestran la misma información vigente, sin duplicados.",
      en: "All systems show the same up-to-date information, with no duplicates.",
    },
    deliverables: {
      es: [
        "Integración de 2 a 4 plataformas (CRM, correo, formularios, etc.)",
        "Flujo automático de información",
        "Correspondencia de campos de datos",
        "Documento de arquitectura de la integración",
      ],
      en: [
        "Integration of 2 to 4 platforms (CRM, email, forms, etc.)",
        "Automatic flow of information",
        "Field mapping for data",
        "An integration architecture document",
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
      es: "Según cómo se comporta cada cliente durante la compra, el sistema decide qué responder sin que nadie se lo indique.",
      en: "Depending on how each customer behaves during the purchase, the system decides what to say without being told.",
    },
    result: {
      es: "Cada acción del cliente provoca una respuesta automática del sistema.",
      en: "Every customer action triggers an automatic response from the system.",
    },
    deliverables: {
      es: [
        "Reglas según la conducta del usuario",
        "Flujos de respuesta automática por acción",
        "Segmentación dinámica de clientes",
        "Registro de las interacciones y su seguimiento",
      ],
      en: [
        "Rules driven by user behavior",
        "Automated reply flows per action",
        "Dynamic segmentation of customers",
        "A record of interactions and follow-up",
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
      es: "Todos tus canales —correo, WhatsApp, formularios y más— pasan a alimentar un único proceso automático.",
      en: "All your channels —email, WhatsApp, forms and more— feed one single automated process.",
    },
    result: {
      es: "Los distintos canales funcionan como un todo coordinado.",
      en: "The different channels work together as one coordinated whole.",
    },
    deliverables: {
      es: [
        "Integración de canales (correo, WhatsApp, formularios, CRM)",
        "Comunicación centralizada en un solo flujo",
        "Panel básico de control",
        "Documentación para su uso",
      ],
      en: [
        "Integration of channels (email, WhatsApp, forms, CRM)",
        "One central flow for all communication",
        "A basic control panel",
        "Documentation for daily use",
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
      es: "Los procesos internos se encadenan entre sí y avanzan sin que haya que coordinarlos manualmente.",
      en: "Internal processes are linked together and move forward without manual coordination.",
    },
    result: {
      es: "Cada proceso interno se desarrolla por su cuenta y en secuencia.",
      en: "Each internal process runs by itself and follows a sequence.",
    },
    deliverables: {
      es: [
        "Diseño digital de los procesos internos",
        "Automatización de flujos de operación",
        "Panel de gestión de procesos",
        "Manual operativo del sistema",
      ],
      en: [
        "Digital design of internal processes",
        "Automation of operational flows",
        "A process management dashboard",
        "An operational manual for the system",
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
      es: "La empresa pasa a operar desde un centro único que toma decisiones y ejecuta acciones mediante lógica automatizada.",
      en: "The business runs from a single center that makes decisions and carries them out through automated logic.",
    },
    result: {
      es: "Un sistema central se encarga de ejecutar y coordinar las decisiones de la operación.",
      en: "A central system handles the execution and coordination of operational decisions.",
    },
    deliverables: {
      es: [
        "Arquitectura integral del sistema empresarial",
        "Automatización de procesos críticos",
        "Integración de datos de operación",
        "Panel ejecutivo de control",
        "Documentación técnica integral",
      ],
      en: [
        "Complete architecture for the enterprise system",
        "Automation of the critical processes",
        "Integration of operations data",
        "An executive control dashboard",
        "Complete technical documentation",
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
