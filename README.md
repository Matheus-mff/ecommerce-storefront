# E-commerce Storefront

[English](./README.md) | [Português](./README.pt-BR.md)

A responsive e-commerce storefront for gaming peripherals and accessories, built with Next.js, React, TypeScript, Tailwind CSS, and TanStack Query.

This portfolio project focuses on the front-end architecture and user experience of an online store, from discovering products to completing a simulated purchase. It uses real HTTP requests to Next.js API routes backed by mock product data, without requiring a database or an external commerce platform.

![E-commerce storefront homepage](./docs/screenshots/homepage.png)

## Live Demo

Deployment pending. In the meantime, the project can be run locally using the [setup instructions](#getting-started).

> This is a demonstration store. No real purchases or payments are processed. Please use fictional personal and payment details when testing the checkout.

## Features

- Responsive homepage with featured products and category navigation
- Product catalog with debounced search by name, brand, and short description
- Category filters, sorting by price, rating, newest arrivals or featured products, and pagination
- URL-based catalog state that supports sharing filtered views and browser navigation
- Dynamic product detail pages with images, pricing, ratings, specifications, and stock availability
- Persistent shopping cart with quantity controls, stock limits, automatic subtotal calculation, and add-to-cart feedback
- Persistent wishlist with the ability to save and remove favorite products
- Simulated checkout with React Hook Form and Zod validation
- Order confirmation and local order history with the ability to clear saved orders
- Loading skeletons, empty states, error handling, and a dedicated product-not-found state
- Responsive navigation and layouts for desktop and mobile devices

## Screenshots

### Product Catalog

![Product catalog with search, filters and sorting](./docs/screenshots/catalog.png)

### Product Details

![Product details with pricing, stock and specifications](./docs/screenshots/product-details.png)

### Shopping Cart

![Shopping cart with quantity controls and order summary](./docs/screenshots/cart.png)

### Checkout

![Checkout form with order summary](./docs/screenshots/checkout.png)

## Tech Stack

| Area                             | Technology                                                    |
| -------------------------------- | ------------------------------------------------------------- |
| Framework                        | Next.js 16 (App Router)                                       |
| UI                               | React 19 + TypeScript                                         |
| Styling                          | Tailwind CSS 4                                                |
| Server data fetching and caching | TanStack Query                                                |
| API                              | Next.js Route Handlers                                        |
| Shared client state              | React Context API, useReducer, useState, useSyncExternalStore |
| Forms and validation             | React Hook Form + Zod                                         |
| Client-side persistence          | localStorage                                                  |
| Icons                            | Lucide React                                                  |
| Code quality                     | ESLint + TypeScript                                           |

## Architecture

The project uses a feature-based folder structure and separates the UI, data fetching, HTTP requests, and shared application state.

### Product data flow

```text
Page / UI component
        ↓
Custom query hook
        ↓
Product service
        ↓
Next.js API Route Handler
        ↓
Mock product data
```

The product hooks (`useProducts` and `useProduct`) use TanStack Query to manage asynchronous requests, cached data, loading states, and errors. The service layer handles HTTP communication and exposes a custom request error, while the API routes return product data from the mock dataset.

An artificial API delay simulates network latency so the loading states can be demonstrated realistically.

### Shared client state

The root layout provides the cart, wishlist, and order contexts to the application. Custom hooks (`useCart`, `useWishlist`, and `useOrders`) allow components to access the relevant shared state and actions.

The catalog's search, category, sort, and page are represented in the URL rather than in a global context.

Cart, wishlist, and completed demo orders are persisted in `localStorage`. Hydration handling ensures browser storage is read on the client and avoids overwriting saved cart or order data with the initial empty state.

### API Routes

| Method | Endpoint               | Description                                                   |
| ------ | ---------------------- | ------------------------------------------------------------- |
| GET    | `/api/products`        | Returns the complete mock product catalog                     |
| GET    | `/api/products/[slug]` | Returns one product by slug, or HTTP 404 if it does not exist |

Filtering, sorting, and pagination are performed on the client after fetching the catalog. This is suitable for the project's small demo dataset.

## Project Structure

```text
ecommerce-storefront/
├── public/                   # Static images and assets
├── docs/
│   └── screenshots/          # README screenshots
├── src/
│   ├── app/                  # Pages, layouts and API routes
│   ├── components/
│   │   ├── layout/           # Shared header and footer
│   │   └── providers/        # TanStack Query provider
│   ├── features/
│   │   ├── account/          # Demo account and order history
│   │   ├── cart/             # Cart UI, context and reducer
│   │   ├── checkout/         # Checkout form and validation schema
│   │   ├── home/             # Homepage hero section
│   │   ├── orders/           # Order context and persistence
│   │   ├── products/         # Catalog, product UI, hooks and services
│   │   └── wishlist/         # Wishlist UI and context
│   ├── mocks/                # Product dataset and simulated API latency
│   └── types/                # Shared TypeScript data models
├── package.json
├── package-lock.json
├── README.md
└── README.pt-BR.md
```

## Getting Started

### Prerequisites

- A supported LTS version of Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Matheus-mff/ecommerce-storefront.git
cd ecommerce-storefront
```

### 2. Install dependencies

```bash
npm ci
```

No database, API credentials, or custom environment variables are required to run the demo.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

To explore the checkout flow, add a product to the cart, proceed to checkout, and complete the form using fictional information. The resulting order will be available in the demo account's order history.

## Available Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start the development server             |
| `npm run lint`  | Run ESLint                               |
| `npm run build` | Create and validate a production build   |
| `npm run start` | Run the production server after building |

## Technical Highlights

- **URL-driven catalog:** Search, filtering, sorting, and pagination use query parameters, with debounced search and page resets when the result set changes.
- **Asynchronous data management:** TanStack Query caches product data and handles retries. A product that returns HTTP 404 is not retried unnecessarily.
- **Shared state and persistence:** The cart uses a reducer for its actions, while React Context exposes cart, wishlist, and order functionality throughout the application.
- **Stock-aware interactions:** Cart quantities are bounded by product stock, and the product detail page disables the purchase action when the cart reaches that limit.
- **Validated checkout:** React Hook Form and Zod provide field-level validation. A successful demo submission creates an order snapshot, clears the cart, and navigates to an order confirmation page.

## Project Scope

This is a front-end-focused portfolio project, not a production commerce system.

- Product information is served from a mock dataset.
- Cart, wishlist, and order history belong to the current browser; there is no authentication, database, or cross-device synchronization.
- The checkout validates the form but does not process payments or persist personal or payment details in the order history.
- Stock limits are enforced locally for the demo; they do not represent server-side inventory reservations.

A real commerce implementation would require a backend with authoritative inventory and pricing, authenticated accounts, persistent orders, and integration with a secure payment provider.

## Author

**Matheus Faria** — [GitHub](https://github.com/Matheus-mff)
