import { NextResponse } from "next/server";
import { isLang } from "@/lib/i18n";
import { processEtominPayment, type EtominPaymentInput } from "@/lib/etomin";
import { sendSystemEmail } from "@/lib/mail";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "127.0.0.1";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const amount = Number(body?.amount);
    const orderId = String(body?.orderId || "").trim();
    const lang = isLang(body?.lang) ? body.lang : "es";

    if (!Number.isFinite(amount) || amount <= 0 || !orderId) {
      return NextResponse.json({ success: false, error: "invalid_order" }, { status: 400 });
    }

    const c = body?.card || {};
    const cu = body?.customer || {};
    const receiptRaw = body?.receipt || {};
    const receiptLines = Array.isArray(receiptRaw.lines)
      ? receiptRaw.lines
          .map((line: { name?: unknown; qty?: unknown; unitPrice?: unknown; lineTotal?: unknown }) => ({
            name: String(line?.name || "").slice(0, 200),
            qty: Math.max(1, Math.min(999, Number(line?.qty) || 1)),
            unitPrice: Number(line?.unitPrice),
            lineTotal: Number(line?.lineTotal),
          }))
          .filter((line: { name: string; unitPrice: number; lineTotal: number }) =>
            line.name && Number.isFinite(line.unitPrice) && Number.isFinite(line.lineTotal)
          )
      : [];

    const input: EtominPaymentInput = {
      amount,
      currency: "MXN",
      orderId,
      card: {
        number: String(c.number || "").replace(/\s/g, ""),
        name: String(c.name || "").trim(),
        month: String(c.month || "").trim(),
        year: String(c.year || "").trim(),
        cvv: String(c.cvv || "").trim(),
      },
      customer: {
        firstName: String(cu.firstName || "").trim(),
        lastName: String(cu.lastName || "").trim(),
        email: String(cu.email || "").trim(),
        phone: String(cu.phone || "").trim(),
        address: String(cu.address || "").trim(),
        address2: String(cu.address2 || "").trim(),
        city: String(cu.city || "").trim(),
        state: String(cu.state || "").trim(),
        postalCode: String(cu.postalCode || "").trim(),
        country: String(cu.country || "MX").trim(),
        company: String(cu.company || "").trim(),
      },
      metadata: {
        ip: clientIp(request),
        notes: Array.isArray(body?.items) ? body.items.join(" | ") : undefined,
      },
    };

    const required = [
      input.card.number,
      input.card.name,
      input.card.month,
      input.card.year,
      input.card.cvv,
      input.customer.firstName,
      input.customer.lastName,
      input.customer.email,
      input.customer.address,
      input.customer.city,
      input.customer.state,
      input.customer.postalCode,
    ];
    if (required.some((value) => !value)) {
      return NextResponse.json({ success: false, error: "missing_fields" }, { status: 400 });
    }

    const result = await processEtominPayment(input);

    if (result.success) {
      await sendSystemEmail({
        type: "purchase",
        lang,
        to: input.customer.email,
        name: `${input.customer.firstName} ${input.customer.lastName}`,
        items: Array.isArray(body?.items) ? body.items.map(String) : [orderId],
        amount,
        transactionId: result.transactionId || result.orderId || orderId,
        receipt: {
          lines: receiptLines,
          subtotal: Number(receiptRaw.subtotal),
          tax: Number(receiptRaw.tax),
          total: Number(receiptRaw.total),
        },
      });
    }

    return NextResponse.json(result, { status: result.success ? 200 : 402 });
  } catch {
    return NextResponse.json(
      { success: false, status: "error", error: "payment_error", details: "Unexpected error" },
      { status: 500 }
    );
  }
}
