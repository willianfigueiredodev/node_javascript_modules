const readline = require('readline');
const chalk = require('chalk');

const cart    = require('./cart');
const display = require('./display');
const {
  getAllProducts,
  getProductById,
  getProductsByCategory,
  getCategories,
} = require('../data/products');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

async function pause() {
  await ask('\n  Pressione Enter para continuar...');
}

async function menuProducts() {
  let running = true;

  while (running) {
    display.showBanner();
    display.showProducts(getAllProducts());

    console.log('  O que deseja fazer?');
    console.log('  [1] Adicionar produto ao carrinho');
    console.log('  [2] Filtrar por categoria');
    console.log('  [0] Voltar ao menu principal');
    console.log();

    const option = await ask('  Digite a opção: ');

    switch (option) {
      case '1':
        await actionAddProduct(getAllProducts());
        break;

      case '2':
        await menuByCategory();
        break;

      case '0':
        running = false;
        break;

      default:
        display.showError('Opção inválida.');
        await pause();
    }
  }
}

async function menuByCategory() {
  display.showBanner();
  const categories = getCategories();

  console.log(chalk.hex('#EE4D2D').bold('  📂 CATEGORIAS'));
  display.divider();
  categories.forEach((cat, i) => {
    console.log(`  [${i + 1}] ${cat}`);
  });
  console.log('  [0] Cancelar');
  console.log();

  const input = await ask('  Escolha uma categoria: ');
  const idx = parseInt(input, 10);

  if (isNaN(idx) || idx === 0) return;
  if (idx < 1 || idx > categories.length) {
    display.showError('Categoria inválida.');
    await pause();
    return;
  }

  const selectedCat = categories[idx - 1];
  const filtered = getProductsByCategory(selectedCat);

  display.showBanner();
  display.showProducts(filtered);

  await actionAddProduct(filtered);
}

async function actionAddProduct(productList) {
  const idInput = await ask('  Digite o ID do produto (0 para cancelar): ');
  const productId = parseInt(idInput, 10);

  if (isNaN(productId) || productId === 0) return;

  const product = getProductById(productId);
  const validInList = productList.some((p) => p.id === productId);

  if (!product || !validInList) {
    display.showError('Produto não encontrado nesta lista.');
    await pause();
    return;
  }

  const qtyInput = await ask(`  Quantidade de "${product.name}" (1-${product.stock}): `);
  const qty = parseInt(qtyInput, 10);

  if (isNaN(qty) || qty <= 0) {
    display.showError('Quantidade inválida.');
    await pause();
    return;
  }

  const result = cart.addToCart(productId, qty);
  result.success ? display.showSuccess(result.message) : display.showError(result.message);
  await pause();
}

async function menuCart() {
  let running = true;

  while (running) {
    display.showBanner();
    const cartItems = cart.getCart();
    const summary   = cart.getCartSummary();

    display.showCart(cartItems, summary);

    if (cartItems.length > 0) {
      console.log('  O que deseja fazer?');
      console.log('  [1] Alterar quantidade de um item');
      console.log('  [2] Remover um item');
      console.log('  [3] Limpar carrinho');
      console.log('  [0] Voltar ao menu principal');
    } else {
      console.log('  [0] Voltar ao menu principal');
    }
    console.log();

    const option = await ask('  Digite a opção: ');

    if (cartItems.length === 0 && option !== '0') {
      display.showInfo('Carrinho vazio. Adicione produtos primeiro.');
      await pause();
      continue;
    }

    switch (option) {
      case '1':
        await actionUpdateQty(cartItems);
        break;

      case '2':
        await actionRemoveItem(cartItems);
        break;

      case '3':
        await actionClearCart();
        break;

      case '0':
        running = false;
        break;

      default:
        display.showError('Opção inválida.');
        await pause();
    }
  }
}

