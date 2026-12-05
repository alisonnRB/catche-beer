# 🍺 Catche Beer

**Catche Beer** é uma **demonstração** de um site de delivery de bebidas. Nenhum pedido é processado, não há pagamento e nada é enviado para fora do navegador.

![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000?logo=vercel)
![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css)

## 🚀 Demonstração

Acesse o site em produção: [https://catche-beer.vercel.app/](https://catche-beer.vercel.app/)

## ✨ Funcionalidades

- **Catálogo:** 12 categorias com produtos fictícios em preço e descrição, ilustrados em SVG.
- **Busca e ordenação** por nome ou preço.
- **Carrinho** salvo no navegador, com entrega grátis acima de R$ 150 e pedido mínimo de R$ 11.
- **Checkout simulado** com acompanhamento de entrega de mentirinha.
- **Conta simulada** guardada apenas no `localStorage` (há um botão de conta de exemplo).
- **Status da loja** (7h às 20h30, horário de São Paulo).
- **Layout responsivo** para celular, tablet e desktop.

## 🛠️ Tecnologias

Next.js 14 (App Router), React 18, Tailwind CSS 3 e Docker.

## 🐳 Rodando com Docker

```bash
docker compose up --build
```

Acesse http://localhost:3000. Para usar outra porta: `PORT=8080 docker compose up --build`.

## 💻 Rodando sem Docker

Requer Node.js 18.17 ou superior.

```bash
git clone https://github.com/alisonnRB/catche-beer.git
cd catche-beer
npm install
npm run dev
```

## 📦 Estrutura

```
src/
├── app/          # rotas (início, categorias, carrinho, conta, API)
├── components/   # componentes de interface
├── context/      # carrinho e conta simulada
├── data/         # catálogo
└── lib/          # preços, horário e telefone
```

Para adicionar produtos, edite `src/data/catalog.js`.

## ⚠️ Aviso

Marcas citadas pertencem aos seus donos e não há vínculo com elas. Beba com moderação. Venda e consumo de álcool são proibidos para menores de 18 anos.
