# 🛍️ Shopee Cart — Sistema de Carrinho de Compras (Node.js CLI)

Sistema interativo de carrinho de compras inspirado na Shopee, executado diretamente no terminal via Node.js.

## 📋 Sobre o Projeto

Atividade desenvolvida durante o curso de **Node.js** na [DIO (Digital Innovation One)](https://www.dio.me/). O objetivo é simular a experiência de um e-commerce no terminal, com toda a lógica de gerenciamento de carrinho controlada no backend — sem interface gráfica.

## ✨ Funcionalidades

- 📦 Visualizar catálogo de produtos com preço, avaliação e estoque
- 🔍 Filtrar produtos por categoria
- ➕ Adicionar produtos ao carrinho com quantidade desejada
- ✏️ Alterar a quantidade de um item no carrinho
- 🗑️ Remover itens individualmente ou limpar o carrinho inteiro
- 💰 Cálculo automático de subtotal, frete e desconto
- 🎉 Frete grátis para compras acima de R$ 100
- 💸 Desconto de 5% para compras acima de R$ 200
- 🧾 Comprovante de compra ao finalizar o pedido

## 🗂️ Estrutura do Projeto

```
node_javascript_modules/
├── data/
│   └── products.js      # Catálogo de produtos
├── src/
│   ├── cart.js          # Lógica do carrinho (adicionar, remover, calcular)
│   ├── display.js       # Funções de exibição colorida no terminal
│   └── index.js         # Ponto de entrada — menu interativo CLI
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) v14 ou superior
- npm

### Instalação e execução

```bash
# Clone o repositório
git clone https://github.com/willianfigueiredodev/node_javascript_modules.git

# Acesse a pasta
cd node_javascript_modules

# Instale as dependências
npm install

# Execute o sistema
npm start
```

## 🛠️ Tecnologias Utilizadas

| Tecnologia            | Uso                                     |
| --------------------- | --------------------------------------- |
| **Node.js**           | Runtime JavaScript no servidor          |
| **readline** (nativo) | Leitura de input interativo no terminal |
| **chalk**             | Cores e estilização do terminal         |

## 📸 Preview

```

   🛍️  SHOPEE CART  —  Compre com Confiança, Pague Menos


  🛒 Carrinho (vazio)

  ╔══════════════════════════════════╗
  ║         MENU PRINCIPAL           ║
  ╠══════════════════════════════════╣
  ║  [1] 📦 Ver Produtos              ║
  ║  [2] 🛒 Ver Carrinho              ║
  ║  [3] ✅ Finalizar Compra          ║
  ║  [0] 🚪 Sair                      ║
  ╚══════════════════════════════════╝
```

## 📄 Licença

MIT © [Willian Figueiredo](https://github.com/willianfigueiredodev)
