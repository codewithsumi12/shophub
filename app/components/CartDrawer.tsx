"use client";

// The sliding cart drawer - shows the cart items with
// quantity controls, the total and a checkout button.

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2 } from "lucide-react";
import { useCartStore, cartTotal, formatPrice } from "../../lib/store";
import { getProductById } from "../../lib/products";

export default function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const drawerOpen = useCartStore((state) => state.drawerOpen);
  const setDrawerOpen = useCartStore((state) => state.setDrawerOpen);
  const updateQty = useCartStore((state) => state.updateQty);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartItems = mounted ? items : [];
  const total = cartTotal(cartItems);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/40"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-lg font-bold">Your Cart</h2>
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-full p-1.5 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <p className="text-lg font-semibold text-slate-700">
                  Your cart is empty
                </p>
                <p className="text-sm text-slate-500">
                  Add some products and they will show up here.
                </p>
                <Link
                  href="/shop"
                  onClick={() => setDrawerOpen(false)}
                  className="mt-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  {cartItems.map((item) => {
                    const product = getProductById(item.id);
                    if (!product) return null;
                    return (
                      <div key={item.id} className="flex gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-20 w-20 rounded-xl object-cover"
                        />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold leading-snug">
                              {product.name}
                            </p>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-slate-400 transition hover:text-red-500"
                              aria-label="Remove item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-sm text-slate-500">
                            {formatPrice(product.price)}
                          </p>
                          <div className="mt-auto flex items-center gap-2 pt-1">
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 transition hover:bg-slate-100"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 transition hover:bg-slate-100"
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                            <span className="ml-auto text-sm font-bold">
                              {formatPrice(product.price * item.qty)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="border-t border-slate-200 px-5 py-4">
                  <div className="flex items-center justify-between text-base font-bold">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-3 block rounded-full bg-blue-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Go to Checkout
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-2 block py-1 text-center text-sm font-medium text-blue-600 hover:underline"
                  >
                    View full cart page
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
