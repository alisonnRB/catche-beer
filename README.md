<div align="center">

# 🍺 Catche Beer

**Site de delivery de bebidas com catálogo, busca, carrinho com regras de entrega e checkout com acompanhamento do pedido.**

[![Demo](https://img.shields.io/badge/demo-online-2ea44f?style=for-the-badge&logo=vercel)](https://catche-beer.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

**[🔗 Ver o site no ar](https://catche-beer.vercel.app/)**

</div>

> ⚠️ **Projeto de demonstração.** Nenhum pedido é processado, não há pagamento e nenhum dado sai do navegador.

---

## 🎯 Propósito

Depósitos e adegas de bairro costumam vender por telefone ou WhatsApp, com cardápio desatualizado e sem saber quando a loja está aberta. O **Catche Beer** mostra como seria o site de delivery de uma loja assim: o cliente encontra o que quer em poucos toques, vê se a loja está funcionando agora, entende quanto vai pagar de entrega e acompanha o pedido.

O projeto foi pensado *mobile first*, já que é no celular que esse tipo de compra acontece.

## ✨ Funcionalidades

- **Catálogo** com 12 categorias e produtos fictícios ilustrados em SVG.
- **Busca e ordenação** por nome ou preço.
- **Carrinho** salvo no navegador, com **entrega grátis acima de R$ 150** e **pedido mínimo de R$ 11**.
- **Status da loja em tempo real** (aberta das 7h às 20h30, horário de São Paulo).
- **Checkout simulado** com **acompanhamento da entrega** passo a passo.
- **Conta simulada** (cadastro e login guardados só no `localStorage`), com botão de conta de exemplo.
- **Navegação inferior** no celular e layout responsivo para tablet e desktop.

## 💡 Destaques técnicos

- **Rota de API no próprio Next.js** (`/api/storeState`) com `dynamic = "force-dynamic"`, para o horário de funcionamento ser calculado a cada requisição e não congelado no build.
- **Regras de negócio isoladas** em `src/lib` (preços, horário, telefone), separadas dos componentes e fáceis de testar ou trocar.
- **Estado global com Context API** para carrinho e conta, persistido no `localStorage`.
- **Componentização**: cards, grade de produtos, controle de quantidade, resumo do pedido e rastreio são componentes reutilizáveis.
- **Privacidade por design**: nada é enviado a servidores; a demo deixa isso claro para quem testa.
- **Docker** para rodar o projeto igual em qualquer máquina.

## 🛠️ Stack

| Camada | Tecnologias |
|---|---|
| Front-end | Next.js 14 (App Router), React 18 |
| Estilo | Tailwind CSS 3 |
| Imagens | `sharp` (otimização do Next.js) |
| Infra | Docker, Docker Compose, Vercel |

## 🚀 Como executar

### Com Docker

```bash
docker compose up --build
```

Acesse http://localhost:3000. Para usar outra porta: `PORT=8080 docker compose up --build`.

### Sem Docker (Node.js 18.17+)

```bash
git clone https://github.com/alisonnRB/catche-beer.git
cd catche-beer
npm install
npm run dev
```

## 📁 Estrutura

```
src/
├── app/          # Rotas: início, categorias, carrinho, checkout, conta e API
├── components/   # Componentes de interface
├── context/      # Carrinho e conta simulada
├── data/         # Catálogo (edite catalog.js para adicionar produtos)
└── lib/          # Preços, horário de funcionamento e telefone
```

## ⚖️ Aviso

Marcas citadas pertencem aos seus donos e não há vínculo com elas. Beba com moderação. A venda e o consumo de álcool são proibidos para menores de 18 anos.

## 👤 Autor

Desenvolvido por **Álison De Rozado Batista**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alisonrbatista/)
[![Portfólio](https://img.shields.io/badge/Portf%C3%B3lio-111111?style=flat-square&logo=vercel&logoColor=white)](https://new-portifolio-iota.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/alisonnRB)
