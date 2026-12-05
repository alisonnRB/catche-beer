"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth";
import { parsePhone } from "@/lib/phone";
import AuthCard from "@/components/AuthCard";
import Field from "@/components/Field";

export default function Cadastro() {
  const { register } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const phone = parsePhone(data.ddd, data.phone);

    if (!phone) return setError("Informe o DDD (2 dígitos) e o número (8 ou 9 dígitos).");
    if (!data.nome.trim() || !data.endereco.trim() || !data.number.trim()) {
      return setError("Preencha nome, endereço e número.");
    }

    register({
      phone,
      nome: data.nome.trim(),
      endereco: data.endereco.trim(),
      number: data.number.trim(),
      complemento: data.complemento.trim(),
    });
    router.push("/cart");
  };

  return (
    <AuthCard active="cadastro">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-[5rem_1fr] gap-2">
          <Field label="DDD" name="ddd" inputMode="numeric" maxLength={2} placeholder="11" />
          <Field label="Celular" name="phone" inputMode="numeric" maxLength={10} placeholder="900000000" />
        </div>
        <Field label="Nome" name="nome" placeholder="Nome fictício" />
        <Field label="Endereço" name="endereco" placeholder="Rua Exemplo" />
        <div className="grid grid-cols-[6rem_1fr] gap-2">
          <Field label="Número" name="number" />
          <Field label="Complemento (opcional)" name="complemento" />
        </div>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <button type="submit" className="btn-primary">Cadastrar</button>
      </form>
    </AuthCard>
  );
}
