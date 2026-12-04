// The product detail page - large image, full description,
// price, rating, stock status, quantity selector and the
// "You may also like" recommendations.

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Star } from "lucide-react";
import { products, getProductById } from "../../../lib/products";
import { formatPrice } from "../../../lib/store";
import ProductCard from "../../components/ProductCard";
import BuyBox from "../../components/BuyBox";

export default async function ProductPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  // other products of the same category
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const stockText =
    product.stock === 0
      ? "Out of Stock"
      : product.stock < 15
        ? "Low Stock — only " + product.stock + " left"
        : "In Stock";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link
        href="/shop"
        className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
      >
        <ArrowLeft size={16} />
        Back to Shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="h-96 w-full rounded-3xl object-cover shadow-md lg:h-[28rem]"
        />
        <div>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {product.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 flex items-center gap-1.5 font-medium text-slate-600">
            <Star size={17} className="fill-amber-400 text-amber-400" />
            {product.rating} rating
          </p>
          <p className="mt-5 leading-7 text-slate-600">{product.description}</p>
          <p className="mt-6 text-4xl font-extrabold">
            {formatPrice(product.price)}
          </p>
          <p
            className={
              product.stock < 15
                ? "mt-2 font-semibold text-amber-600"
                : "mt-2 font-semibold text-green-600"
            }
          >
            {stockText}
          </p>
          <div className="mt-7">
            <BuyBox productId={product.id} />
          </div>
          <ul className="mt-8 space-y-1.5 text-sm text-slate-500">
            <li>✓ Free shipping on this order</li>
            <li>✓ 30-day returns, no questions asked</li>
            <li>✓ 1-year warranty included</li>
          </ul>
        </div>
      </div>

      {/* recommendations */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-extrabold">You may also like</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
