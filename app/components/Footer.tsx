// The footer of the store.

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { categories } from "../../lib/products";

export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <ShoppingBag size={20} />
            </span>
            <span className="text-xl font-extrabold">
              Shop<span className="text-blue-400">Hub</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">
            Quality tech products for work, fitness and everyday life — at
            honest prices.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Categories</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={"/shop?category=" + category}
                  className="transition hover:text-white"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Help</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li>Free shipping on all orders</li>
            <li>30-day easy returns</li>
            <li>1-year warranty on electronics</li>
            <li>Support: help@shophub.example</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        ShopHub — built with Next.js, Tailwind CSS and Zustand.
      </div>
    </footer>
  );
}
