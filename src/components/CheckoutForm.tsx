"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/Icons";
import { useCart, type CartLine } from "@/components/CartProvider";
import { useLanguage } from "@/components/LanguageProvider";
import {
  CUSTOM_PRODUCT_ID,
  formatPrice,
  isValidCustomAmount,
} from "@/lib/products";
import { getCountries, getMexicanStates } from "@/lib/locations";

interface QuoteData {
  name: string;
  email: string;
  quoteId: string;
  amount: number;
}

interface PaymentResult {
  success: boolean;
  status: string;
  error?: string;
  details?: string;
  orderId?: string;
  reference?: string;
  transactionId?: string;
}

function generateOrderId() {
  return `TV-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

/** Agrupa los dígitos de la tarjeta en bloques de 4 para facilitar la lectura. */
function groupCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return (digits.match(/.{1,4}/g) || []).join(" ");
}

export function CheckoutForm() {
  const { t, lang } = useLanguage();
  const { lines, subtotal, tax, total, clear } = useCart();
  const [quote, setQuote] = useState<QuoteData | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [orderId, setOrderId] = useState("");
  const [cardNumber, setCardNumber] = useState("");

  useEffect(() => {
    const isQuote = new URLSearchParams(window.location.search).get("quote") === "1";
    if (!isQuote) return;
    try {
      const raw = window.localStorage.getItem("tecnovaris-quote");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (isValidCustomAmount(Number(parsed.amount))) setQuote(parsed);
      }
    } catch {
      /* sin cotización guardada */
    }
  }, []);

  /** Nombre del concepto, usado tanto en el ticket visual como en el pago/correo. */
  const lineName = useCallback(
    (line: CartLine) =>
      line.id === CUSTOM_PRODUCT_ID
        ? quote
          ? t("checkout.quoteItem", { id: quote.quoteId })
          : t("checkout.customItem")
        : line.product.title[lang],
    [lang, quote, t]
  );

  const items = useMemo(
    () => lines.map((line) => `${lineName(line)} × ${line.qty}`),
    [lines, lineName]
  );

  // El monto a medida es una línea del carrito: su valor es el subtotal y
  // participa en el IVA y en el total igual que cualquier otro servicio.
  const net = subtotal;
  const iva = tax;
  const payable = total;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (key: string) => String(fd.get(key) || "").trim();
    const number = get("number").replace(/\D/g, "");
    const cvv = get("cvv");
    const postalCode = get("postalCode");
    const month = get("month");
    const year = get("year");
    const email = get("email");
    const phone = get("phone");

    const payload = {
      amount: payable,
      orderId: get("orderId") || generateOrderId(),
      lang,
      items,
      receipt: {
        lines: lines.map((line) => ({
          name: lineName(line),
          qty: line.qty,
          unitPrice: line.unitPrice,
          lineTotal: line.lineTotal,
        })),
        subtotal: net,
        tax: iva,
        total: payable,
      },
      card: {
        number,
        name: get("name"),
        month,
        year,
        cvv,
      },
      customer: {
        firstName: get("firstName"),
        lastName: get("lastName"),
        email,
        phone,
        address: get("address"),
        address2: get("address2"),
        city: get("city"),
        state: get("state"),
        postalCode,
        country: get("country") || "MX",
        company: get("company"),
      },
    };

    if (
      !number ||
      !payload.card.name ||
      !payload.card.month ||
      !payload.card.year ||
      !cvv ||
      !payload.customer.firstName ||
      !payload.customer.lastName ||
      !payload.customer.email ||
      !payload.customer.address ||
      !payload.customer.city ||
      !payload.customer.state ||
      !postalCode
    ) {
      setErrorMsg(t("checkout.missingFields"));
      return;
    }

    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;
    const mm = Number(month);
    const yy = Number(year);
    const validExpiry =
      /^\d{2}$/.test(month) &&
      /^\d{2}$/.test(year) &&
      mm >= 1 &&
      mm <= 12 &&
      (yy > currentYear || (yy === currentYear && mm >= currentMonth));

    if (
      number.length !== 16 ||
      !/^\d{3,4}$/.test(cvv) ||
      !/^\d{1,5}$/.test(postalCode) ||
      !validExpiry ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
      (phone.length > 0 && !/\d{7,}/.test(phone.replace(/[\s()+.-]/g, ""))) ||
      lines.some((line) => line.id === CUSTOM_PRODUCT_ID && !isValidCustomAmount(line.unitPrice)) ||
      payload.customer.firstName.length < 2 ||
      payload.customer.lastName.length < 2 ||
      payload.card.name.length < 2
    ) {
      setErrorMsg(t("checkout.invalidData"));
      return;
    }

    setOrderId(payload.orderId);
    setLoading(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: PaymentResult = await res.json();
      setResult(data);
      if (data.success) {
        window.localStorage.removeItem("tecnovaris-quote");
        clear();
      }
    } catch {
      setResult({ success: false, status: "error", error: "payment_error" });
    } finally {
      setLoading(false);
    }
  }

  if (result?.success) {
    return (
      <div className="pay-result pay-result--ok">
        <span className="pay-result__icon"><Icon name="check" size={34} /></span>
        <h2>{t("checkout.successTitle")}</h2>
        <p>{t("checkout.successLead")}</p>
        <div className="pay-result__meta">
          <div><span>{t("checkout.orderId")}</span><b>{result.orderId || orderId}</b></div>
          {(result.transactionId || result.reference) && (
            <div>
              <span>{t("checkout.reference")}</span>
              <b>{result.transactionId || result.reference}</b>
            </div>
          )}
        </div>
        <Link href="/" className="btn btn--primary">{t("checkout.backShop")}</Link>
      </div>
    );
  }

  if (result && !result.success) {
    return (
      <div className="pay-result pay-result--err">
        <h2>{t("checkout.failedTitle")}</h2>
        <p>
          {result.error === "not_configured"
            ? t("checkout.notConfigured")
            : t("checkout.declined")}
        </p>
        <button type="button" className="btn btn--primary" onClick={() => setResult(null)}>
          {t("checkout.tryAgain")}
        </button>
      </div>
    );
  }

  if (!quote && lines.length === 0) {
    return (
      <div className="pay-result">
        <h2>{t("cart.empty")}</h2>
        <Link href="/shop" className="btn btn--primary">{t("cart.back")}</Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <form className="checkout__form" onSubmit={onSubmit}>
        <input type="hidden" name="orderId" value={orderId || ""} />

        <section className="checkout__group">
          <h3>{t("checkout.contactTitle")}</h3>
          <div className="field-row">
            <div className="field">
              <label htmlFor="firstName">{t("checkout.firstName")}</label>
              <input id="firstName" name="firstName" required autoComplete="given-name" defaultValue={quote?.name?.split(" ")[0] || ""} />
            </div>
            <div className="field">
              <label htmlFor="lastName">{t("checkout.lastName")}</label>
              <input id="lastName" name="lastName" required autoComplete="family-name" />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="email">{t("checkout.email")}</label>
              <input id="email" name="email" type="email" required autoComplete="email" defaultValue={quote?.email || ""} />
            </div>
            <div className="field">
              <label htmlFor="phone">{t("checkout.phone")}</label>
              <input id="phone" name="phone" required autoComplete="tel" />
            </div>
          </div>
        </section>

        <section className="checkout__group">
          <h3>{t("checkout.billingTitle")}</h3>
          <div className="field">
            <label htmlFor="address">{t("checkout.address")}</label>
            <input id="address" name="address" required autoComplete="street-address" />
          </div>
          <div className="field">
            <label htmlFor="address2">{t("checkout.address2")}</label>
            <input id="address2" name="address2" autoComplete="address-line2" />
          </div>
          <div className="field-row field-row--3">
            <div className="field">
              <label htmlFor="city">{t("checkout.city")}</label>
              <input id="city" name="city" required autoComplete="address-level2" />
            </div>
            <div className="field">
              <label htmlFor="state">{t("checkout.state")}</label>
              <select id="state" name="state" required defaultValue="" autoComplete="address-level1">
                <option value="">{t("checkout.selectState")}</option>
                {getMexicanStates(lang).map((state) => (
                  <option key={state.value} value={state.value}>{state.label}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="postalCode">{t("checkout.postalCode")}</label>
              <input id="postalCode" name="postalCode" required autoComplete="postal-code" inputMode="numeric" maxLength={5} pattern="[0-9]{1,5}" />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="country">{t("checkout.country")}</label>
              <select id="country" name="country" defaultValue="MX" autoComplete="country">
                {getCountries(lang).map((country) => (
                  <option key={country.value} value={country.value}>{country.label}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="company">{t("checkout.company")}</label>
              <input id="company" name="company" autoComplete="organization" />
            </div>
          </div>
        </section>

        <section className="checkout__group">
          <h3>{t("checkout.paymentTitle")}</h3>
          <div className="field">
            <label htmlFor="number">{t("checkout.cardNumber")}</label>
            <input
              id="number"
              name="number"
              inputMode="numeric"
              placeholder="4242 4242 4242 4242"
              required
              autoComplete="cc-number"
              maxLength={19}
              value={cardNumber}
              onChange={(e) => setCardNumber(groupCardNumber(e.target.value))}
            />
          </div>
          <div className="field">
            <label htmlFor="cardname">{t("checkout.cardName")}</label>
            <input id="cardname" name="name" required autoComplete="cc-name" />
          </div>
          <div className="field-row field-row--3">
            <div className="field">
              <label htmlFor="month">{t("checkout.month")}</label>
              <input id="month" name="month" inputMode="numeric" placeholder="MM" required autoComplete="cc-exp-month" maxLength={2} pattern="[0-9]{2}" />
            </div>
            <div className="field">
              <label htmlFor="year">{t("checkout.year")}</label>
              <input id="year" name="year" inputMode="numeric" placeholder="AA" required autoComplete="cc-exp-year" maxLength={2} pattern="[0-9]{2}" />
            </div>
            <div className="field">
              <label htmlFor="cvv">{t("checkout.cvv")}</label>
              <input id="cvv" name="cvv" type="password" inputMode="numeric" placeholder="123" required autoComplete="cc-csc" minLength={3} maxLength={4} pattern="[0-9]{3,4}" />
            </div>
          </div>
          <p className="secure-note"><Icon name="lock" size={15} /> {t("checkout.secureNote")}</p>
        </section>

        {errorMsg && <p className="form-note form-note--err">{errorMsg}</p>}

        <button type="submit" className="btn btn--primary btn--block btn--lg" disabled={loading}>
          {loading ? t("checkout.processing") : t("checkout.pay", { amount: formatPrice(payable, lang, true) })}
        </button>
        <p className="checkout__terms">{t("checkout.terms")}</p>
      </form>

      <aside className="checkout__summary">
        <h3>{t("checkout.summary")}</h3>
        <div className="sum-items">
          {lines.map((line) => (
            <div className="sum-item" key={line.id}>
              <div className="sum-item__row">
                <span className="sum-item__name">{lineName(line)}</span>
                <span className="sum-item__qty">× {line.qty}</span>
              </div>
              <div className="sum-item__row sum-item__row--price">
                <span className="sum-item__unit">
                  {t("email.unitPrice")}: {formatPrice(line.unitPrice, lang, true)}
                </span>
                <b className="sum-item__amount">{formatPrice(line.lineTotal, lang, true)}</b>
              </div>
            </div>
          ))}
        </div>
        <div className="sum-line"><span>{t("cart.subtotal")}</span><b>{formatPrice(net, lang, true)}</b></div>
        <div className="sum-line"><span>{t("cart.tax")}</span><b>{formatPrice(iva, lang, true)}</b></div>
        <div className="sum-line sum-line--total"><span>{t("cart.total")}</span><b>{formatPrice(payable, lang, true)}</b></div>
        <div className="checkout__paymarks">
          <span>{t("footer.secure")}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/visa.svg" alt="Visa" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/etomin.svg" alt="Etomin" onError={(e) => { e.currentTarget.style.display = "none"; }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mastercard.svg" alt="Mastercard" onError={(e) => { e.currentTarget.style.display = "none"; }} />
        </div>
      </aside>
    </div>
  );
}
