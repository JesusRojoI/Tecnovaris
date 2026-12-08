import type { Localized } from "@/lib/products";

interface LegalSection {
  heading: Localized;
  paragraphs?: Localized[];
  bullets?: Localized[];
}

export interface LegalDoc {
  slug: string;
  title: Localized;
  updated: Localized;
  sections: LegalSection[];
}

export const legalDocs: LegalDoc[] = [
  {
    slug: "aviso-de-privacidad",
    title: { es: "Aviso de Privacidad", en: "Privacy Notice" },
    updated: {
      es: "Revisado el 29/06/2026. Este borrador es orientativo; la tienda confirmará los datos finales.",
      en: "Reviewed on 29/06/2026. This draft is a guide; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Responsable", en: "Data controller" },
        paragraphs: [
          {
            es: "Tecnovaris — Automatización Empresarial con IA (en adelante, «Tecnovaris») custodia los datos personales de nuestra clientela cuando contrata servicios de automatización. Emitimos este aviso para cumplir con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).",
            en: "Tecnovaris — Enterprise AI Automation (hereinafter, “Tecnovaris”) looks after the personal details of our clients when they hire automation services. This notice is issued to comply with the Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP).",
          },
          {
            es: "La responsable del tratamiento de sus datos es Tecnovaris, domiciliada en Av. Paseo de la Reforma 250, Piso 9, Col. Juárez, Cuauhtémoc, 06600, Ciudad de México. Para cualquier gestión relacionada, escriba a hello@tecnovaris.com.mx.",
            en: "The party responsible for handling your data is Tecnovaris, with address at Av. Paseo de la Reforma 250, Piso 9, Col. Juárez, Cuauhtémoc, 06600, Ciudad de México. For any related requests, write to hello@tecnovaris.com.mx.",
          },
        ],
      },
      {
        heading: { es: "Datos que recabamos", en: "Data we collect" },
        bullets: [
          { es: "Datos de identificación: nombre, correo electrónico y teléfono.", en: "Identification details: name, email address and phone number." },
          { es: "Información fiscal para el CFDI: razón social, RFC, régimen y domicilio.", en: "Fiscal details for the CFDI: company name, tax ID, regime and address." },
          { es: "Datos de trabajo: los necesarios para diseñar y entregar lo contratado.", en: "Working data: whatever is needed to design and deliver what was contracted." },
        ],
      },
      {
        heading: { es: "Finalidades", en: "Purposes" },
        paragraphs: [
          {
            es: "Empleamos la información para ejecutar y acompañar los servicios contratados, emitir comprobantes, atender soporte y, si procede, comunicarle novedades sobre lo que ofrecemos. Sin su autorización no la destinamos a otros usos.",
            en: "We use the information to carry out and follow up on contracted services, issue receipts, provide support and, where appropriate, tell you about our offerings. Without your authorization we do not use it for anything else.",
          },
        ],
      },
      {
        heading: { es: "Transferencias", en: "Transfers" },
        paragraphs: [
          {
            es: "Su información no se entrega a terceros salvo autorización, requisito legal o cuando hacerlo sea indispensable para gestionar el cobro a través de la pasarela.",
            en: "Your information is not passed to third parties unless you authorize it, the law requires it, or it is essential to process payment through our gateway.",
          },
        ],
      },
      {
        heading: { es: "Derechos ARCO", en: "ARCO rights" },
        paragraphs: [
          {
            es: "Para ejercer sus derechos ARCO (Acceso, Rectificación, Cancelación y Oposición) o retirar el consentimiento, envíe su solicitud a hello@tecnovaris.com.mx.",
            en: "To exercise your ARCO rights (Access, Rectification, Cancellation and Opposition) or withdraw consent, send your request to hello@tecnovaris.com.mx.",
          },
        ],
      },
      {
        heading: { es: "Cambios al aviso", en: "Changes to this notice" },
        paragraphs: [
          { es: "Toda modificación del presente aviso se dará a conocer en esta misma página.", en: "Any amendment to this Privacy Notice will be made known on this same page." },
        ],
      },
    ],
  },
  {
    slug: "terminos-y-condiciones",
    title: { es: "Términos y Condiciones", en: "Terms & Conditions" },
    updated: {
      es: "Revisado el 29/06/2026. Este borrador es orientativo; la tienda confirmará los datos finales.",
      en: "Reviewed on 29/06/2026. This draft is a guide; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Objeto", en: "Scope" },
        paragraphs: [
          {
            es: "El presente documento fija las reglas para contratar los servicios que Tecnovaris — Automatización Empresarial con IA («Tecnovaris») publica aquí. Al efectuar un pedido, usted las acepta.",
            en: "This document sets the rules for hiring the services Tecnovaris — Enterprise AI Automation (“Tecnovaris”) lists here. Placing an order means you agree to them.",
          },
          {
            es: "Nuestra actividad consiste en automatizaciones con IA dirigidas a empresas. En cada ficha se detalla qué comprende y qué se entrega. Son servicios digitales y de consultoría, sin envío de artículos materiales.",
            en: "Our work consists of AI automations for businesses. Each listing spells out what it covers and what is delivered. These are digital and consulting services, with no physical goods shipped.",
          },
        ],
      },
      {
        heading: { es: "Precios e impuestos", en: "Prices and taxes" },
        paragraphs: [
          {
            es: "Los importes se expresan en pesos mexicanos (MXN) antes de impuestos. Al pagar se suma el Impuesto al Valor Agregado (IVA) del 16%. El CFDI se emite con la información que nos facilite el cliente.",
            en: "Amounts are given in Mexican pesos (MXN) before tax. The 16% Value Added Tax (VAT) is added at payment. The CFDI is issued with the information the customer provides.",
          },
        ],
      },
      {
        heading: { es: "Compra y cobro", en: "Ordering and payment" },
        paragraphs: [
          {
            es: "El cobro se realiza mediante una pasarela protegida. La contratación queda firme una vez que se acredita el pago. Nos reservamos la posibilidad de anular pedidos con indicios de fraude o información errónea.",
            en: "Charges are handled through a protected gateway. The agreement becomes firm once payment is confirmed. We may cancel orders that show signs of fraud or wrong information.",
          },
        ],
      },
      {
        heading: { es: "Entrega del servicio", en: "Service delivery" },
        paragraphs: [
          {
            es: "Confirmado el cobro, nos pondremos en contacto con el cliente para iniciar la puesta en marcha y fijar los plazos previstos en cada servicio.",
            en: "Once payment is confirmed, we will contact the customer to begin setup and agree on the delivery times set out in each service.",
          },
        ],
      },
      {
        heading: { es: "Obligaciones del cliente", en: "Customer obligations" },
        paragraphs: [
          {
            es: "Corresponde al cliente aportar la información y los accesos que requiera la ejecución. No respondemos por demoras originadas en datos omitidos.",
            en: "The customer must supply the information and access the work requires. We are not responsible for delays caused by missing data.",
          },
        ],
      },
      {
        heading: { es: "Propiedad intelectual", en: "Intellectual property" },
        paragraphs: [
          {
            es: "Lo que se entrega —configuraciones, flujos y documentos— se licencia al cliente para usarlo. La metodología y las herramientas de Tecnovaris continúan bajo nuestra titularidad intelectual.",
            en: "What we hand over —configurations, workflows and documents— is licensed to the customer for use. Tecnovaris' methodology and tools remain our intellectual property.",
          },
        ],
      },
      {
        heading: { es: "Limitación de responsabilidad", en: "Limitation of liability" },
        paragraphs: [
          {
            es: "Una vez que el cliente recibe y opera los sistemas, Tecnovaris no responde por perjuicios indirectos derivados de su uso.",
            en: "Once the customer has received and is operating the systems, Tecnovaris is not liable for indirect damage arising from their use.",
          },
        ],
      },
      {
        heading: { es: "Reembolsos", en: "Refunds" },
        paragraphs: [
          {
            es: "Las reglas de cancelación y devolución se rigen por la Política de Reembolsos disponible en este sitio.",
            en: "Cancellation and refund rules are governed by the Refund Policy available on this site.",
          },
        ],
      },
      {
        heading: { es: "Contacto", en: "Contact" },
        paragraphs: [
          { es: "Dudas sobre este documento: hello@tecnovaris.com.mx · +52 55 1234 5678.", en: "Questions about this document: hello@tecnovaris.com.mx · +52 55 1234 5678." },
        ],
      },
    ],
  },
  {
    slug: "politica-de-reembolsos",
    title: { es: "Política de Reembolsos", en: "Refund Policy" },
    updated: {
      es: "Revisado el 29/06/2026. Este borrador es orientativo; la tienda confirmará los datos finales.",
      en: "Reviewed on 29/06/2026. This draft is a guide; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Tipo de servicios", en: "Kind of services" },
        paragraphs: [
          {
            es: "Nuestro trabajo combina consultoría y puesta en marcha de soluciones a medida. Al ser un encargo personalizado, la devolución se calcula según cuánto haya avanzado el proyecto al momento de pedirla.",
            en: "Our work combines consulting and rollout of tailored solutions. Because each project is custom, the refund is calculated according to how far work has progressed when you ask for it.",
          },
        ],
      },
      {
        heading: { es: "Cancelación previa al arranque", en: "Cancelling before kickoff" },
        paragraphs: [
          {
            es: "La cancelación antes de iniciar cualquier trabajo de implementación conlleva la devolución del 100% de lo pagado.",
            en: "Cancelling before any implementation work starts entitles you to a refund of 100% of the amount paid.",
          },
        ],
      },
      {
        heading: { es: "Cancelación con proyecto en marcha", en: "Cancelling mid-project" },
        bullets: [
          { es: "Hasta un 25% ejecutado: se devuelve el 75%.", en: "Up to 25% completed: 75% is returned." },
          { es: "Entre 25% y 50% avanzado: se devuelve el 50%.", en: "Between 25% and 50% done: 50% is returned." },
          { es: "Por encima del 50%: no procede devolución, al encontrarse el entregable en su fase final de elaboración.", en: "Above 50%: no refund, as the deliverable is in its final production stage." },
        ],
      },
      {
        heading: { es: "Servicios entregados", en: "Delivered services" },
        paragraphs: [
          {
            es: "El porcentaje de ejecución se calcula conforme a los entregables previstos en el servicio. Una vez entregado y aceptado, no hay devoluciones. Si algo no coincide con lo descrito, dispone de 7 días naturales para avisarnos y lo corregimos sin cargo.",
            en: "Progress is calculated from the deliverables planned for the service. Once delivered and accepted, no refunds are made. If something does not match the description, you have 7 calendar days to let us know and we fix it at no charge.",
          },
        ],
      },
      {
        heading: { es: "Solicitud de devolución", en: "Requesting a refund" },
        paragraphs: [
          {
            es: "Remita su petición a hello@tecnovaris.com.mx indicando el folio del pedido y la razón. Contestamos en un máximo de 5 días hábiles. El reembolso se efectúa por la misma vía de pago empleada.",
            en: "Send your request to hello@tecnovaris.com.mx with the order number and the reason. We reply within 5 business days. The refund is made through the same payment method you used.",
          },
        ],
      },
    ],
  },
];
