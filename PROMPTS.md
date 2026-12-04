# PROMPTS.md — AI Interaction Log

A log of the significant AI prompts used while building ShopHub (Sprint 11:
The Professional Standard, Track A — Frontend).

### Prompt 1

- **Task:** Plan the project structure for a 3-page e-commerce store in Next.js 15.
- **Prompt:** "I have to build a complete e-commerce platform as a capstone project: home, product listing and product detail pages, a cart, and checkout. I am using Next.js 15 App Router with TypeScript and Tailwind CSS. What folder structure and pages should I create?"
- **AI Response Summary:** Suggested an App Router structure with a home page, a /shop listing page, a /product/[id] detail page, /cart and /checkout pages, shared components (Header, Footer, ProductCard, CartDrawer) and a lib folder for the product data and the store.
- **What I Changed:** I kept the structure but added an /api/chat route for the AI assistant and kept the catalog in a plain lib/products.js file as the brief asked, instead of a database.

### Prompt 2

- **Task:** Manage the cart state globally with persistence.
- **Prompt:** "How do I manage a shopping cart in Next.js so that the header, product cards and cart page all share the same state, and the cart survives a page refresh? I do not want to use Redux."
- **AI Response Summary:** Recommended Zustand with its persist middleware: one store with items, add/remove/update actions, and only the items saved to localStorage. Also suggested a mounted check before showing the cart count to avoid hydration mismatch.
- **What I Changed:** I used the Zustand store as suggested, but wrote the count and total as simple loop functions in the same file, and added a toast message state to the same store so "Added to Cart" messages come from one place.

### Prompt 3

- **Task:** Build the product listing filters and sorting.
- **Prompt:** "On my shop page I need filters for category and price range, a search box, and sorting by price (low to high, high to low), rating and name. How should I structure this in a client component?"
- **AI Response Summary:** Suggested keeping filter values in useState, deriving the visible list with useMemo, and putting the filters in a sticky sidebar next to the grid.
- **What I Changed:** I followed the structure, but wrote the filtering with plain loops and filter calls in my own style, and added a "Clear Filters" button plus a count of visible products.

### Prompt 4

- **Task:** Make the search understand natural language.
- **Prompt:** "I want my shop search to understand sentences like 'cheap wireless headphones' and 'I need headphones under $100'. How can I do this without calling an AI API for every keystroke?"
- **AI Response Summary:** Suggested parsing the sentence on the client: look for a budget pattern like "under $100", map common words to categories, and treat "cheap" as sort-by-price. The parsed values then set the normal filters.
- **What I Changed:** I implemented the parser with my own keyword lists for the four store categories and show a small "Smart search applied" note so the user can see what was understood.

### Prompt 5

- **Task:** Add an AI chat assistant that recommends products from the catalog.
- **Prompt:** "How do I add a chat widget to a Next.js store where users can ask for products, for example 'I need headphones under $100', and get recommendations from my own catalog? The API key must not be exposed on the client."
- **AI Response Summary:** Suggested a POST /api/chat route that calls OpenAI GPT-4o-mini on the server with the catalog in the system prompt, a floating chat widget component, and saving the conversation in localStorage.
- **What I Changed:** I added a fallback in the same route: when no OpenAI key is configured, the route answers from the catalog with a simple keyword and budget search, so the assistant works on every deployment. I also kept the widget styling consistent with the rest of the store.

### Prompt 6

- **Task:** Fix a hydration warning on the cart count badge.
- **Prompt:** "My header cart badge shows a different number during server rendering than after the cart loads from localStorage, and React shows a hydration warning. How do I fix this?"
- **AI Response Summary:** Explained that localStorage only exists on the client, so the first render should show 0 items and the real count only after a mounted state becomes true in useEffect.
- **What I Changed:** Applied the mounted pattern in the Header, CartDrawer, Cart and Checkout components.
