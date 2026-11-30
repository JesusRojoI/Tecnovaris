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
  featured?: boolean;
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
 * Los títulos y las descripciones de los servicios se conservan tal cual del
 * sitio original (en español y en inglés), según las instrucciones del proyecto.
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
      es: "Un sistema ligero que permite responder automáticamente mensajes básicos sin intervención humana.",
      en: "A lightweight system that answers basic messages automatically, with no human intervention.",
    },
    result: {
      es: "El negocio responde de inmediato consultas repetitivas sin depender de una persona.",
      en: "The business responds immediately to repetitive queries without depending on a person.",
    },
    deliverables: {
      es: [
        "Configuración de respuestas automáticas (hasta 10 mensajes base)",
        "Reglas de activación por palabra clave",
        "Texto de respuestas optimizado",
        "Archivo de configuración listo para integrar en WhatsApp o redes",
      ],
      en: [
        "Automatic reply setup (up to 10 base messages)",
        "Keyword-based activation rules",
        "Optimized response copy",
        "Configuration file ready to integrate with WhatsApp or social networks",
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
      es: "Sistema que organiza automáticamente los mensajes o solicitudes que recibe una empresa.",
      en: "A system that automatically organizes the messages and requests your company receives.",
    },
    result: {
      es: "Los mensajes dejan de llegar desordenados y se presentan organizados por tipo.",
      en: "Messages stop arriving disorderly and are presented organized by type.",
    },
    deliverables: {
      es: [
        "Flujo de clasificación de mensajes",
        "Categorías personalizadas (ej. ventas, soporte, urgente)",
        "Lógica de priorización",
        "Documento de estructura del sistema",
      ],
      en: [
        "Message classification flow",
        "Custom categories (e.g. sales, support, urgent)",
        "Prioritization logic",
        "System structure document",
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
      es: "Sistema que estructura el envío de mensajes en diferentes momentos del proceso comercial.",
      en: "A system that structures message delivery at different moments of the sales process.",
    },
    result: {
      es: "Los clientes reciben seguimiento sin que el negocio lo haga manualmente.",
      en: "Customers receive follow-up without the business doing it manually.",
    },
    deliverables: {
      es: [
        "Secuencia de mensajes automatizados (hasta 5 etapas)",
        "Flujo de seguimiento para clientes",
        "Plantillas de comunicación listas para uso",
        "Mapa del recorrido del cliente",
      ],
      en: [
        "Automated message sequence (up to 5 stages)",
        "Customer follow-up flow",
        "Ready-to-use communication templates",
        "Customer journey map",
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
      es: "Sistema que identifica y separa clientes potenciales reales de contactos no calificados.",
      en: "A system that identifies real potential customers and separates them from unqualified contacts.",
    },
    result: {
      es: "Solo los contactos con potencial comercial pasan al equipo de ventas.",
      en: "Only contacts with commercial potential move on to the sales team.",
    },
    deliverables: {
      es: [
        "Formulario inteligente de captura",
        "Sistema de clasificación de leads",
        "Filtro de calidad de prospectos",
        "Base estructurada de contactos",
      ],
      en: [
        "Smart capture form",
        "Lead scoring system",
        "Prospect quality filter",
        "Structured contact database",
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
      es: "Automatización que evita olvidos internos mediante alertas programadas.",
      en: "Automation that prevents internal misses through scheduled alerts.",
    },
    result: {
      es: "La empresa ejecuta tareas a tiempo sin depender de seguimiento manual.",
      en: "The company executes tasks on time without relying on manual follow-up.",
    },
    deliverables: {
      es: [
        "Sistema de recordatorios automáticos",
        "Configuración de tareas recurrentes",
        "Alertas por correo o notificación",
        "Calendario operativo estructurado",
      ],
      en: [
        "Automatic reminder system",
        "Recurring task setup",
        "Email or notification alerts",
        "Structured operations calendar",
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
      es: "Conexión entre plataformas para que la información fluya automáticamente entre sistemas.",
      en: "Connection between platforms so information flows automatically across systems.",
    },
    result: {
      es: "La información se actualiza en todos los sistemas sin duplicidad.",
      en: "Information updates across every system with no duplicates.",
    },
    deliverables: {
      es: [
        "Integración entre 2 a 4 plataformas (CRM, email, formularios, etc.)",
        "Flujo de datos automatizado",
        "Mapeo de campos de información",
        "Documento de arquitectura de integración",
      ],
      en: [
        "Integration across 2 to 4 platforms (CRM, email, forms, etc.)",
        "Automated data flow",
        "Information field mapping",
        "Integration architecture document",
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
      es: "Automatización que responde según el comportamiento del cliente dentro del proceso de compra.",
      en: "Automation that responds to customer behavior throughout the buying process.",
    },
    result: {
      es: "El sistema reacciona automáticamente al comportamiento del cliente.",
      en: "The system reacts automatically to customer behavior.",
    },
    deliverables: {
      es: [
        "Reglas de comportamiento del usuario",
        "Flujos de respuesta automática por acción",
        "Segmentación dinámica de clientes",
        "Sistema de seguimiento de interacción",
      ],
      en: [
        "User behavior rules",
        "Automatic response flows by action",
        "Dynamic customer segmentation",
        "Interaction tracking system",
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
      es: "Sistema que conecta varios canales de comunicación en una sola operación automatizada.",
      en: "A system that connects several communication channels into a single automated operation.",
    },
    result: {
      es: "Todos los canales trabajan como un solo sistema.",
      en: "All channels work as a single system.",
    },
    deliverables: {
      es: [
        "Integración de canales (correo, WhatsApp, formularios, CRM)",
        "Flujo centralizado de comunicación",
        "Panel de control básico",
        "Documentación de uso",
      ],
      en: [
        "Channel integration (email, WhatsApp, forms, CRM)",
        "Centralized communication flow",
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
      es: "Sistema que coordina procesos internos de la empresa de forma automatizada.",
      en: "A system that coordinates your company's internal processes automatically.",
    },
    result: {
      es: "Los procesos internos se ejecutan de forma automática y ordenada.",
      en: "Internal processes run automatically and in order.",
    },
    deliverables: {
      es: [
        "Diseño de procesos internos digitalizados",
        "Automatización de flujos operativos",
        "Panel de gestión de procesos",
        "Manual operativo del sistema",
      ],
      en: [
        "Digital internal process design",
        "Operational workflow automation",
        "Process management dashboard",
        "System operations manual",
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
      es: "Sistema avanzado que centraliza la operación de la empresa con lógica automatizada.",
      en: "An advanced system that centralizes company operations with automated logic.",
    },
    result: {
      es: "La empresa opera con un sistema central que ejecuta y coordina decisiones operativas.",
      en: "The company runs on a central system that executes and coordinates operational decisions.",
    },
    deliverables: {
      es: [
        "Arquitectura completa del sistema empresarial",
        "Automatización de procesos críticos",
        "Integración de datos operativos",
        "Panel ejecutivo de control",
        "Documentación técnica completa",
      ],
      en: [
        "Complete enterprise system architecture",
        "Critical process automation",
        "Operational data integration",
        "Executive control dashboard",
        "Full technical documentation",
      ],
    },
    price: 90000,
    image: "/cover-10.jpg",
    featured: true,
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
