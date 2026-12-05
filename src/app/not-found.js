import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="section-title">Página não encontrada</h1>
      <p className="text-muted">Essa garrafa não está na nossa adega.</p>
      <Link href="/" className="btn-primary">Voltar ao início</Link>
    </div>
  );
}
