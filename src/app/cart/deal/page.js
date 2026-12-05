"use client";

// Checkout 100% simulado: nenhum dado sai do navegador e não existe pagamento.
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/cart";
import { useAuth } from "@/context/auth";
import { MIN_ORDER, formatPrice } from "@/lib/format";
import OrderSummary, { useTotals } from "@/components/OrderSummary";
import OrderTracking from "@/components/OrderTracking";
import EmptyCart from "@/components/EmptyCart";

const payments = ["Pix", "Cartão de crédito", "Cartão de débito", "Dinheiro"];

export default function Deal() {
  const { ready, items, subtotal, clear } = useCart();
  const { user } = useAuth();
  const { total } = useTotals();
  const [typed, setTyped] = useState(null);
  const [payment, setPayment] = useState(payments[0]);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  // Enquanto nada for digitado, usa o endereço da conta demo (se houver).
  const address = typed ?? (user ? `${user.endereco}, ${user.number}` : "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) return setError("Informe um endereço (pode ser inventado).");

    setOrder({
      code: `DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      address: address.trim(),
      payment,
      total,
      items,
    });
    clear();
    window.scrollTo({ top: 0 });
  };

  if (order) return <OrderTracking order={order} />;

  return (
    <div className="container-page flex flex-col gap-5 pt-6">
      <h1 className="section-title">Finalizar pedido simulado</h1>

      {!ready ? (
        <p className="text-muted">Carregando…</p>
      ) : !items.length || subtotal < MIN_ORDER ? (
        items.length ? (
          <p className="panel p-6">Pedido mínimo de {formatPrice(MIN_ORDER)}. <Link href="/cart" className="text-amber underline">Voltar ao carrinho</Link></p>
        ) : (
          <EmptyCart />
        )
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
          <form onSubmit={handleSubmit} noValidate className="panel flex flex-col gap-5 p-5 sm:p-6">
            <p className="rounded-xl border border-amber/50 bg-amber/10 p-3 text-sm">
              Isto é uma simulação. Não informe dados reais: nenhum pagamento é pedido e nada é enviado.
            </p>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-muted">Endereço de entrega</span>
              <input className="field" value={address} onChange={(e) => { setTyped(e.target.value); setError(""); }} placeholder="Rua Exemplo, 123" aria-invalid={!!error} autoComplete="off" />
              {error && <span role="alert" className="text-sm text-danger">{error}</span>}
            </label>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-muted">Forma de pagamento (fictícia)</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {payments.map((p) => (
                  <label key={p} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${payment === p ? "border-amber bg-amber/10" : "border-line"}`}>
                    <input type="radio" name="payment" checked={payment === p} onChange={() => setPayment(p)} className="accent-amber" />
                    {p}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Link href="/cart" className="btn-ghost">Voltar ao carrinho</Link>
              <button type="submit" className="btn-primary">Confirmar simulação</button>
            </div>
          </form>

          <OrderSummary />
        </div>
      )}
    </div>
  );
}
