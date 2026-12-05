// Catálogo fictício. Preços em centavos para evitar erros de arredondamento.
// As imagens são ilustrações geradas em SVG (ver components/ProductArt.jsx).

export const categories = [
  { slug: "cervejas", nome: "Cervejas", descricao: "Long necks, latas e garrafas bem geladas", art: { shape: "longneck", liquid: "#3f7d3a", label: "#f4efe2" } },
  { slug: "chopes", nome: "Chopes", descricao: "Direto do barril para a sua casa", art: { shape: "chopp", liquid: "#f2a81d", label: "#fff4d6" } },
  { slug: "vinhos", nome: "Vinhos", descricao: "Tintos, brancos e rosés", art: { shape: "wine", liquid: "#6d1330", label: "#efe6d2" } },
  { slug: "espumantes", nome: "Espumantes", descricao: "Para brindar de verdade (de mentirinha)", art: { shape: "champagne", liquid: "#2f5d46", label: "#e8c872" } },
  { slug: "destilados", nome: "Destilados", descricao: "Whisky, gin, vodka, rum e cachaça", art: { shape: "whisky", liquid: "#a85a17", label: "#1f1b16" } },
  { slug: "licores", nome: "Licores", descricao: "Doces e aromáticos", art: { shape: "liqueur", liquid: "#7a3f1d", label: "#f0dfc0" } },
  { slug: "coqueteis", nome: "Coquetéis", descricao: "Prontos para servir", art: { shape: "martini", liquid: "#e0567a", label: "#9bd35a" } },
  { slug: "sidras", nome: "Sidras", descricao: "Leves, frutadas e refrescantes", art: { shape: "longneck", liquid: "#c98a1b", label: "#b8322a" } },
  { slug: "refrigerantes", nome: "Refrigerantes", descricao: "Clássicos para a família toda", art: { shape: "can", liquid: "#c0262c", label: "#ffffff" } },
  { slug: "sem-alcool", nome: "Águas e energéticos", descricao: "Hidratação, sucos e energia", art: { shape: "pet", liquid: "#4bb3e6", label: "#0d5f8a" } },
  { slug: "acompanhamentos", nome: "Acompanhamentos", descricao: "Gelo, petiscos e carvão", art: { shape: "bag", liquid: "#e3a33b", label: "#7c2d12" } },
  { slug: "combos", nome: "Combos", descricao: "Kits prontos com desconto", art: { shape: "combo", liquid: "#3f7d3a", label: "#f4efe2" } },
];

