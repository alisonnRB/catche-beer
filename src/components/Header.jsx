"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/cart";
import { useAuth } from "@/context/auth";
import StoreStatus from "./StoreStatus";
import { CartIcon, UserIcon } from "./Icons";

export default function Header() {
  const { count } = useCart();
  const { user } = useAuth();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/90 backdrop-blur">
      <p className="bg-amber px-4 py-1 text-center text-xs font-semibold text-ink sm:text-sm">
        Site de demonstração: nenhum pedido é feito e nada é cobrado.
      </p>
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link href="/" className="whitespace-nowrap text-lg font-extrabold tracking-tight sm:text-2xl">
            CATCHE <span className="text-amber">BEER</span>
          </Link>
          <StoreStatus />
        </div>

        <nav aria-label="Principal" className="hidden items-center gap-2 lg:flex">
          <Link href="/#categorias" className="btn hover:bg-raised">Categorias</Link>
          <Link href="/categoria/combos" className="btn hover:bg-raised">Combos</Link>
          <Link href="/auth/login" className="btn hover:bg-raised">
            <UserIcon className="h-5 w-5" />
            <span className="max-w-[10rem] truncate">{user ? user.nome.split(" ")[0] : "Entrar"}</span>
          </Link>
          <Link href="/cart" className={pathname === "/cart" ? "btn-primary" : "btn-ghost"}>
            <CartIcon className="h-5 w-5" />
            Carrinho
            {count > 0 && <span className="rounded-full bg-success px-2 text-sm text-ink">{count}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}
