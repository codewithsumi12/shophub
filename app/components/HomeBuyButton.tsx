"use client";

// The Add to Cart button used in the hero section
// of the home page.

import { ShoppingCart } from "lucide-react";
import { useCartStore } from "../../lib/store";

export default function HomeBuyButton({ productId }: { productId: number }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);

  function handleClick() {
    addToCart(productId);
    setDrawerOpen(true);
  }

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 active:scale-95"
    >
      <ShoppingCart size={18} />
      Add to Cart
    </button>
  );
}
