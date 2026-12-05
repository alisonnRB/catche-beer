import Link from "next/link";
import { CartIcon } from "./Icons";

export default function EmptyCart() {
  return (
    <div className="panel flex flex-col items-center gap-4 px-6 py-16 text-center">
      <CartIcon className="h-12 w-12 text-muted" />
      <p className="text-muted">Seu carrinho está vazio.</p>
      <Link href="/#catalogo" className="btn-primary">Ver bebidas</Link>
    </div>
  );
}
