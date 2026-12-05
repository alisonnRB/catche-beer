"use client";

import { useCart } from "@/context/cart";

export default function QuantityControl({ id, name, quantity, className = "" }) {
  const { add, decrease } = useCart();
  const button = "h-11 w-11 shrink-0 text-xl font-bold hover:bg-line";

  return (
    <div className={`inline-flex items-center overflow-hidden rounded-xl border border-line bg-raised ${className}`}>
      <button type="button" className={button} onClick={() => decrease(id)} aria-label={`Diminuir quantidade de ${name}`}>−</button>
      <span className="min-w-[2rem] text-center font-semibold" aria-live="polite">{quantity}</span>
      <button type="button" className={button} onClick={() => add(id)} aria-label={`Aumentar quantidade de ${name}`}>+</button>
    </div>
  );
}