// [nome, volume, preço, teor alcoólico, descrição, formato, cor, cor do rótulo, extras]
const rows = {
  cervejas: [
    ["Heineken", "330 ml", 749, "5%", "Lager puro malte com amargor equilibrado.", "longneck", "#2f7a3b", "#f4f1e8", { destaque: true }],
    ["Budweiser", "350 ml", 449, "5%", "American lager leve e refrescante.", "can", "#b3202a", "#ffffff"],
    ["Corona Extra", "330 ml", 799, "4,5%", "Suave, ideal com uma fatia de limão.", "longneck", "#e9c95b", "#1d4e89", { precoAntigo: 949 }],
    ["Stella Artois", "330 ml", 699, "5%", "Premium lager de tradição belga.", "longneck", "#4f7a2a", "#d9c389"],
    ["Brahma Duplo Malte", "600 ml", 899, "4,7%", "Encorpada e cremosa.", "bottle", "#6b3a12", "#f2e3b3"],
    ["Colorado Appia", "600 ml", 1690, "5,5%", "Cerveja de trigo com mel de laranjeira.", "bottle", "#7a4a14", "#f0b93a", { selo: "Artesanal" }],
    ["IPA da Casa", "473 ml", 1590, "6,8%", "Lúpulo intenso e notas cítricas.", "can", "#e06a1b", "#13303a", { selo: "Artesanal" }],
    ["Stout Café", "473 ml", 1790, "7%", "Escura, com torra marcante de café.", "can", "#241a16", "#c9a27a", { selo: "Novo" }],
    ["Heineken 0.0", "350 ml", 549, "0%", "O sabor de lager, sem álcool.", "can", "#1f7fb8", "#e9f4fb"],
  ],
  chopes: [
    ["Chopp Pilsen", "1 L", 1890, "4,8%", "O clássico, claro e geladinho.", "chopp", "#f2a81d", "#fff4d6", { destaque: true }],
    ["Chopp de Vinho", "1 L", 2190, "7%", "Adocicado, com uva e leve gás.", "chopp", "#8e2148", "#f6d6e0"],
    ["Chopp Weiss", "1 L", 2490, "5,2%", "Trigo, banana e cravo no aroma.", "chopp", "#e9b949", "#fff8e1"],
    ["Chopp Escuro", "1 L", 2290, "5%", "Malte torrado e final adocicado.", "chopp", "#4a2411", "#e9cfa5"],
    ["Growler IPA", "2 L", 5490, "6,5%", "Para dividir com a turma.", "bottle", "#8a4b10", "#f3a533", { selo: "Artesanal" }],
    ["Barril Pilsen", "5 L", 8990, "4,8%", "Rende cerca de 16 copos.", "keg", "#9aa3ab", "#f2a81d", { precoAntigo: 10990 }],
  ],
  vinhos: [
    ["Cabernet Sauvignon", "750 ml", 4590, "13%", "Tinto seco encorpado, ótimo com carnes.", "wine", "#4c0f24", "#efe6d2", { destaque: true }],
    ["Merlot", "750 ml", 4290, "12,5%", "Tinto macio com notas de ameixa.", "wine", "#6d1330", "#e9d9c3"],
    ["Pinot Noir", "750 ml", 5890, "12,5%", "Leve, elegante e frutado.", "wine", "#8a1f3d", "#f5eee0"],
    ["Malbec Reserva", "750 ml", 6990, "14%", "Intenso, com passagem por carvalho.", "wine", "#38081c", "#c9a24b", { precoAntigo: 8490 }],
    ["Chardonnay", "750 ml", 4990, "12,5%", "Branco cremoso com toque de baunilha.", "wine", "#c9b458", "#fbf7e9"],
    ["Sauvignon Blanc", "750 ml", 4790, "12%", "Branco fresco e cítrico.", "wine", "#a9bd5c", "#f4f8e4"],
    ["Rosé Provence", "750 ml", 5490, "12%", "Seco, delicado e perfumado.", "wine", "#e58b86", "#fff1ee"],
  ],
  espumantes: [
    ["Brut Serra Gaúcha", "750 ml", 5990, "12%", "Seco, com borbulhas finas.", "champagne", "#2f5d46", "#e8c872", { destaque: true }],
    ["Moscatel", "750 ml", 4490, "7,5%", "Doce e muito aromático.", "champagne", "#8aa84a", "#fdf3cf"],
    ["Brut Rosé", "750 ml", 6490, "12%", "Frutas vermelhas e frescor.", "champagne", "#d9737a", "#fbe3d6"],
    ["Prosecco", "750 ml", 7990, "11%", "Italiano leve, ótimo como aperitivo.", "champagne", "#3a4a2a", "#f1ead8"],
  ],
  destilados: [
    ["Whisky Red Label", "1 L", 10990, "40%", "Blend escocês versátil para drinks.", "whisky", "#a85a17", "#a5141c", { destaque: true }],
    ["Vodka Absolut", "750 ml", 8990, "40%", "Neutra e limpa.", "spirit", "#bcd9e8", "#14418b"],
    ["Rum Bacardi", "980 ml", 4990, "37,5%", "Base certeira para um mojito.", "spirit", "#e6dcc0", "#111111"],
    ["Gin London Dry", "750 ml", 7990, "40%", "Zimbro marcante e notas cítricas.", "whisky", "#9fd3c7", "#12443c", { precoAntigo: 9990 }],
    ["Tequila Prata", "750 ml", 11990, "38%", "Agave com final apimentado.", "whisky", "#e8e2c6", "#8a6a1f"],
    ["Cachaça Ouro", "700 ml", 3990, "39%", "Envelhecida em amburana.", "spirit", "#c98a1b", "#1e5631", { selo: "Artesanal" }],
    ["Conhaque VS", "700 ml", 23990, "40%", "Frutas secas e carvalho.", "liqueur", "#8a3b0f", "#d8b765"],
  ],
  licores: [
    ["Amaretto", "700 ml", 9490, "28%", "Amêndoas e caramelo.", "whisky", "#8a3b0f", "#e9d8a6"],
    ["Creme Irlandês", "750 ml", 9990, "17%", "Cremoso, com cacau e whisky.", "liqueur", "#4a2a1a", "#d9c3a0", { destaque: true }],
    ["Triple Sec", "700 ml", 6990, "30%", "Laranja intensa para coquetéis.", "spirit", "#d9741b", "#fdf0d5"],
    ["Licor de Café", "750 ml", 7490, "20%", "Doce, com café torrado.", "liqueur", "#2b150c", "#e0a526"],
    ["Sambuca", "700 ml", 8890, "38%", "Anis marcante.", "spirit", "#dfe8ee", "#1b2a4a"],
    ["Licor de Pequi", "500 ml", 4590, "18%", "Sabor do cerrado.", "liqueur", "#e0a915", "#2f5d27", { selo: "Artesanal" }],
  ],
  coqueteis: [
    ["Caipirinha", "300 ml", 1890, "15%", "Limão, açúcar e cachaça.", "highball", "#cbe38a", "#4f9a2f", { destaque: true }],
    ["Mojito", "300 ml", 2190, "12%", "Rum, hortelã e limão.", "highball", "#bfe6c0", "#2f8f4e"],
    ["Margarita", "200 ml", 2490, "18%", "Tequila com borda de sal.", "martini", "#d6e46a", "#7bbf3a"],
    ["Cosmopolitan", "200 ml", 2490, "18%", "Vodka, cranberry e limão.", "martini", "#e0567a", "#f2a03d"],
    ["Negroni", "200 ml", 2790, "24%", "Gin, vermute e bitter.", "rocks", "#c2331f", "#f08c1a"],
    ["Old Fashioned", "200 ml", 2890, "30%", "Whisky, açúcar e angostura.", "rocks", "#b5651d", "#f0a030"],
    ["Gin Tônica", "300 ml", 2290, "10%", "Com zimbro e rodela de limão.", "highball", "#dcefee", "#a6c93a", { precoAntigo: 2690 }],
  ],
  sidras: [
    ["Sidra de Maçã", "600 ml", 1290, "4,5%", "A tradicional, levemente doce.", "bottle", "#c98a1b", "#b8322a"],
    ["Sidra de Pera", "330 ml", 1190, "4,5%", "Delicada e refrescante.", "longneck", "#c7b83a", "#4f6f1f"],
    ["Sidra de Frutas Vermelhas", "330 ml", 1390, "4%", "Frutada e vibrante.", "longneck", "#a3203f", "#f6c9d0", { selo: "Novo" }],
    ["Sidra Seca", "473 ml", 1490, "6%", "Menos açúcar, mais maçã.", "can", "#6f8f2a", "#f1e7b8"],
  ],
  refrigerantes: [
    ["Coca-Cola", "2 L", 1199, null, "Para acompanhar o almoço.", "pet", "#4a150f", "#c0262c", { destaque: true }],
    ["Guaraná Antarctica", "350 ml", 399, null, "O sabor do Brasil.", "can", "#1f7a3a", "#f4f4ee"],
    ["Fanta Laranja", "350 ml", 399, null, "Doce e cítrica.", "can", "#ef7d00", "#1b4f9c"],
    ["Sprite", "350 ml", 399, null, "Limão sem cafeína.", "can", "#1f9d55", "#e9f56a"],
    ["Pepsi Zero", "350 ml", 379, null, "Sem açúcar.", "can", "#12161c", "#1d63c6"],
    ["Água Tônica", "350 ml", 449, null, "A parceira do gin.", "can", "#d8dde2", "#e0b000"],
  ],
  "sem-alcool": [
    ["Água Mineral", "1,5 L", 449, null, "Sem gás.", "pet", "#8fd0f0", "#1273a8"],
    ["Água com Gás", "500 ml", 349, null, "Borbulhas que refrescam.", "pet", "#a9dbe8", "#0f5c6e"],
    ["Energético", "473 ml", 1090, null, "Para esticar a noite.", "can", "#17233f", "#d7d9de", { destaque: true }],
    ["Suco de Uva Integral", "1 L", 1890, null, "Sem adição de açúcar.", "bottle", "#4b1458", "#eadcf0"],
    ["Isotônico Limão", "500 ml", 699, null, "Reposição pós-rolê.", "pet", "#c3e52f", "#25361a"],
    ["Água de Coco", "1 L", 1490, null, "Natural e gelada.", "pet", "#e8eee2", "#2f7d4a", { selo: "Novo" }],
  ],
  acompanhamentos: [
    ["Gelo em Cubos", "5 kg", 1290, null, "Indispensável para o churrasco.", "bag", "#a8d8f0", "#12618f", { destaque: true }],
    ["Amendoim Torrado", "400 g", 1190, null, "Crocante e salgado.", "bag", "#c98a3b", "#6b2f10"],
    ["Batata Chips", "300 g", 1690, null, "Corte ondulado.", "bag", "#f2c12e", "#b3261e"],
    ["Mix de Castanhas", "250 g", 2490, null, "Seleção para petiscar.", "bag", "#8a5a33", "#f0dfc0"],
    ["Carvão Vegetal", "5 kg", 2990, null, "Fogo alto e duradouro.", "bag", "#3a3a3a", "#e5602a"],
  ],
  combos: [
    ["Combo Churrasco", "12 long necks + gelo 5 kg", 7990, null, "Cerveja e gelo para a galera.", "combo", "#2f7a3b", "#f4f1e8", { precoAntigo: 9990, destaque: true }],
    ["Combo Gin Tônica", "1 gin + 4 tônicas + gelo", 9990, null, "Tudo para montar o drink em casa.", "combo", "#9fd3c7", "#12443c", { precoAntigo: 11990 }],
    ["Combo Festa", "Vodka + 6 energéticos + gelo", 13990, null, "A noite resolvida.", "combo", "#17233f", "#d7d9de", { precoAntigo: 16790 }],
    ["Combo Sem Álcool", "6 refris + 2 águas + petisco", 4990, null, "Para o motorista da rodada.", "combo", "#c0262c", "#ffffff", { precoAntigo: 5990 }],
  ],
};

const slugify = (text) =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const products = Object.entries(rows).flatMap(([categoria, list]) =>
  list.map(([nome, volume, preco, teor, descricao, shape, liquid, label, extras = {}]) => ({
    id: `${categoria}-${slugify(nome)}`,
    categoria,
    nome,
    volume,
    preco,
    teor,
    descricao,
    art: { shape, liquid, label },
    ...extras,
  }))
);

export const getProduct = (id) => products.find((p) => p.id === id);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const getByCategory = (slug) => products.filter((p) => p.categoria === slug);
