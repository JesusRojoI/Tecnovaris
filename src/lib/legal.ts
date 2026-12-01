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
      es: "Actualizado el 29/06/2026. Este texto es orientativo; el comercio confirmará la información definitiva.",
      en: "Updated on 29/06/2026. This text is a draft; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Responsable", en: "Data controller" },
        paragraphs: [
          {
            es: "Tecnovaris — Automatización Empresarial con IA (en adelante, «Tecnovaris») protege la información personal de quienes contratan nuestros servicios de automatización. Este aviso se publica para cumplir con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).",
            en: "Tecnovaris — Enterprise AI Automation (hereinafter, “Tecnovaris”) safeguards the personal information of those who hire our automation services. This notice is published to comply with the Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP).",
          },
          {
            es: "El tratamiento de sus datos está a cargo de Tecnovaris, con domicilio en Av. Paseo de la Reforma 250, Piso 9, Col. Juárez, Cuauhtémoc, 06600, Ciudad de México. Para cualquier consulta al respecto, escriba a hello@tecnovaris.com.mx.",
            en: "Your data is processed by Tecnovaris, with address at Av. Paseo de la Reforma 250, Piso 9, Col. Juárez, Cuauhtémoc, 06600, Ciudad de México. For any questions about it, you may write to hello@tecnovaris.com.mx.",
          },
        ],
      },
      {
        heading: { es: "Datos que recabamos", en: "Data we collect" },
        bullets: [
          { es: "Identidad y contacto: nombre, correo electrónico y teléfono.", en: "Identity and contact: name, email address and phone number." },
          { es: "Datos para emitir el CFDI: razón social, RFC, régimen fiscal y domicilio.", en: "Details needed for CFDI invoicing: company name, tax ID, tax regime and address." },
          { es: "Información operativa: datos que necesitamos para diseñar y entregar el servicio contratado.", en: "Operational information: data we need to design and deliver the contracted service." },
        ],
      },
      {
        heading: { es: "Finalidades", en: "Purposes" },
        paragraphs: [
          {
            es: "Sus datos se usan para prestar y dar seguimiento a los servicios contratados, generar comprobantes fiscales, brindar soporte y, cuando corresponda, informarle sobre nuestros servicios. No los empleamos con otros fines sin su autorización.",
            en: "Your data is used to provide and follow up on contracted services, generate tax receipts, offer support and, where applicable, tell you about our services. We do not employ them for other purposes without your authorization.",
          },
        ],
      },
      {
        heading: { es: "Transferencias", en: "Transfers" },
        paragraphs: [
          {
            es: "No compartimos su información con terceros sin su autorización, excepto cuando la ley lo exige o cuando es necesario para procesar pagos mediante nuestra pasarela.",
            en: "We do not share your information with third parties without your authorization, except when required by law or when needed to process payments through our gateway.",
          },
        ],
      },
      {
        heading: { es: "Derechos ARCO", en: "ARCO rights" },
        paragraphs: [
          {
            es: "Puede ejercer sus derechos ARCO (Acceso, Rectificación, Cancelación y Oposición) y retirar su autorización enviando una solicitud a hello@tecnovaris.com.mx.",
            en: "You may exercise your ARCO rights (Access, Rectification, Cancellation and Opposition) and withdraw your authorization by sending a request to hello@tecnovaris.com.mx.",
          },
        ],
      },
      {
        heading: { es: "Cambios al aviso", en: "Changes to this notice" },
        paragraphs: [
          { es: "Los cambios a este Aviso de Privacidad se publicarán en esta misma página.", en: "Changes to this Privacy Notice will be posted on this same page." },
        ],
      },
    ],
  },
  {
    slug: "terminos-y-condiciones",
    title: { es: "Términos y Condiciones", en: "Terms & Conditions" },
    updated: {
      es: "Actualizado el 29/06/2026. Este texto es orientativo; el comercio confirmará la información definitiva.",
      en: "Updated on 29/06/2026. This text is a draft; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Objeto", en: "Scope" },
        paragraphs: [
          {
            es: "Estos Términos establecen las condiciones para contratar los servicios que Tecnovaris — Automatización Empresarial con IA («Tecnovaris») ofrece en este sitio. Al realizar un pedido, usted los acepta.",
            en: "These Terms set the conditions for hiring the services that Tecnovaris — Enterprise AI Automation (“Tecnovaris”) offers on this site. Placing an order means you accept them.",
          },
          {
            es: "Tecnovaris ofrece servicios de automatización con IA para empresas. Cada publicación indica su alcance y entregables. Se trata de servicios digitales y de consultoría, por lo que no se envían bienes físicos.",
            en: "Tecnovaris offers AI automation services for businesses. Every listing states its scope and deliverables. These are digital and consulting services, so no physical goods are shipped.",
          },
        ],
      },
      {
        heading: { es: "Precios e impuestos", en: "Prices and taxes" },
        paragraphs: [
          {
            es: "Los precios aparecen en pesos mexicanos (MXN) como importes netos. Al momento del pago se añade el Impuesto al Valor Agregado (IVA) del 16%. El comprobante fiscal (CFDI) se genera con los datos que proporcione el cliente.",
            en: "Prices are shown in Mexican pesos (MXN) as net amounts. The 16% Value Added Tax (VAT) is added during checkout. The tax receipt (CFDI) is generated with the details provided by the customer.",
          },
        ],
      },
      {
        heading: { es: "Proceso de compra y pago", en: "Purchase and payment process" },
        paragraphs: [
          {
            es: "Los pagos se gestionan a través de una pasarela segura. El contrato se confirma cuando se recibe el pago correspondiente. Tecnovaris puede cancelar pedidos que muestren señales de fraude o datos incorrectos.",
            en: "Payments are handled through a secure gateway. The contract is confirmed once the corresponding payment is received. Tecnovaris may cancel orders that show signs of fraud or incorrect information.",
          },
        ],
      },
      {
        heading: { es: "Entrega del servicio", en: "Service delivery" },
        paragraphs: [
          {
            es: "Una vez confirmado el pago, Tecnovaris contactará al cliente para comenzar la implementación y acordar los plazos de entrega indicados en cada servicio.",
            en: "Once payment is confirmed, Tecnovaris will contact the customer to start implementation and agree on delivery times for the deliverables listed in each service.",
          },
        ],
      },
      {
        heading: { es: "Obligaciones del cliente", en: "Customer obligations" },
        paragraphs: [
          {
            es: "El cliente debe facilitar la información y los accesos necesarios para ejecutar el servicio correctamente. Tecnovaris no responde por retrasos causados por información faltante.",
            en: "The customer must provide the information and access needed to deliver the service properly. Tecnovaris is not liable for delays caused by missing information.",
          },
        ],
      },
      {
        heading: { es: "Propiedad intelectual", en: "Intellectual property" },
        paragraphs: [
          {
            es: "Las configuraciones, flujos y documentos entregados se licencian al cliente para su uso. La metodología y las herramientas propias de Tecnovaris siguen siendo su propiedad intelectual.",
            en: "Configurations, workflows and documents delivered are licensed to the customer for use. Tecnovaris' methodology and proprietary tools remain its intellectual property.",
          },
        ],
      },
      {
        heading: { es: "Limitación de responsabilidad", en: "Limitation of liability" },
        paragraphs: [
          {
            es: "Tecnovaris no se hace responsable de daños indirectos relacionados con el uso de los sistemas entregados una vez que el cliente los ha recibido y los opera.",
            en: "Tecnovaris is not liable for indirect damages related to the use of delivered systems once the customer has received and is operating them.",
          },
        ],
      },
      {
        heading: { es: "Reembolsos", en: "Refunds" },
        paragraphs: [
          {
            es: "La Política de Reembolsos publicada en este sitio establece las condiciones para cancelaciones y devoluciones.",
            en: "The Refund Policy published on this site sets the conditions for cancellations and refunds.",
          },
        ],
      },
      {
        heading: { es: "Contacto", en: "Contact" },
        paragraphs: [
          { es: "Consulta sobre estos términos: hello@tecnovaris.com.mx · +52 55 1234 5678.", en: "Questions about these terms: hello@tecnovaris.com.mx · +52 55 1234 5678." },
        ],
      },
    ],
  },
  {
    slug: "politica-de-reembolsos",
    title: { es: "Política de Reembolsos", en: "Refund Policy" },
    updated: {
      es: "Actualizado el 29/06/2026. Este texto es orientativo; el comercio confirmará la información definitiva.",
      en: "Updated on 29/06/2026. This text is a draft; the store will confirm the final details.",
    },
    sections: [
      {
        heading: { es: "Naturaleza de los servicios", en: "Nature of services" },
        paragraphs: [
          {
            es: "Ofrecemos consultoría e implementación de automatizaciones personalizadas. Como el trabajo se adapta a cada cliente, las devoluciones dependen del avance del proyecto cuando se solicitan.",
            en: "We provide consulting and implementation of automations tailored to each client. Because the work is custom, refunds depend on project progress when the request is made.",
          },
        ],
      },
      {
        heading: { es: "Cancelación antes del inicio", en: "Cancellation before start" },
        paragraphs: [
          {
            es: "Si cancela antes de que comencemos la implementación, devolvemos el 100% del importe pagado.",
            en: "If you cancel before implementation work starts, we refund 100% of the amount paid.",
          },
        ],
      },
      {
        heading: { es: "Cancelación con trabajo en curso", en: "Cancellation with work in progress" },
        bullets: [
          { es: "Avance de hasta 25%: devolución del 75%.", en: "Progress up to 25%: a 75% refund." },
          { es: "Avance entre 25% y 50%: devolución del 50%.", en: "Progress between 25% and 50%: a 50% refund." },
          { es: "Avance superior al 50%: no hay devolución, pues el entregable está en su etapa final de producción.", en: "Progress over 50%: no refund is issued, as the deliverable is in its final production stage." },
        ],
      },
      {
        heading: { es: "Servicios entregados", en: "Delivered services" },
        paragraphs: [
          {
            es: "El avance se mide según los entregables previstos en el servicio contratado. Una vez entregado y aceptado, no se realizan devoluciones. Si algún entregable no coincide con lo descrito, tiene 7 días naturales para reportarlo y lo corregiremos sin costo.",
            en: "Progress is measured against the deliverables listed for the contracted service. Once the service is delivered and accepted, no refunds are issued. If a deliverable does not match its description, you have 7 calendar days to report it and we will correct it at no cost.",
          },
        ],
      },
      {
        heading: { es: "Cómo solicitar un reembolso", en: "How to request a refund" },
        paragraphs: [
          {
            es: "Envíe su solicitud a hello@tecnovaris.com.mx con el número de pedido y el motivo. Respondemos en un plazo máximo de 5 días hábiles. Las devoluciones se hacen por el mismo medio de pago utilizado.",
            en: "Send your request to hello@tecnovaris.com.mx with the order number and the reason. We respond within 5 business days. Refunds are issued through the same payment method you used.",
          },
        ],
      },
    ],
  },
];
