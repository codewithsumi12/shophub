"use client";

// One product card - image, name, price, rating
// and an Add to Cart button.

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingCart } from "lucide-react";
import { useCartStore, formatPrice } from "../../lib/store";

// the product type used in the cards
export type ProductItem = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  stock: number;
  description: string;
};

export default function ProductCard({ product }: { product: ProductItem }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -5 }}
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <Link href={"/product/" + product.id} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-52 w-full object-cover transition duration-500 hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
            {product.category}
          </span>
          <span className="flex items-center gap-1 text-sm font-medium text-slate-600">
            <Star size={15} className="fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>
        <Link
          href={"/product/" + product.id}
          className="mt-2 font-semibold leading-snug text-slate-900 transition hover:text-blue-600"
        >
          {product.name}
        </Link>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-extrabold text-slate-900">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => addToCart(product.id)}
            className="flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <ShoppingCart size={16} />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