async function actionUpdateQty(cartItems) {
  const idInput = await ask('  Digite o ID do produto para alterar quantidade: ');
  const productId = parseInt(idInput, 10);

  if (isNaN(productId)) {
    display.showError('ID inválido.');
    await pause();
    return;
  }

  const item = cartItems.find((i) => i.product.id === productId);
  if (!item) {
    display.showError('Produto não encontrado no carrinho.');
    await pause();
    return;
  }

  const qtyInput = await ask(
    `  Nova quantidade para "${item.product.name}" (atual: ${item.quantity}, 0 = remover): `
  );
  const qty = parseInt(qtyInput, 10);

  if (isNaN(qty) || qty < 0) {
    display.showError('Quantidade inválida.');
    await pause();
    return;
  }

  const result = cart.updateQuantity(productId, qty);
  result.success ? display.showSuccess(result.message) : display.showError(result.message);
  await pause();
}

async function actionRemoveItem(cartItems) {
  const idInput = await ask('  Digite o ID do produto para remover: ');
  const productId = parseInt(idInput, 10);

  if (isNaN(productId)) {
    display.showError('ID inválido.');
    await pause();
    return;
  }

  const result = cart.removeFromCart(productId);
  result.success ? display.showSuccess(result.message) : display.showError(result.message);
  await pause();
}

async function actionClearCart() {
  const confirm = await ask('  Tem certeza que deseja limpar o carrinho? (s/N): ');
  if (confirm.toLowerCase() === 's') {
    const result = cart.clearCart();
    display.showSuccess(result.message);
  } else {
    display.showInfo('Operação cancelada.');
  }
  await pause();
}

async function menuCheckout() {
  display.showBanner();

  if (cart.isCartEmpty()) {
    display.showError('Seu carrinho está vazio! Adicione produtos antes de finalizar.');
    await pause();
    return;
  }

  const cartItems = cart.getCart();
  const summary   = cart.getCartSummary();

  display.showCart(cartItems, summary);
  console.log();

  const confirm = await ask(
    `  Confirmar compra de ${display.formatCurrency(summary.total)}? (s/N): `
  );

  if (confirm.toLowerCase() !== 's') {
    display.showInfo('Compra cancelada. Seus itens ainda estão no carrinho.');
    await pause();
    return;
  }

  display.showBanner();
  display.showReceipt(cartItems, summary);
  cart.clearCart();

  await pause();
}

async function mainMenu() {
  let running = true;

  while (running) {
    display.showBanner();

    const totalItems = cart.getTotalItems();
    const cartLabel  = totalItems > 0
      ? chalk.green(`🛒 Carrinho (${totalItems} item${totalItems > 1 ? 's' : ''})`)
      : chalk.gray('🛒 Carrinho (vazio)');

    console.log(`  ${cartLabel}`);
    console.log();
    console.log('  ╔══════════════════════════════════╗');
    console.log('  ║         MENU PRINCIPAL           ║');
    console.log('  ╠══════════════════════════════════╣');
    console.log('  ║  [1] 📦 Ver Produtos              ║');
    console.log('  ║  [2] 🛒 Ver Carrinho              ║');
    console.log('  ║  [3] ✅ Finalizar Compra          ║');
    console.log('  ║  [0] 🚪 Sair                      ║');
    console.log('  ╚══════════════════════════════════╝');
    console.log();

    const option = await ask('  Digite a opção: ');

    switch (option) {
      case '1':
        await menuProducts();
        break;

      case '2':
        await menuCart();
        break;

      case '3':
        await menuCheckout();
        break;

      case '0':
        running = false;
        break;

      default:
        display.showError('Opção inválida. Tente novamente.');
        await pause();
    }
  }

  display.showBanner();
  console.log(chalk.hex('#EE4D2D').bold('  Até logo! Obrigado por usar o Shopee Cart! 👋'));
  console.log();
  rl.close();
  process.exit(0);
}

(async () => {
  try {
    await mainMenu();
  } catch (err) {
    if (err.code === 'ERR_USE_AFTER_CLOSE') {
      process.exit(0);
    }
    console.error('Erro inesperado:', err);
    rl.close();
    process.exit(1);
  }
})();
