"use client";

import { useState } from "react";
import ProductGrid from "./ProductGrid";
import { SearchIcon } from "./Icons";

const PAGE = 20;

const normalize = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const sorters = {
  padrao: null,
  menor: (a, b) => a.preco - b.preco,
  maior: (a, b) => b.preco - a.preco,
  nome: (a, b) => a.nome.localeCompare(b.nome, "pt-BR"),
};

export default function Catalog({ products }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("padrao");
  const [limit, setLimit] = useState(PAGE);

  let list = products.filter((p) => normalize(`${p.nome} ${p.descricao} ${p.categoria}`).includes(normalize(query.trim())));
  if (sorters[sort]) list = [...list].sort(sorters[sort]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Buscar bebida</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(PAGE); }} placeholder="Buscar bebida, petisco ou combo" className="field pl-10" />
        </label>
        <label>
          <span className="sr-only">Ordenar por</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="field sm:w-52">
            <option value="padrao">Ordem padrão</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </label>
      </div>

      {list.length ? (
        <ProductGrid products={list.slice(0, limit)} />
      ) : (
        <p className="panel p-8 text-center text-muted">Nada encontrado para “{query}”.</p>
      )}

      {list.length > limit && (
        <button type="button" className="btn-ghost self-center" onClick={() => setLimit(limit + PAGE)}>
          Ver mais ({list.length - limit})
        </button>
      )}
    </div>
  );
}
