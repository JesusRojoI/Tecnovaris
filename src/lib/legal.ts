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
      es: "Última actualización: 29/06/2026. Este documento es una base; el comercio confirmará los datos definitivos.",
      en: "Last updated: 29/06/2026. This document is a draft; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Responsable", en: "Data controller" },
        paragraphs: [
          {
            es: "Tecnovaris — Automatización Empresarial con IA (en adelante, «Tecnovaris») resguarda los datos personales de quienes contratan nuestros servicios de automatización con inteligencia artificial. Este aviso se emite en cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).",
            en: "Tecnovaris — Enterprise AI Automation (hereinafter, “Tecnovaris”) protects the personal data of those who hire our AI automation services. This notice is issued in compliance with the Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP).",
          },
          {
            es: "Tecnovaris, con domicilio en Av. Paseo de la Reforma 250, Piso 9, Col. Juárez, Cuauhtémoc, 06600, Ciudad de México, es responsable del tratamiento de sus datos. Para cualquier asunto relacionado puede escribir a hello@tecnovaris.com.mx.",
            en: "Tecnovaris, with address at Av. Paseo de la Reforma 250, Piso 9, Col. Juárez, Cuauhtémoc, 06600, Ciudad de México, is responsible for processing your data. For any related matter you may write to hello@tecnovaris.com.mx.",
          },
        ],
      },
      {
        heading: { es: "Datos que recabamos", en: "Data we collect" },
        bullets: [
          { es: "Datos de identificación y contacto: nombre, correo electrónico y teléfono.", en: "Identification and contact details: name, email address and phone number." },
          { es: "Datos fiscales para facturación CFDI: razón social, RFC, régimen y domicilio fiscal.", en: "Tax data for CFDI invoicing: company name, tax ID, tax regime and fiscal address." },
          { es: "Datos de la operación: información necesaria para diseñar y entregar el servicio contratado.", en: "Operational data: information required to design and deliver the contracted service." },
        ],
      },
      {
        heading: { es: "Finalidades", en: "Purposes" },
        paragraphs: [
          {
            es: "Empleamos sus datos para prestar y dar seguimiento a los servicios contratados, emitir comprobantes fiscales, ofrecer soporte y, en su caso, compartir información sobre nuestros servicios. No los utilizamos para otros fines sin su consentimiento.",
            en: "We use your data to provide and follow up on contracted services, issue tax receipts, offer support and, where applicable, share information about our services. We do not use them for other purposes without your consent.",
          },
        ],
      },
      {
        heading: { es: "Transferencias", en: "Transfers" },
        paragraphs: [
          {
            es: "No transferimos sus datos a terceros sin su consentimiento, salvo las transferencias previstas por la ley o las necesarias para procesar pagos a través de nuestra pasarela.",
            en: "We do not transfer your data to third parties without your consent, except transfers required by law or those needed to process payments through our gateway.",
          },
        ],
      },
      {
        heading: { es: "Derechos ARCO", en: "ARCO rights" },
        paragraphs: [
          {
            es: "Usted puede ejercer sus derechos de Acceso, Rectificación, Cancelación u Oposición, así como revocar su consentimiento, enviando una solicitud a hello@tecnovaris.com.mx.",
            en: "You may exercise your rights of Access, Rectification, Cancellation and Opposition, as well as revoke your consent, by sending a request to hello@tecnovaris.com.mx.",
          },
        ],
      },
      {
        heading: { es: "Cambios al aviso", en: "Changes to this notice" },
        paragraphs: [
          { es: "Cualquier modificación a este Aviso de Privacidad se publicará en esta misma página.", en: "Any change to this Privacy Notice will be published on this same page." },
        ],
      },
    ],
  },
  {
    slug: "terminos-y-condiciones",
    title: { es: "Términos y Condiciones", en: "Terms & Conditions" },
    updated: {
      es: "Última actualización: 29/06/2026. Este documento es una base; el comercio confirmará los datos definitivos.",
      en: "Last updated: 29/06/2026. This document is a draft; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Objeto", en: "Scope" },
        paragraphs: [
          {
            es: "Estos Términos regulan la contratación de los servicios ofrecidos por Tecnovaris — Automatización Empresarial con IA («Tecnovaris») en este sitio. Al realizar una compra, usted los acepta.",
            en: "These Terms govern the contracting of services offered by Tecnovaris — Enterprise AI Automation (“Tecnovaris”) on this site. By making a purchase, you accept them.",
          },
          {
            es: "Tecnovaris comercializa servicios de automatización empresarial con IA. Cada servicio publicado describe su alcance y entregables. Se trata de productos digitales y de consultoría; no implican envío físico.",
            en: "Tecnovaris sells enterprise AI automation services. Each published service describes its scope and deliverables. These are digital and consulting products; no physical shipping is involved.",
          },
        ],
      },
      {
        heading: { es: "Precios e impuestos", en: "Prices and taxes" },
        paragraphs: [
          {
            es: "Los precios se expresan en pesos mexicanos (MXN) como montos netos. Al precio publicado se le suma el Impuesto al Valor Agregado (IVA) del 16% al pagar. El comprobante fiscal (CFDI) se emite con los datos que proporcione el cliente.",
            en: "Prices are shown in Mexican pesos (MXN) as net amounts. The 16% Value Added Tax (VAT) is added at checkout. The tax receipt (CFDI) is issued with the details provided by the customer.",
          },
        ],
      },
      {
        heading: { es: "Proceso de compra y pago", en: "Purchase and payment process" },
        paragraphs: [
          {
            es: "El pago se procesa mediante una pasarela segura. La contratación queda confirmada al recibirse el pago correspondiente. Tecnovaris se reserva el derecho de cancelar pedidos con indicios de fraude o información incorrecta.",
            en: "Payment is processed through a secure gateway. The contract is confirmed once the corresponding payment is received. Tecnovaris reserves the right to cancel orders showing signs of fraud or incorrect information.",
          },
        ],
      },
      {
        heading: { es: "Entrega del servicio", en: "Service delivery" },
        paragraphs: [
          {
            es: "Tras confirmarse el pago, Tecnovaris contactará al cliente para iniciar la implementación y acordar los plazos de los entregables descritos en cada servicio.",
            en: "Once payment is confirmed, Tecnovaris will contact the customer to begin implementation and agree on delivery times for the deliverables described in each service.",
          },
        ],
      },
      {
        heading: { es: "Obligaciones del cliente", en: "Customer obligations" },
        paragraphs: [
          {
            es: "El cliente se compromete a proporcionar la información y los accesos necesarios para la correcta prestación del servicio. Los retrasos derivados de la falta de información no son imputables a Tecnovaris.",
            en: "The customer agrees to provide the information and access required for proper service delivery. Delays caused by missing information are not attributable to Tecnovaris.",
          },
        ],
      },
      {
        heading: { es: "Propiedad intelectual", en: "Intellectual property" },
        paragraphs: [
          {
            es: "Las configuraciones, flujos y documentación entregados se licencian al cliente para su uso. La metodología y las herramientas propias de Tecnovaris permanecen como su propiedad intelectual.",
            en: "Configurations, workflows and documentation delivered are licensed to the customer for use. Tecnovaris' methodology and proprietary tools remain its intellectual property.",
          },
        ],
      },
      {
        heading: { es: "Limitación de responsabilidad", en: "Limitation of liability" },
        paragraphs: [
          {
            es: "Tecnovaris no responde por daños indirectos derivados del uso de los sistemas entregados una vez transferidos al cliente y operados por este.",
            en: "Tecnovaris is not liable for indirect damages arising from the use of the delivered systems once transferred to and operated by the customer.",
          },
        ],
      },
      {
        heading: { es: "Reembolsos", en: "Refunds" },
        paragraphs: [
          {
            es: "Las condiciones de cancelación y reembolso se rigen por la Política de Reembolsos publicada en este sitio.",
            en: "Cancellation and refund conditions are governed by the Refund Policy published on this site.",
          },
        ],
      },
      {
        heading: { es: "Contacto", en: "Contact" },
        paragraphs: [
          { es: "Dudas sobre estos términos: hello@tecnovaris.com.mx · +52 55 1234 5678.", en: "Questions about these terms: hello@tecnovaris.com.mx · +52 55 1234 5678." },
        ],
      },
    ],
  },
  {
    slug: "politica-de-reembolsos",
    title: { es: "Política de Reembolsos", en: "Refund Policy" },
    updated: {
      es: "Última actualización: 29/06/2026. Este documento es una base; el comercio confirmará los datos definitivos.",
      en: "Last updated: 29/06/2026. This document is a draft; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Naturaleza de los servicios", en: "Nature of services" },
        paragraphs: [
          {
            es: "Nuestros servicios consisten en consultoría e implementación de automatizaciones a la medida. Al tratarse de trabajo personalizado, los reembolsos dependen del avance del proyecto al momento de la solicitud.",
            en: "Our services include consulting and implementation of tailor-made automations. As this is custom work, refunds depend on project progress at the time of the request.",
          },
        ],
      },
      {
        heading: { es: "Cancelación antes del inicio", en: "Cancellation before start" },
        paragraphs: [
          {
            es: "Si solicita la cancelación antes de que iniciemos los trabajos de implementación, le reembolsamos el 100% del monto pagado.",
            en: "If you request cancellation before implementation work begins, we refund 100% of the amount paid.",
          },
        ],
      },
      {
        heading: { es: "Cancelación con trabajo en curso", en: "Cancellation with work in progress" },
        bullets: [
          { es: "Hasta 25% de avance: reembolso del 75%.", en: "Up to 25% progress: 75% refund." },
          { es: "Entre 25% y 50% de avance: reembolso del 50%.", en: "Between 25% and 50% progress: 50% refund." },
          { es: "Más del 50% de avance: no aplica reembolso, ya que el entregable se encuentra en fase final de producción.", en: "Over 50% progress: no refund applies, as the deliverable is in its final production stage." },
        ],
      },
      {
        heading: { es: "Servicios entregados", en: "Delivered services" },
        paragraphs: [
          {
            es: "El porcentaje de avance se determina con base en los entregables definidos para el servicio contratado. Una vez entregado y aceptado el servicio, no aplican reembolsos. Si detecta que un entregable no corresponde a lo descrito, cuenta con 7 días naturales para reportarlo y lo corregiremos sin costo.",
            en: "Progress is determined based on the deliverables defined for the contracted service. Once the service is delivered and accepted, no refunds apply. If you find a deliverable does not match the description, you have 7 calendar days to report it and we will correct it at no cost.",
          },
        ],
      },
      {
        heading: { es: "Cómo solicitar un reembolso", en: "How to request a refund" },
        paragraphs: [
          {
            es: "Envíe su solicitud a hello@tecnovaris.com.mx indicando el número de pedido y el motivo. Responderemos en un plazo máximo de 5 días hábiles. Los reembolsos se realizan por el mismo medio de pago utilizado.",
            en: "Send your request to hello@tecnovaris.com.mx stating the order number and reason. We will respond within 5 business days. Refunds are issued through the same payment method used.",
          },
        ],
      },
    ],
  },
];
