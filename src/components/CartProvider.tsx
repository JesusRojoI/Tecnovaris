"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  CUSTOM_PRODUCT_ID,
  isValidCustomAmount,
  products,
  type Product,
} from "@/lib/products";

export interface CartItem {
  id: number;
  qty: number;
  /** Precio elegido por el usuario para el servicio personalizado. */
  price?: number;
}

export interface CartLine extends CartItem {
  product: Product;
  unitPrice: number;
  lineTotal: number;
}

interface CartContextValue {
  items: CartItem[];
  lines: CartLine[];
  count: number;
  subtotal: number;
  tax: number;
  total: number;
  add: (id: number, qty?: number) => void;
  addCustom: (amount: number) => void;
  remove: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "tecnovaris-cart";
const VAT_RATE = 0.16;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(
            parsed
              .filter((i) => products.some((p) => p.id === i?.id))
              .map((i): CartItem | null => {
                const id = Number(i.id);
                const qty = Math.max(1, Number(i.qty) || 1);
                if (id === CUSTOM_PRODUCT_ID) {
                  const price = Number(i.price);
                  return isValidCustomAmount(price) ? { id, qty: 1, price } : null;
                }
                return { id, qty };
              })
              .filter((i): i is CartItem => i !== null)
          );
        }
      }
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const add = useCallback((id: number, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      if (found) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id, qty }];
    });
  }, []);

  const addCustom = useCallback((amount: number) => {
    if (!isValidCustomAmount(amount)) return;
    setItems((prev) => [
      ...prev.filter((i) => i.id !== CUSTOM_PRODUCT_ID),
      { id: CUSTOM_PRODUCT_ID, qty: 1, price: amount },
    ]);
  }, []);

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const lines = useMemo<CartLine[]>(
    () =>
      items.flatMap((item) => {
        const product = products.find((p) => p.id === item.id);
        if (!product) return [];
        const unitPrice = item.price ?? product.price;
        return [{ ...item, product, unitPrice, lineTotal: unitPrice * item.qty }];
      }),
    [items]
  );

  const subtotal = useMemo(() => lines.reduce((sum, l) => sum + l.lineTotal, 0), [lines]);
  const tax = useMemo(() => Math.round(subtotal * VAT_RATE * 100) / 100, [subtotal]);
  const total = useMemo(() => Math.round((subtotal + tax) * 100) / 100, [subtotal, tax]);
  const count = useMemo(() => items.reduce((sum, i) => sum + i.qty, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({ items, lines, count, subtotal, tax, total, add, addCustom, remove, setQty, clear }),
    [items, lines, count, subtotal, tax, total, add, addCustom, remove, setQty, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
