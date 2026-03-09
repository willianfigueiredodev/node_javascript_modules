const chalk = require('chalk');

function formatCurrency(value) {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}

function formatRating(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const stars = '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
  return chalk.yellow(stars) + chalk.gray(` ${rating}`);
}

function formatSold(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;
}

function divider(char = '─', length = 60) {
  console.log(chalk.gray(char.repeat(length)));
}

function showBanner() {
  console.clear();
  console.log(chalk.bgHex('#EE4D2D').white.bold(
    '                                                            '
  ));
  console.log(chalk.bgHex('#EE4D2D').white.bold(
    '   🛍️  SHOPEE CART  —  Compre com Confiança, Pague Menos    '
  ));
  console.log(chalk.bgHex('#EE4D2D').white.bold(
    '                                                            '
  ));
  console.log();
}

function showProducts(products) {
  console.log(chalk.hex('#EE4D2D').bold('  📦 CATÁLOGO DE PRODUTOS'));
  divider();

  products.forEach((p) => {
    const idTag    = chalk.bgHex('#EE4D2D').white.bold(` ${String(p.id).padStart(2, '0')} `);
    const name     = chalk.white.bold(p.name);
    const category = chalk.cyan(`[${p.category}]`);
    const price    = chalk.green.bold(formatCurrency(p.price));
    const rating   = formatRating(p.rating);
    const sold     = chalk.gray(`${formatSold(p.sold)} vendidos`);
    const stock    = p.stock <= 10
      ? chalk.red(`⚠ Estoque: ${p.stock}`)
      : chalk.gray(`Estoque: ${p.stock}`);

    console.log(`  ${idTag} ${name} ${category}`);
    console.log(`       ${price}   ${rating}   ${sold}   ${stock}`);
    console.log();
  });

  divider();
}

function showCart(cart, summary) {
  console.log(chalk.hex('#EE4D2D').bold('  🛒 MEU CARRINHO'));
  divider();

  if (cart.length === 0) {
    console.log(chalk.gray('  Seu carrinho está vazio.'));
    divider();
    return;
  }

  cart.forEach((item, i) => {
    const idx       = chalk.bgHex('#EE4D2D').white.bold(` ${String(i + 1).padStart(2, ' ')} `);
    const name      = chalk.white.bold(item.product.name);
    const qty       = chalk.cyan(`x${item.quantity}`);
    const unitPrice = chalk.gray(`(${formatCurrency(item.product.price)}/un)`);
    const subtotal  = chalk.green.bold(formatCurrency(item.subtotal));
    const prodId    = chalk.gray(`[ID: ${item.product.id}]`);

    console.log(`  ${idx} ${name} ${prodId}`);
    console.log(`       ${qty} ${unitPrice}  →  ${subtotal}`);
    console.log();
  });

  divider();
  showSummary(summary);
  divider();
}

function showSummary(summary) {
  const { subtotal, shipping, discount, total, freeShipping } = summary;

  const row = (label, value, color = chalk.white) =>
    console.log(`  ${chalk.gray(label.padEnd(30, '.'))} ${color(value)}`);

  row('Subtotal', formatCurrency(subtotal));

  if (freeShipping) {
    row('Frete', chalk.green.bold('GRÁTIS 🎉'));
  } else {
    row('Frete', formatCurrency(shipping), chalk.yellow);
  }

  if (discount > 0) {
    row('Desconto (5%)', `- ${formatCurrency(discount)}`, chalk.green);
  }

  console.log();
  console.log(
    `  ${chalk.white.bold('TOTAL'.padEnd(30, ' '))} ${chalk.hex('#EE4D2D').bold(formatCurrency(total))}`
  );
}

function showReceipt(cart, summary) {
  const now = new Date().toLocaleString('pt-BR');
  const orderId = Math.floor(Math.random() * 9000000) + 1000000;

  console.log();
  console.log(chalk.green.bold('  ✅ PEDIDO REALIZADO COM SUCESSO!'));
  divider('═');
  console.log(chalk.white.bold(`  Nº do Pedido : `) + chalk.cyan(`#${orderId}`));
  console.log(chalk.white.bold(`  Data/Hora    : `) + chalk.gray(now));
  divider('─');

  console.log(chalk.hex('#EE4D2D').bold('  Itens:'));
  cart.forEach((item) => {
    const line = `   • ${item.product.name}  x${item.quantity}`;
    const val  = formatCurrency(item.subtotal);
    const pad  = ' '.repeat(Math.max(0, 46 - line.length));
    console.log(chalk.white(line) + chalk.gray(pad) + chalk.green(val));
  });

  divider('─');
  showSummary(summary);
  divider('═');

  console.log();
  console.log(chalk.bgGreen.black.bold(' 🛍️  Obrigado por comprar na Shopee! Aproveite suas compras! '));
  console.log();
}

function showSuccess(msg) {
  console.log(chalk.green(`  ✔  ${msg}`));
}

function showError(msg) {
  console.log(chalk.red(`  ✖  ${msg}`));
}

function showInfo(msg) {
  console.log(chalk.cyan(`  ℹ  ${msg}`));
}

module.exports = {
  showBanner,
  showProducts,
  showCart,
  showSummary,
  showReceipt,
  showSuccess,
  showError,
  showInfo,
  formatCurrency,
  divider,
};
