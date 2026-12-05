import Image from "next/image";
import Link from "next/link";
import capa from "@/assets/capa.jpg";
import { categories, products } from "@/data/catalog";
import ProductArt from "@/components/ProductArt";
import ProductGrid from "@/components/ProductGrid";
import Catalog from "@/components/Catalog";

export default function Home() {
  const highlights = products.filter((p) => p.destaque && p.categoria !== "combos").slice(0, 10);
  const offers = products.filter((p) => p.precoAntigo).slice(0, 10);

  return (
    <div className="container-page flex flex-col gap-12 pt-6">
      <section className="panel grid overflow-hidden md:grid-cols-2">
        <div className="order-2 flex flex-col items-start justify-center gap-5 p-6 sm:p-10 md:order-1">
          <p className="text-sm font-bold uppercase tracking-widest text-amber">Delivery de bebidas · demo</p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Bebida gelada para aproveitar o dia da melhor maneira
          </h1>
          <p className="text-muted">Monte o carrinho e simule o pedido do início ao fim. Entrega grátis acima de R$ 150 (também de mentirinha).</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="#catalogo" className="btn-primary">Ver catálogo</Link>
            <Link href="/categoria/combos" className="btn-ghost">Ver combos</Link>
          </div>
        </div>
        <div className="relative order-1 h-52 sm:h-72 md:order-2 md:h-[28rem]">
          <Image src={capa} alt="Três copos de cerveja sobre uma mesa de madeira, com barris ao fundo" fill priority placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_75%]" />
        </div>
      </section>

      <section id="categorias" aria-labelledby="t-categorias">
        <h2 id="t-categorias" className="section-title mb-4">Categorias</h2>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/categoria/${c.slug}`} className="panel flex h-full flex-col items-center gap-2 p-3 text-center text-xs font-semibold transition-colors hover:border-amber sm:text-sm">
                <ProductArt art={c.art} className="h-16 sm:h-20" />
                {c.nome}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="ofertas" aria-labelledby="t-ofertas">
        <h2 id="t-ofertas" className="section-title mb-4">Ofertas do dia</h2>
        <ProductGrid products={offers} />
      </section>

      <section id="destaques" aria-labelledby="t-destaques">
        <h2 id="t-destaques" className="section-title mb-4">Mais pedidos</h2>
        <ProductGrid products={highlights} />
      </section>

      <section id="catalogo" aria-labelledby="t-catalogo">
        <h2 id="t-catalogo" className="section-title mb-4">Todo o catálogo</h2>
        <Catalog products={products} />
      </section>
    </div>
  );
}
