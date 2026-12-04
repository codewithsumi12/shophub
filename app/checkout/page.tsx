"use client";

// The checkout page - a simple form (name, email, address,
// payment method) and an order summary. Placing the order
// shows the confirmation and clears the cart.

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useCartStore, cartTotal, formatPrice } from "../../lib/store";
import { getProductById } from "../../lib/products";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Card");
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartItems = mounted ? items : [];
  const total = cartTotal(cartItems);

  function placeOrder() {
    if (name.trim() === "" || email.trim() === "" || address.trim() === "") {
      setError("Please fill your name, email and address.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    // a simple order id of 4 digits
    const id = Math.floor(1000 + Math.random() * 9000);
    setOrderId(id);
    clearCart();
  }

  // order confirmation screen
  if (orderId > 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
          <Check size={30} />
        </span>
        <h1 className="mt-5 text-3xl font-extrabold">Order Confirmation</h1>
        <p className="mt-3 text-lg text-slate-600">
          Order placed successfully! Order ID: #{orderId}
        </p>
        <p className="mt-2 text-slate-500">
          Thank you for shopping with ShopHub, {name}. Your order will be
          delivered in 3-5 working days.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (mounted && cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-3xl font-extrabold">Checkout</h1>
        <p className="mt-3 text-slate-500">
          Your cart is empty, so there is nothing to check out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold">Checkout</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-bold">Your Details</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-600">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">
                Delivery Address
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House no, street, city, PIN code"
                rows={3}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">
                Payment Method
              </label>
              <select
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option>Card</option>
                <option>UPI</option>
                <option>Cash on Delivery</option>
              </select>
            </div>
            {error !== "" && (
              <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
                {error}
              </p>
            )}
            <button
              onClick={placeOrder}
              className="w-full rounded-full bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
            >
              Place Order — {formatPrice(total)}
            </button>
          </div>
        </div>

        {/* checkout summary */}
        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {cartItems.map((item) => {
              const product = getProductById(item.id);
              if (!product) return null;
              return (
                <p
                  key={item.id}
                  className="flex justify-between gap-3 text-sm text-slate-600"
                >
                  <span>
                    {product.name} × {item.qty}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {formatPrice(product.price * item.qty)}
                  </span>
                </p>
              );
            })}
          </div>
          <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-600">
            <p className="flex justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-green-600">Free</span>
            </p>
            <p className="flex justify-between text-base font-bold text-slate-900">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
