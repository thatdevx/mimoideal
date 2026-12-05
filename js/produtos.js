const PRODUTOS = [
  {
    nome: "MiniBag",
    categoria: "Bolsas",
    preco: 59.9,
    imagem: "imgs/MiniBag-17x12.jpg",
    descricao:
      "Ideal para celular e acessórios. Compacta e prática. Tamanho: 17 x 12 cm",
    cores: ["Rosê", "Bege", "Preto"],
    tamanhos: [],
  },
  {
    nome: "Midibag",
    categoria: "Bolsas",
    preco: 49.9,
    imagem: "imgs/MidiBag1-pochete-28x15.jpg",
    descricao:
      "(estilo pochete) Ideal para: Carteira, maquiagens, itens do dia a dia e celular. 28 x 15 cm. Material: Fio Barbante",
    cores: ["Cru", "Rosê", "Cinza"],
    tamanhos: [],
  },
  {
    nome: "Porta Jóias",
    categoria: "Organizadores",
    preco: 90.0,
    imagem: "imgs/inst-portajóias.jpg",
    descricao: "Organize suas jóias com estilo e praticidade.",
    cores: ["Cru", "Rosê", "Cinza"],
    tamanhos: ["P", "M", "G"],
  },
  {
    nome: "Headpiece",
    categoria: "Acessorios",
    preco: 35.0,
    imagem: "imgs/headpiece.jpg",
    descricao:
      "Um acessório para trazer estilo, personalidade e identidade ao seu visual. Toque artesanal e exclusivo.",
    cores: ["Verde Musgo", "Natural", "Preto"],
    tamanhos: ["P", "M"],
  },
  {
    nome: "Tiara",
    categoria: "Acessorios",
    preco: 25.0,
    imagem: "imgs/Kit_Tiara_bolsinha.jpg",
    descricao:
      "Minimalista, elegante e versátil. Um toque delicado ao seu look. Medidas: 45x3 cm",
    cores: ["Verde Musgo", "Natural", "Preto"],
    tamanhos: [],
  },
  {
    nome: "Kit Escritório",
    categoria: "Organizadores",
    preco: 49.9,
    imagem: "imgs/Kitescritorio1.jpg",
    descricao:
      "Kit completo para organizar sua mesa de trabalho com charme e funcionalidade.",
    cores: ["Cru", "Rosê", "Cinza"],
    tamanhos: [],
  },
  {
    nome: "Chaveiro Coração",
    categoria: "Chaveiros",
    preco: 8.0,
    imagem: "imgs/chaveiros3coraçao.jpg",
    descricao:
      "Chaveiro artesanal em formato de coração. Medidas: Aproximadamente 5 cm.",
    cores: ["Rosa", "Vermelho", "Lilás"],
    tamanhos: [],
  },
  {
    nome: "Chaveiro Flor",
    categoria: "Chaveiros",
    preco: 8.0,
    imagem: "imgs/chaveiro4flor.jpg",
    descricao:
      "Delicado chaveiro em formato de flor. Medidas: Aproximadamente 5 cm.",
    cores: ["Amarelo", "Branco", "Rosa"],
    tamanhos: [],
  },
].map((p, i) => ({ ...p, id: i + 1 }));
