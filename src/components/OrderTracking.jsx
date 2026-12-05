"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { CheckIcon } from "./Icons";

const steps = ["Pedido recebido", "Separando as bebidas", "Saiu para entrega", "Entregue"];

export default function OrderTracking({ order }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= steps.length - 1) return;
    const id = setTimeout(() => setStep(step + 1), 3000);
    return () => clearTimeout(id);
  }, [step]);

  return (
    <div className="container-page flex max-w-2xl flex-col gap-5 pt-6">
      <div className="panel flex flex-col gap-5 p-5 sm:p-8">
        <header>
          <p className="text-sm font-bold uppercase tracking-widest text-amber">{order.code}</p>
          <h1 className="section-title">Simulação concluída</h1>
          <p className="mt-1 text-muted">Nenhum pedido real foi feito, nada foi cobrado e nada será entregue.</p>
        </header>

        <ol className="flex flex-col gap-3" aria-live="polite">
          {steps.map((label, i) => (
            <li key={label} className={`flex items-center gap-3 ${i <= step ? "" : "text-muted"}`}>
              <span className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm ${i <= step ? "border-success bg-success text-ink" : "border-line"}`}>
                {i <= step ? <CheckIcon className="h-5 w-5" /> : i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>

        <ul className="flex flex-col gap-1 border-t border-line pt-4 text-sm">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between gap-3">
              <span>{item.quantity}× {item.nome}</span>
              <span className="shrink-0 text-muted">{formatPrice(item.preco * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <div className="border-t border-line pt-4 text-sm text-muted">
          <p>Entrega fictícia em: {order.address}</p>
          <p>Pagamento fictício: {order.payment}</p>
          <p className="mt-2 text-xl font-bold text-amber">Total: {formatPrice(order.total)}</p>
        </div>

        <Link href="/" className="btn-primary">Voltar ao início</Link>
      </div>
    </div>
  );
}
