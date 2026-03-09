const { getProductById } = require('../data/products');

let cartItems = [];

function getCart() {
  return cartItems;
}

function isCartEmpty() {
  return cartItems.length === 0;
}

function getTotalItems() {
  return cartItems.reduce((acc, item) => acc + item.quantity, 0);
}

function addToCart(productId, quantity = 1) {
  if (quantity <= 0) {
    return { success: false, message: 'A quantidade deve ser maior que zero.' };
  }

  const product = getProductById(productId);
  if (!product) {
    return { success: false, message: 'Produto não encontrado.' };
  }

  const existingItem = cartItems.find((item) => item.product.id === productId);

  if (existingItem) {
    const newQty = existingItem.quantity + quantity;
    if (newQty > product.stock) {
      return {
        success: false,
        message: `Estoque insuficiente. Disponível: ${product.stock} unidades.`,
      };
    }
    existingItem.quantity = newQty;
    existingItem.subtotal = +(existingItem.quantity * product.price).toFixed(2);
    return {
      success: true,
      message: `Quantidade atualizada para ${newQty}x "${product.name}".`,
    };
  }

  if (quantity > product.stock) {
    return {
      success: false,
      message: `Estoque insuficiente. Disponível: ${product.stock} unidades.`,
    };
  }

  cartItems.push({
    product,
    quantity,
    subtotal: +(quantity * product.price).toFixed(2),
  });

  return {
    success: true,
    message: `"${product.name}" adicionado ao carrinho! (${quantity}x)`,
  };
}

function removeFromCart(productId) {
  const index = cartItems.findIndex((item) => item.product.id === productId);
  if (index === -1) {
    return { success: false, message: 'Item não encontrado no carrinho.' };
  }
  const removed = cartItems.splice(index, 1)[0];
  return {
    success: true,
    message: `"${removed.product.name}" removido do carrinho.`,
  };
}

function updateQuantity(productId, quantity) {
  if (quantity < 0) {
    return { success: false, message: 'Quantidade inválida.' };
  }

  if (quantity === 0) {
    return removeFromCart(productId);
  }

  const item = cartItems.find((i) => i.product.id === productId);
  if (!item) {
    return { success: false, message: 'Item não encontrado no carrinho.' };
  }

  if (quantity > item.product.stock) {
    return {
      success: false,
      message: `Estoque insuficiente. Disponível: ${item.product.stock} unidades.`,
    };
  }

  item.quantity = quantity;
  item.subtotal = +(quantity * item.product.price).toFixed(2);

  return {
    success: true,
    message: `Quantidade de "${item.product.name}" atualizada para ${quantity}.`,
  };
}

function clearCart() {
  cartItems = [];
  return { success: true, message: 'Carrinho esvaziado com sucesso.' };
}

const FREE_SHIPPING_THRESHOLD = 100;
const SHIPPING_COST = 15.9;
const DISCOUNT_RATE = 0.05;

function getCartSummary() {
  const subtotal = +cartItems
    .reduce((acc, item) => acc + item.subtotal, 0)
    .toFixed(2);

  const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = freeShipping ? 0 : SHIPPING_COST;

  const discount =
    subtotal >= 200 ? +(subtotal * DISCOUNT_RATE).toFixed(2) : 0;

  const total = +(subtotal + shipping - discount).toFixed(2);

  return { subtotal, shipping, discount, total, freeShipping };
}

module.exports = {
  getCart,
  isCartEmpty,
  getTotalItems,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCartSummary,
};
