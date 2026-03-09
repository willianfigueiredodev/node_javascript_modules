const products = [
  {
    id: 1,
    name: 'Fone de Ouvido Bluetooth TWS',
    category: 'Eletrônicos',
    price: 89.9,
    rating: 4.8,
    sold: 15243,
    stock: 120,
  },
  {
    id: 2,
    name: 'Camiseta Oversized Streetwear',
    category: 'Moda',
    price: 49.9,
    rating: 4.6,
    sold: 8752,
    stock: 200,
  },
  {
    id: 3,
    name: 'Smartwatch Fitness Band Pro',
    category: 'Eletrônicos',
    price: 199.9,
    rating: 4.7,
    sold: 5320,
    stock: 55,
  },
  {
    id: 4,
    name: 'Luminária LED de Mesa Dobrável',
    category: 'Casa & Decoração',
    price: 64.9,
    rating: 4.5,
    sold: 3210,
    stock: 88,
  },
  {
    id: 5,
    name: 'Mochila Impermeável 30L',
    category: 'Acessórios',
    price: 129.9,
    rating: 4.9,
    sold: 21050,
    stock: 75,
  },
  {
    id: 6,
    name: 'Kit Skincare Coreano (3 itens)',
    category: 'Beleza & Saúde',
    price: 79.9,
    rating: 4.8,
    sold: 9900,
    stock: 143,
  },
  {
    id: 7,
    name: 'Suporte Articulado para Monitor',
    category: 'Eletrônicos',
    price: 109.9,
    rating: 4.6,
    sold: 4400,
    stock: 60,
  },
  {
    id: 8,
    name: 'Tênis Casual Unissex Slip-On',
    category: 'Moda',
    price: 159.9,
    rating: 4.7,
    sold: 11200,
    stock: 90,
  },
  {
    id: 9,
    name: 'Garrafa Térmica Inox 1L',
    category: 'Casa & Decoração',
    price: 44.9,
    rating: 4.5,
    sold: 7800,
    stock: 250,
  },
  {
    id: 10,
    name: 'Mouse Gamer RGB Sem Fio',
    category: 'Eletrônicos',
    price: 249.9,
    rating: 4.9,
    sold: 3650,
    stock: 40,
  },
];

function getAllProducts() {
  return products;
}

function getProductById(id) {
  return products.find((p) => p.id === id) || null;
}

function getProductsByCategory(category) {
  return products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

function getCategories() {
  return [...new Set(products.map((p) => p.category))];
}

module.exports = {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  getCategories,
};
