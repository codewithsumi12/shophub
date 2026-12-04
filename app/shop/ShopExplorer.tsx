"use client";

// The shop explorer - sidebar filters (category, price
// range, search) and sorting. The search is "smart": it
// understands things like "cheap wireless headphones"
// and "headphones under $100".

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { products, categories } from "../../lib/products";
import ProductCard from "../components/ProductCard";

const MAX_PRICE = 350;

// words that mean a category, used by the smart search
const CATEGORY_WORDS: { words: string[]; category: string }[] = [
  { words: ["audio", "headphone", "speaker", "music", "sound"], category: "Audio" },
  { words: ["watch", "fitness", "wearable"], category: "Wearables" },
  { words: ["office", "chair", "desk", "stand"], category: "Office" },
  { words: ["keyboard", "webcam", "charger", "accessories"], category: "Accessories" }
];

// understand a natural language search and turn it into filters
function parseSmartSearch(text: string) {
  const lower = text.toLowerCase();
  let category = "All";
  let maxPrice = MAX_PRICE;
  let sort = "";

  // a budget like "under $100"
  const budget = lower.match(/(under|below|less than|max)\s*\$?\s*(\d+)/);
  if (budget) {
    maxPrice = Number(budget[2]);
  }

  // "cheap" means sort by price, low to high
  if (lower.includes("cheap") || lower.includes("affordable")) {
    sort = "price-low";
  }

  // category words
  for (let i = 0; i < CATEGORY_WORDS.length; i++) {
    for (let j = 0; j < CATEGORY_WORDS[i].words.length; j++) {
      if (lower.includes(CATEGORY_WORDS[i].words[j])) {
        category = CATEGORY_WORDS[i].category;
      }
    }
  }

  return { category: category, maxPrice: maxPrice, sort: sort };
}

export default function ShopExplorer({
  initialQuery,
  initialCategory
}: {
  initialQuery: string;
  initialCategory: string;
}) {
  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState("featured");
  const [smartNote, setSmartNote] = useState("");
  // true when a budget was understood from the sentence - then the
  // category + price filters alone decide the results
  const [smartMode, setSmartMode] = useState(false);

  // run the smart search: read the sentence and set the filters.
  // every search starts from the default filters, then the parts
  // understood from the sentence are applied on top - so an old
  // search never leaves its filters behind
  function runSmartSearch(text: string) {
    setSearch(text);
    const parsed = parseSmartSearch(text);
    setCategory(parsed.category);
    setMaxPrice(parsed.maxPrice);
    setSort(parsed.sort !== "" ? parsed.sort : "featured");
    setSmartMode(parsed.maxPrice !== MAX_PRICE);

    if (text.trim() === "") {
      setSmartNote("");
      return;
    }
    let note = "";
    if (parsed.category !== "All") {
      note = "category: " + parsed.category;
    }
    if (parsed.maxPrice !== MAX_PRICE) {
      note = note + " · max price: $" + parsed.maxPrice;
    }
    if (parsed.sort !== "") {
      note = note + " · cheapest first";
    }
    if (note !== "") {
      setSmartNote("Smart search applied — " + note);
    } else {
      setSmartNote("");
    }
  }

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setMaxPrice(MAX_PRICE);
    setSort("featured");
    setSmartNote("");
    setSmartMode(false);
  }

  // filter and sort the products
  const visible = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }
    if (search.trim() !== "" && !smartMode) {
      const words = search.toLowerCase().split(/[^a-z0-9]+/);
      list = list.filter((p) => {
        const text = (p.name + " " + p.category + " " + p.description).toLowerCase();
        for (let i = 0; i < words.length; i++) {
          if (words[i].length > 2 && text.includes(words[i])) {
            return true;
          }
        }
        return false;
      });
    }
    const sorted = [...list];
    if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-high") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [search, category, maxPrice, sort, smartMode]);

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* sidebar filters */}
      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
        <h2 className="flex items-center gap-2 font-bold">
          <SlidersHorizontal size={17} />
          Filters
        </h2>

        <div className="relative mt-4">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => runSmartSearch(e.target.value)}
            placeholder="Search... 'cheap headphones'"
            className="w-full rounded-full border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
          />
        </div>
        {smartNote !== "" && (
          <p className="mt-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            {smartNote}
          </p>
        )}

        <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          Category
        </h3>
        <div className="mt-2 flex flex-wrap gap-2 lg:flex-col lg:items-start">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={
                category === c
                  ? "rounded-full bg-blue-600 px-4 py-1.5 text-sm font-semibold text-white"
                  : "rounded-full bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
              }
            >
              {c}
            </button>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          Max Price: ${maxPrice}
        </h3>
        <input
          type="range"
          min={40}
          max={MAX_PRICE}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-2 w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-400">
          <span>$40</span>
          <span>${MAX_PRICE}</span>
        </div>

        <h3 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          Sort by
        </h3>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
          <option value="name">Name</option>
        </select>

        <button
          onClick={clearFilters}
          className="mt-6 w-full rounded-full border border-slate-300 py-2 text-sm font-semibold transition hover:bg-slate-100"
        >
          Clear Filters
        </button>
      </aside>

      {/* product grid */}
      <div>
        <p className="text-sm text-slate-500">
          Showing <span className="font-bold text-slate-800">{visible.length}</span>{" "}
          of {products.length} products
        </p>
        {visible.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-lg font-semibold text-slate-700">
              No products match your filters
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try a different search or clear the filters.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
