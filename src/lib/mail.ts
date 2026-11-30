import { Resend } from "resend";
import { translate, type Lang } from "@/lib/i18n";
import { formatPrice } from "@/lib/products";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "hello@tecnovaris.com.mx";
const FROM_EMAIL = process.env.EMAIL_FROM || "Tecnovaris <hello@tecnovaris.com.mx>";

type ContactPayload = {
  type: "contact";
  lang: Lang;
  to: string;
  name: string;
  email: string;
  message: string;
};

interface ReceiptLine {
  name: string;
  qty: number;
  unitPrice: number;
  lineTotal: number;
}

interface Receipt {
  lines: ReceiptLine[];
  subtotal: number;
  tax: number;
  total: number;
}

type PurchasePayload = {
  type: "purchase";
  lang: Lang;
  to: string;
  name: string;
  items: string[];
  amount: number;
  transactionId: string;
  receipt?: Receipt;
};

export type SystemEmailPayload = ContactPayload | PurchasePayload;

function shell(title: string, body: string): string {
  return `
  <div style="font-family:Manrope,Arial,sans-serif;max-width:600px;margin:0 auto;background:#F5F8F7;border-radius:18px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#0F766E,#0B2E39);padding:34px 30px;text-align:center;">
      <h1 style="color:#F7F9F7;margin:0;font-size:23px;">${title}</h1>
    </div>
    <div style="padding:32px;color:#17343D;line-height:1.6;">${body}</div>
    <div style="background:#E6F1EE;padding:18px;text-align:center;color:#3E5B62;font-size:12px;">
      Tecnovaris — hello@tecnovaris.com.mx
    </div>
  </div>`;
}

function row(label: string, value: string): string {
  return `<p style="margin:6px 0;"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`;
}

function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (ch) => entities[ch]);
}

/** Desglose del pedido con formato de ticket: concepto, cantidad, precio y importe. */
function receiptHtml(lang: Lang, receipt: Receipt | undefined, amount: number, items: string[]): string {
  const lines = receipt?.lines ?? [];
  const rows = lines.length
    ? lines
        .map(
          (line) => `<tr>
            <td style="padding:8px 6px;border-bottom:1px solid #DCE8E3;">${escapeHtml(line.name)}</td>
            <td style="padding:8px 6px;border-bottom:1px solid #DCE8E3;text-align:center;">${line.qty}</td>
            <td style="padding:8px 6px;border-bottom:1px solid #DCE8E3;text-align:right;">${formatPrice(line.unitPrice, lang, true)}</td>
            <td style="padding:8px 6px;border-bottom:1px solid #DCE8E3;text-align:right;">${formatPrice(line.lineTotal, lang, true)}</td>
          </tr>`
        )
        .join("")
    : `<tr><td colspan="4" style="padding:8px 6px;border-bottom:1px solid #DCE8E3;">${escapeHtml(items.join(", "))}</td></tr>`;

  const subtotal = receipt && Number.isFinite(receipt.subtotal) ? receipt.subtotal : 0;
  const tax = receipt && Number.isFinite(receipt.tax) ? receipt.tax : 0;
  const total = receipt && Number.isFinite(receipt.total) && receipt.total > 0 ? receipt.total : amount;

  const totalRow = (label: string, value: number) =>
    `<p style="margin:4px 0;text-align:right;">${escapeHtml(label)}: <b>${formatPrice(value, lang, true)}</b></p>`;

  return `
    <table style="width:100%;border-collapse:collapse;font-size:13px;margin:14px 0 8px;">
      <thead>
        <tr style="color:#3E5B62;font-size:11px;text-transform:uppercase;">
          <th style="padding:6px;text-align:left;">${escapeHtml(translate(lang, "email.product"))}</th>
          <th style="padding:6px;text-align:center;">${escapeHtml(translate(lang, "email.qty"))}</th>
          <th style="padding:6px;text-align:right;">${escapeHtml(translate(lang, "email.unitPrice"))}</th>
          <th style="padding:6px;text-align:right;">${escapeHtml(translate(lang, "email.amount"))}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
    <div style="max-width:230px;margin-left:auto;">
      ${totalRow(translate(lang, "email.subtotal"), subtotal)}
      ${totalRow(translate(lang, "email.tax"), tax)}
      ${totalRow(translate(lang, "email.total"), total)}
    </div>`;
}

/**
 * Envía el correo al usuario y un aviso (forward) al administrador.
 * Si Resend no está configurado, no bloquea la operación del sitio.
 */
export async function sendSystemEmail(payload: SystemEmailPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const resend = new Resend(apiKey);
  const { lang } = payload;

  const clientSubject =
    payload.type === "contact"
      ? translate(lang, "email.contactClientSubject")
      : translate(lang, "email.purchaseClientSubject");
  const adminSubject =
    payload.type === "contact"
      ? translate(lang, "email.contactAdminSubject")
      : translate(lang, "email.purchaseAdminSubject");

  const details =
    payload.type === "contact"
      ? row(translate(lang, "email.name"), payload.name) +
        row(translate(lang, "email.email"), payload.email) +
        `<p style="background:#E6F1EE;padding:14px;border-radius:10px;">${escapeHtml(payload.message)}</p>`
      : row(translate(lang, "email.order"), payload.transactionId) +
        receiptHtml(lang, payload.receipt, payload.amount, payload.items);

  const clientBody =
    `<p>${translate(lang, "email.hello")} <strong>${payload.name}</strong>,</p>` +
    `<p>${translate(lang, payload.type === "contact" ? "email.contactClientBody" : "email.purchaseClientBody")}</p>` +
    (payload.type === "purchase" ? details : "");

  const adminBody =
    `<p>${translate(lang, payload.type === "contact" ? "email.contactAdminTitle" : "email.purchaseAdminTitle")}</p>` +
    details;

  const clientHTML = shell(
    translate(lang, payload.type === "contact" ? "email.contactClientTitle" : "email.purchaseClientTitle"),
    clientBody
  );
  const adminHTML = shell(adminSubject, adminBody);

  try {
    await Promise.all([
      resend.emails.send({ from: FROM_EMAIL, to: payload.to, subject: clientSubject, html: clientHTML }),
      resend.emails.send({ from: FROM_EMAIL, to: ADMIN_EMAIL, subject: adminSubject, html: adminHTML }),
    ]);
  } catch {
    // El correo es auxiliar: un fallo no debe afectar la respuesta principal.
  }
}
