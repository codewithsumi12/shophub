"use client";

// The buy box on the product detail page - quantity
// selector and the Add to Cart button.

import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCartStore } from "../../lib/store";

export default function BuyBox({ productId }: { productId: number }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);
  const [qty, setQty] = useState(1);

  function handleAdd() {
    addToCart(productId, qty);
    setDrawerOpen(true);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-full border border-slate-300">
        <button
          onClick={() => setQty(Math.max(1, qty - 1))}
          className="flex h-11 w-11 items-center justify-center rounded-l-full transition hover:bg-slate-100"
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>
        <span className="w-8 text-center font-bold">{qty}</span>
        <button
          onClick={() => setQty(qty + 1)}
          className="flex h-11 w-11 items-center justify-center rounded-r-full transition hover:bg-slate-100"
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>
      <button
        onClick={handleAdd}
        className="flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
      >
        <ShoppingCart size={18} />
        Add to Cart
      </button>
    </div>
  );
}
