"use client";

import { useCart } from "@/context/cart";
import { formatPrice } from "@/lib/format";
import ProductArt from "./ProductArt";
import QuantityControl from "./QuantityControl";

export default function ProductCard({ product }) {
  const { items, add } = useCart();
  const quantity = items.find((i) => i.id === product.id)?.quantity || 0;
  const discount = product.precoAntigo && Math.round((1 - product.preco / product.precoAntigo) * 100);

  return (
    <article className="panel group relative flex flex-col overflow-hidden">
      <div className="relative flex justify-center bg-gradient-to-b from-raised to-surface p-3">
        <ProductArt art={product.art} title={`Ilustração de ${product.nome}`} className="h-32 transition-transform group-hover:scale-105 sm:h-40" />
        {discount ? (
          <span className="absolute left-2 top-2 rounded-lg bg-success px-2 py-0.5 text-xs font-bold text-ink">-{discount}%</span>
        ) : product.selo ? (
          <span className="absolute left-2 top-2 rounded-lg bg-amber px-2 py-0.5 text-xs font-bold text-ink">{product.selo}</span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <h3 className="font-semibold leading-tight sm:text-lg">{product.nome}</h3>
        <p className="text-xs text-muted sm:text-sm">
          {product.volume}
          {product.teor && ` · ${product.teor} álc.`}
        </p>
        <p className="line-clamp-2 text-xs text-muted sm:text-sm">{product.descricao}</p>

        <div className="mt-auto pt-2">
          {product.precoAntigo && <p className="text-xs text-muted line-through">{formatPrice(product.precoAntigo)}</p>}
          <p className="mb-2 text-lg font-bold text-amber sm:text-xl">{formatPrice(product.preco)}</p>
          {quantity ? (
            <QuantityControl id={product.id} name={product.nome} quantity={quantity} className="w-full justify-between" />
          ) : (
            <button type="button" className="btn-primary w-full" onClick={() => add(product.id)} aria-label={`Adicionar ${product.nome} ao carrinho`}>
              Adicionar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
