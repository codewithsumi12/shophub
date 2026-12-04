// The product listing page. It reads the search text and
// category from the URL and gives them to the explorer,
// which does the filtering on the client.

import ShopExplorer from "./ShopExplorer";

export default async function ShopPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";
  const category = params.category || "All";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold">Shop</h1>
      <p className="mt-1 text-slate-500">
        Filter by category and price, or search in your own words.
      </p>
      <ShopExplorer initialQuery={query} initialCategory={category} />
    </div>
  );
}
