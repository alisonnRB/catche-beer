"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";

const tabs = [
  { id: "login", href: "/auth/login", label: "Entrar" },
  { id: "cadastro", href: "/auth/cadastro", label: "Criar conta" },
];

export default function AuthCard({ active, children }) {
  const { user, logout, loginDemo } = useAuth();
  const router = useRouter();

  return (
    <div className="container-page flex max-w-lg flex-col gap-4 pt-8">
      <div className="panel flex flex-col gap-5 p-5 sm:p-7">
        {user ? (
          <>
            <h1 className="section-title">Olá, {user.nome}</h1>
            <p className="text-muted">
              Telefone: {user.phone}
              <br />
              Endereço: {user.endereco}, {user.number} {user.complemento}
            </p>
            <Link href="/cart" className="btn-primary">Ir para o carrinho</Link>
            <button type="button" className="btn-ghost" onClick={logout}>Sair</button>
          </>
        ) : (
          <>
            <h1 className="sr-only">{tabs.find((t) => t.id === active).label}</h1>
            <nav className="grid grid-cols-2 gap-1 rounded-xl bg-ink p-1">
              {tabs.map((tab) => (
                <Link key={tab.id} href={tab.href} aria-current={tab.id === active ? "page" : undefined} className={`rounded-lg py-2 text-center font-semibold ${tab.id === active ? "bg-raised text-amber" : "text-muted"}`}>
                  {tab.label}
                </Link>
              ))}
            </nav>
            {children}
            <button type="button" className="btn-ghost" onClick={() => { loginDemo(); router.push("/cart"); }}>
              Entrar com conta de exemplo
            </button>
          </>
        )}
      </div>
      <p className="text-center text-sm text-muted">
        Conta simulada: os dados ficam só neste navegador, sem criptografia. Use informações inventadas.
      </p>
    </div>
  );
}
