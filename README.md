# ShopHub

A complete e-commerce store built with Next.js 15 (App Router), TypeScript,
Tailwind CSS and Zustand.

## Features

- **Home page** — hero with a featured product, category navigation and the
  full product grid
- **Shop page** — filters by category and price range, sorting (price, rating,
  name) and smart search that understands sentences like
  "cheap wireless headphones" or "headphones under $100"
- **Product page** — large image, description, rating, stock status, quantity
  selector and "You may also like" recommendations
- **Cart** — global Zustand store, saved in localStorage, with a sliding cart
  drawer, a full cart page, quantity controls and toast notifications
- **Checkout** — simple form with an order summary and an order confirmation
- **AI shopping assistant** — chat widget that answers product questions from
  the catalog (uses OpenAI GPT-4o-mini when a key is set, otherwise a built-in
  catalog search)

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000

## Optional: real AI answers

Create `.env.local` and add your OpenAI key:

```
OPENAI_API_KEY=your-key-here
```

Without a key, the chat assistant still works using the built-in catalog
search.
