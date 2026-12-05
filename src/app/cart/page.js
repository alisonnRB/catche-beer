"use client";

import Link from "next/link";
import { useCart } from "@/context/cart";
import { MIN_ORDER, formatPrice } from "@/lib/format";
import ProductArt from "@/components/ProductArt";
import QuantityControl from "@/components/QuantityControl";
import OrderSummary from "@/components/OrderSummary";
import EmptyCart from "@/components/EmptyCart";
import { TrashIcon } from "@/components/Icons";

export default function Cart() {
  const { ready, items, subtotal, remove } = useCart();
  const belowMinimum = subtotal < MIN_ORDER;

  return (
    <div className="container-page flex flex-col gap-5 pt-6">
      <h1 className="section-title">Carrinho</h1>

      {!ready ? (
        <p className="text-muted">Carregando…</p>
      ) : !items.length ? (
        <EmptyCart />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
          <ul className="flex flex-col gap-3">
            {items.map((item) => (
              <li key={item.id} className="panel flex gap-3 p-3 sm:gap-5 sm:p-4">
                <ProductArt art={item.art} className="h-24 w-16 shrink-0 self-center sm:h-28 sm:w-20" />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-semibold sm:text-lg">{item.nome}</h2>
                      <p className="text-sm text-muted">{item.volume} · {formatPrice(item.preco)} un.</p>
                    </div>
                    <button type="button" onClick={() => remove(item.id)} aria-label={`Remover ${item.nome}`} className="-m-1 rounded-lg p-2 text-muted hover:text-danger">
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <QuantityControl id={item.id} name={item.nome} quantity={item.quantity} />
                    <p className="text-lg font-bold text-amber">{formatPrice(item.preco * item.quantity)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <OrderSummary>
            {belowMinimum && <p className="text-sm text-danger">Pedido mínimo de {formatPrice(MIN_ORDER)}.</p>}
            {belowMinimum ? (
              <button type="button" className="btn-primary" disabled>Simular pedido</button>
            ) : (
              <Link href="/cart/deal" className="btn-primary">Simular pedido</Link>
            )}
            <Link href="/" className="btn-ghost">Continuar comprando</Link>
          </OrderSummary>
        </div>
      )}
    </div>
  );
}
