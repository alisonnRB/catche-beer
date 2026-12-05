"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/cart";
import { CartIcon, GridIcon, HomeIcon, UserIcon } from "./Icons";

const links = [
  { href: "/", label: "Início", Icon: HomeIcon, active: (p) => p === "/" },
  { href: "/#categorias", label: "Categorias", Icon: GridIcon, active: (p) => p.startsWith("/categoria") },
  { href: "/cart", label: "Carrinho", Icon: CartIcon, active: (p) => p.startsWith("/cart") },
  { href: "/auth/login", label: "Conta", Icon: UserIcon, active: (p) => p.startsWith("/auth") },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav aria-label="Navegação inferior" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden">
      {links.map(({ href, label, Icon, active }) => (
        <Link key={href} href={href} className={`flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold ${active(pathname) ? "text-amber" : "text-muted"}`}>
          <span className="relative">
            <Icon />
            {href === "/cart" && count > 0 && (
              <span className="absolute -right-3 -top-2 min-w-[1.25rem] rounded-full bg-success px-1 text-center text-[0.7rem] leading-5 text-ink">{count}</span>
            )}
          </span>
          {label}
        </Link>
      ))}
    </nav>
  );
}
