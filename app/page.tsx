// The home page - hero with a featured product, category
// navigation and the full product grid.

import Link from "next/link";
import { ArrowRight, RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";
import { products, categories } from "../lib/products";
import { formatPrice } from "../lib/store";
import ProductCard from "./components/ProductCard";
import HomeBuyButton from "./components/HomeBuyButton";

export default function HomePage() {
  // the first product is shown as the featured product in the hero
  const featured = products[0];

  return (
    <div>
      {/* hero section */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Featured Product
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">
              {featured.name}
            </h1>
            <p className="mt-4 max-w-md leading-7 text-slate-300">
              {featured.description}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex items-center gap-1 font-semibold">
                <Star size={17} className="fill-amber-400 text-amber-400" />
                {featured.rating}
              </span>
              <span className="text-3xl font-extrabold">
                {formatPrice(featured.price)}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <HomeBuyButton productId={featured.id} />
              <Link
                href="/shop"
                className="flex items-center gap-2 rounded-full border border-slate-600 px-6 py-3 font-semibold transition hover:border-white"
              >
                Browse the Shop
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <img
            src={featured.image}
            alt={featured.name}
            className="h-80 w-full rounded-3xl object-cover shadow-2xl lg:h-96"
          />
        </div>
      </section>

      {/* small trust strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-5 text-sm font-medium text-slate-600 sm:grid-cols-3 sm:px-6">
          <p className="flex items-center gap-2">
            <Truck size={18} className="text-blue-600" /> Free shipping on all
            orders
          </p>
          <p className="flex items-center gap-2">
            <RotateCcw size={18} className="text-blue-600" /> 30-day easy
            returns
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-blue-600" /> 1-year warranty
            included
          </p>
        </div>
      </section>

      {/* category navigation */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <h2 className="text-2xl font-extrabold">Shop by Category</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category}
              href={"/shop?category=" + category}
              className="group rounded-2xl border border-slate-200 bg-white px-5 py-6 shadow-sm transition hover:border-blue-500 hover:shadow-md"
            >
              <p className="text-lg font-bold group-hover:text-blue-600">
                {category}
              </p>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                View products
                <ArrowRight
                  size={15}
                  className="transition group-hover:translate-x-1"
                />
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* product grid */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-extrabold">Our Products</h2>
          <Link
            href="/shop"
            className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline"
          >
            See all with filters
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
