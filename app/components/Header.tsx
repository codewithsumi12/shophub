"use client";

// The sticky header of the store - logo, navigation,
// search bar and the cart icon with an item count badge.

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingCart, Search, ShoppingBag } from "lucide-react";
import { useCartStore, cartCount } from "../../lib/store";

export default function Header() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  // the cart comes from localStorage, so render the count
  // only after the page has loaded on the client
  useEffect(() => {
    setMounted(true);
  }, []);

  // go to the shop page with the search text after a small pause
  useEffect(() => {
    if (search.trim() === "") return;
    const timer = setTimeout(() => {
      router.push("/shop?q=" + encodeURIComponent(search.trim()));
    }, 600);
    return () => clearTimeout(timer);
  }, [search, router]);

  const count = mounted ? cartCount(items) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:gap-6 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <ShoppingBag size={20} />
          </span>
          <span className="text-xl font-extrabold tracking-tight">
            Shop<span className="text-blue-600">Hub</span>
          </span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <Link href="/" className="transition hover:text-blue-600">
            Home
          </Link>
          <Link href="/shop" className="transition hover:text-blue-600">
            Shop
          </Link>
          <Link href="/cart" className="transition hover:text-blue-600">
            Cart
          </Link>
        </nav>

        <div className="relative order-3 w-full sm:order-none sm:w-auto sm:flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products... try 'cheap wireless headphones'"
            className="w-full rounded-full border border-slate-300 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        <button
          onClick={() => setDrawerOpen(true)}
          className="relative ml-auto flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600 sm:ml-0"
          aria-label="Open cart"
        >
          <ShoppingCart size={18} />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-bold text-white ring-2 ring-white">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
