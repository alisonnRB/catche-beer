"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/data/catalog";

const KEY = "cb:cart";
const MAX = 99;
const CartContext = createContext(null);

function load() {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY)) || {};
    return Object.fromEntries(
      Object.entries(stored).filter(([id, qty]) => getProduct(id) && Number.isInteger(qty) && qty > 0)
    );
  } catch {
    return {};
  }
}

export function CartProvider({ children }) {
  const [quantities, setQuantities] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setQuantities(load());
    setReady(true);
    const sync = (e) => e.key === KEY && setQuantities(load());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(quantities));
  }, [quantities, ready]);

  const setQuantity = useCallback((id, next) => {
    setQuantities((prev) => {
      const qty = Math.min(MAX, Math.max(0, typeof next === "function" ? next(prev[id] || 0) : next));
      const copy = { ...prev, [id]: qty };
      if (!qty) delete copy[id];
      return copy;
    });
  }, []);

  const clear = useCallback(() => setQuantities({}), []);

  const value = useMemo(() => {
    const items = Object.entries(quantities).map(([id, quantity]) => ({ ...getProduct(id), quantity }));
    return {
      ready,
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce((sum, i) => sum + i.preco * i.quantity, 0),
      add: (id) => setQuantity(id, (q) => q + 1),
      decrease: (id) => setQuantity(id, (q) => q - 1),
      remove: (id) => setQuantity(id, 0),
      clear,
    };
  }, [quantities, ready, setQuantity, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
