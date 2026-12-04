"use client";

// The full cart page - all cart items with quantity
// controls, remove buttons and an order summary.

import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore, cartTotal, formatPrice } from "../../lib/store";
import { getProductById } from "../../lib/products";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQty = useCartStore((state) => state.updateQty);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartItems = mounted ? items : [];
  const total = cartTotal(cartItems);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-xl font-semibold text-slate-700">
            Your cart is empty
          </p>
          <p className="mt-1 text-slate-500">
            Browse the shop and add some products.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            {cartItems.map((item) => {
              const product = getProductById(item.id);
              if (!product) return null;
              return (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-24 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={"/product/" + product.id}
                        className="font-semibold leading-snug hover:text-blue-600"
                      >
                        {product.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-slate-400 transition hover:text-red-500"
                        aria-label="Remove item"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                    <p className="text-sm text-slate-500">
                      {formatPrice(product.price)} each
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-2">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 transition hover:bg-slate-100"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center font-semibold">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 transition hover:bg-slate-100"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                      <span className="ml-auto font-bold">
                        {formatPrice(product.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            <button
              onClick={clearCart}
              className="text-sm font-semibold text-red-500 hover:underline"
            >
              Clear Cart
            </button>
          </div>

          {/* order summary */}
          <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </p>
              <p className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">Free</span>
              </p>
              <p className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </p>
            </div>
            <Link
              href="/checkout"
              className="mt-5 block rounded-full bg-blue-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Go to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
