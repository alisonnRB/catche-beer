"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";
import { parsePhone } from "@/lib/phone";
import AuthCard from "@/components/AuthCard";
import Field from "@/components/Field";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const phone = parsePhone(data.get("ddd"), data.get("phone"));

    if (!phone) return setError("Informe o DDD (2 dígitos) e o número (8 ou 9 dígitos).");
    if (!login(phone)) return setError("Telefone não cadastrado neste navegador.");
    router.push("/cart");
  };

  return (
    <AuthCard active="login">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-[5rem_1fr] gap-2">
          <Field label="DDD" name="ddd" inputMode="numeric" maxLength={2} placeholder="11" />
          <Field label="Celular" name="phone" inputMode="numeric" maxLength={10} placeholder="900000000" />
        </div>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <button type="submit" className="btn-primary">Entrar</button>
      </form>
    </AuthCard>
  );
}
