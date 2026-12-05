"use client";

import { useCart } from "@/context/cart";
import { DELIVERY_FEE, FREE_DELIVERY_FROM, formatPrice } from "@/lib/format";

export const useTotals = () => {
  const { subtotal } = useCart();
  const delivery = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
};

export default function OrderSummary({ children }) {
  const { subtotal, delivery, total } = useTotals();

  return (
    <aside className="panel flex h-fit flex-col gap-3 p-5 lg:sticky lg:top-28">
      <h2 className="text-xl font-bold">Resumo</h2>
      <dl className="flex flex-col gap-2">
        <div className="flex justify-between text-muted"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
        <div className="flex justify-between text-muted"><dt>Entrega</dt><dd>{delivery ? formatPrice(delivery) : "Grátis"}</dd></div>
        <div className="flex justify-between border-t border-line pt-3 text-xl font-bold"><dt>Total</dt><dd className="text-amber">{formatPrice(total)}</dd></div>
      </dl>
      {delivery > 0 && <p className="text-sm text-muted">Faltam {formatPrice(FREE_DELIVERY_FROM - subtotal)} para entrega grátis.</p>}
      {children}
    </aside>
  );
}
