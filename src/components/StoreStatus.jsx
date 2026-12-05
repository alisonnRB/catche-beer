"use client";

import { useEffect, useState } from "react";

export default function StoreStatus() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const update = () =>
      fetch("/api/storeState", { cache: "no-store" })
        .then((res) => res.json())
        .then((data) => setOpen(data.isStoreOpen))
        .catch(() => setOpen(null));
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  if (open === null) return null;

  return (
    <span title="Funcionamento: 7h às 20h30 (horário de São Paulo)" className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted sm:text-sm">
      <span className={`h-2 w-2 rounded-full ${open ? "bg-success" : "bg-danger"}`} />
      {open ? "Aberto" : "Fechado"}
    </span>
  );
}
