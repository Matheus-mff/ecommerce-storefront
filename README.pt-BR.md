# E-commerce Storefront

[English](./README.md) | [Português](./README.pt-BR.md)

Uma loja virtual responsiva de periféricos e acessórios gamer, desenvolvida com Next.js, React, TypeScript, Tailwind CSS e TanStack Query.

Este projeto de portfólio tem como foco a arquitetura front-end e a experiência de uso de um e-commerce, desde a busca por produtos até a conclusão de uma compra simulada. A aplicação utiliza requisições HTTP reais para rotas de API do Next.js, alimentadas por dados simulados de produtos, sem depender de um banco de dados ou de uma plataforma de e-commerce externa.

![Página inicial da loja virtual](./docs/screenshots/homepage.png)

## Demonstração Online

Publicação pendente. Enquanto isso, o projeto pode ser executado localmente seguindo as [instruções de instalação](#como-executar-localmente).

> Esta é uma loja demonstrativa. Nenhuma compra ou pagamento real é processado. Utilize dados pessoais e de pagamento fictícios ao testar o checkout.

## Funcionalidades

- Página inicial responsiva com produtos em destaque e navegação por categorias
- Catálogo de produtos com busca por nome, marca e descrição curta utilizando debounce
- Filtros por categoria, ordenação por preço, avaliação, lançamentos ou destaques e paginação
- Estado do catálogo armazenado na URL, permitindo compartilhar páginas filtradas e utilizar a navegação do navegador
- Páginas dinâmicas de produtos com imagens, preços, avaliações, especificações e disponibilidade em estoque
- Carrinho de compras persistente com controle de quantidade, limites de estoque, cálculo automático do subtotal e feedback de adição de produtos
- Lista de favoritos persistente, com opções para salvar e remover produtos
- Checkout simulado com validação utilizando React Hook Form e Zod
- Confirmação de pedidos e histórico local de compras com opção de limpar o histórico
- Skeletons de carregamento, estados vazios, tratamento de erros e tela de produto não encontrado
- Navegação e layouts responsivos para desktop e dispositivos móveis

## Capturas de Tela

### Catálogo de Produtos

![Catálogo com busca, filtros e ordenação](./docs/screenshots/catalog.png)

### Detalhes do Produto

![Detalhes do produto com preço, estoque e especificações](./docs/screenshots/product-details.png)

### Carrinho de Compras

![Carrinho de compras com controles de quantidade e resumo do pedido](./docs/screenshots/cart.png)

### Checkout

![Formulário de checkout com resumo do pedido](./docs/screenshots/checkout.png)

## Tecnologias Utilizadas

| Área                                     | Tecnologia                                                    |
| ---------------------------------------- | ------------------------------------------------------------- |
| Framework                                | Next.js 16 (App Router)                                       |
| Interface                                | React 19 + TypeScript                                         |
| Estilização                              | Tailwind CSS 4                                                |
| Requisições e cache de dados do servidor | TanStack Query                                                |
| API                                      | Next.js Route Handlers                                        |
| Estado compartilhado no cliente          | React Context API, useReducer, useState, useSyncExternalStore |
| Formulários e validação                  | React Hook Form + Zod                                         |
| Persistência no navegador                | localStorage                                                  |
| Ícones                                   | Lucide React                                                  |
| Qualidade de código                      | ESLint + TypeScript                                           |

## Arquitetura

O projeto utiliza uma estrutura de pastas organizada por funcionalidades e separa as responsabilidades da interface, do gerenciamento de requisições, da comunicação HTTP e do estado compartilhado da aplicação.

### Fluxo dos dados de produtos

```text
Página / Componente de interface
              ↓
Custom hook de consulta
              ↓
Service de produtos
              ↓
Route Handler da API do Next.js
              ↓
Dados simulados de produtos
```

Os hooks de produtos (`useProducts` e `useProduct`) utilizam TanStack Query para gerenciar requisições assíncronas, cache, estados de carregamento e erros. A camada de serviços é responsável pela comunicação HTTP e disponibiliza um erro de requisição personalizado, enquanto as rotas da API retornam os dados do catálogo simulado.

Um atraso artificial nas respostas da API simula a latência de rede, permitindo demonstrar os estados de carregamento de maneira realista.

### Estado compartilhado no cliente

O layout raiz disponibiliza os contextos de carrinho, favoritos e pedidos para a aplicação. Os hooks personalizados (`useCart`, `useWishlist` e `useOrders`) permitem que os componentes acessem os estados e as ações correspondentes.

A busca, a categoria, a ordenação e a página do catálogo são representadas na URL, em vez de serem armazenadas em um contexto global.

O carrinho, a lista de favoritos e os pedidos demonstrativos concluídos são persistidos no `localStorage`. O tratamento da hidratação permite que o armazenamento do navegador seja acessado no cliente e evita que dados salvos do carrinho ou do histórico de pedidos sejam sobrescritos pelo estado inicial vazio.

### Rotas da API

| Método | Endpoint               | Descrição                                                |
| ------ | ---------------------- | -------------------------------------------------------- |
| GET    | `/api/products`        | Retorna o catálogo completo de produtos simulados        |
| GET    | `/api/products/[slug]` | Retorna um produto pelo slug ou HTTP 404 caso não exista |

Os filtros, a ordenação e a paginação são aplicados no cliente após a consulta ao catálogo, uma abordagem adequada ao pequeno conjunto de dados demonstrativos do projeto.

## Estrutura do Projeto

```text
ecommerce-storefront/
├── public/                   # Imagens e arquivos estáticos
├── docs/
│   └── screenshots/          # Capturas de tela do README
├── src/
│   ├── app/                  # Páginas, layouts e rotas da API
│   ├── components/
│   │   ├── layout/           # Cabeçalho e rodapé compartilhados
│   │   └── providers/        # Provider do TanStack Query
│   ├── features/
│   │   ├── account/          # Conta demonstrativa e histórico de pedidos
│   │   ├── cart/             # Interface, contexto e reducer do carrinho
│   │   ├── checkout/         # Formulário e schema de validação do checkout
│   │   ├── home/             # Seção principal da página inicial
│   │   ├── orders/           # Contexto e persistência de pedidos
│   │   ├── products/         # Catálogo, interface, hooks e serviços
│   │   └── wishlist/         # Interface e contexto de favoritos
│   ├── mocks/                # Dados de produtos e latência simulada da API
│   └── types/                # Modelos de dados compartilhados em TypeScript
├── package.json
├── package-lock.json
├── README.md
└── README.pt-BR.md
```

## Como Executar Localmente

### Pré-requisitos

- Uma versão LTS do Node.js com suporte ativo
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/Matheus-mff/ecommerce-storefront.git
cd ecommerce-storefront
```

### 2. Instale as dependências

```bash
npm ci
```

Não é necessário configurar banco de dados, credenciais de API ou variáveis de ambiente personalizadas para executar a demonstração.

### 3. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

Para testar o fluxo de checkout, adicione um produto ao carrinho, prossiga para o checkout e preencha o formulário com informações fictícias. O pedido será exibido no histórico da conta demonstrativa.

## Scripts Disponíveis

| Comando         | Descrição                                  |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Inicia o servidor de desenvolvimento       |
| `npm run lint`  | Executa o ESLint                           |
| `npm run build` | Gera e valida a build de produção          |
| `npm run start` | Inicia o servidor de produção após a build |

## Destaques Técnicos

- **Catálogo controlado pela URL:** Busca, filtros, ordenação e paginação utilizam parâmetros de consulta, com debounce na busca e retorno à primeira página quando os resultados são alterados.
- **Gerenciamento de dados assíncronos:** TanStack Query armazena os dados dos produtos em cache e gerencia novas tentativas de requisição. Uma resposta HTTP 404 não gera novas tentativas desnecessárias.
- **Estado compartilhado e persistência:** O carrinho utiliza um reducer para suas ações, enquanto React Context disponibiliza as funcionalidades de carrinho, favoritos e pedidos para a aplicação.
- **Interações com controle de estoque:** As quantidades no carrinho respeitam o estoque dos produtos, e a página de detalhes desabilita o botão de adição ao atingir esse limite.
- **Checkout com validação:** React Hook Form e Zod fornecem validação dos campos. Um envio demonstrativo válido cria um registro do pedido, limpa o carrinho e redireciona para a página de confirmação.

## Escopo do Projeto

Este é um projeto de portfólio com foco em front-end, e não um sistema de comércio eletrônico em produção.

- As informações dos produtos são fornecidas por um conjunto de dados simulados.
- O carrinho, a lista de favoritos e o histórico de pedidos pertencem ao navegador atual; não há autenticação, banco de dados ou sincronização entre dispositivos.
- O checkout valida o formulário, mas não processa pagamentos nem persiste dados pessoais ou de pagamento no histórico de pedidos.
- Os limites de estoque são aplicados localmente para fins de demonstração e não representam reservas de estoque no servidor.

Uma implementação comercial real exigiria um backend responsável pelo controle de estoque e preços, contas autenticadas, persistência de pedidos e integração com um provedor de pagamentos seguro.

## Autor

**Matheus Faria** — [GitHub](https://github.com/Matheus-mff)
