import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getByCategory, getCategory } from "@/data/catalog";
import Catalog from "@/components/Catalog";

export const dynamicParams = false;

export const generateStaticParams = () => categories.map(({ slug }) => ({ tipo: slug }));

export const generateMetadata = ({ params }) => ({ title: getCategory(params.tipo)?.nome });

export default function Category({ params }) {
  const category = getCategory(params.tipo);
  if (!category) notFound();

  return (
    <div className="container-page flex flex-col gap-5 pt-4">
      <nav aria-label="Categorias" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((c) => (
          <Link key={c.slug} href={`/categoria/${c.slug}`} aria-current={c.slug === category.slug ? "page" : undefined} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${c.slug === category.slug ? "border-amber bg-amber text-ink" : "border-line bg-surface hover:bg-raised"}`}>
            {c.nome}
          </Link>
        ))}
      </nav>
      <header>
        <h1 className="section-title">{category.nome}</h1>
        <p className="text-muted">{category.descricao}</p>
      </header>
      <Catalog key={category.slug} products={getByCategory(category.slug)} />
    </div>
  );
}
