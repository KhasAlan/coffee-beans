
import { coffee } from "@/mock/coffee";

interface Product {
  id: string;
  name: string;
  sku: string;
  subcategory: string;
  description: string;
  base_price?: number;
  in_stock: boolean;
}

export default function ProductList({
  products,
}: {
  products: Product[];
}) {
  const productList = products?.length ? products : coffee;

  return (
    <div>
      <h1 className="font-playfair text-4xl text-white">
        Products
      </h1>

      <p className="mt-2 text-sm text-white/60">
        {productList.length} drinks
      </p>

      <div className="mt-8 grid gap-4">
        {productList.map((product) => {
          const mockProduct = coffee.find(
            (item) => item.id === product.id
          );

          const price =
            product.base_price ?? mockProduct?.base_price;

          return (
            <article
              key={product.id}
              className="flex items-start justify-between gap-6 border border-white p-4"
            >
              <div>
                <h2 className="font-playfair text-2xl text-white">
                  {product.name}
                </h2>

                <p className="mt-1 text-sm text-white/70">
                  {product.sku} · {product.subcategory}
                </p>

                <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-white">
                  {product.description}
                </p>

                <p className="mt-3 font-playfair text-lg text-white">
                  {price !== undefined
                    ? `$${Number(price).toFixed(2)}`
                    : "Price unavailable"}
                </p>

                <p className="text-xs text-white/60">
                  {product.in_stock ? "In stock" : "Out of stock"}
                </p>
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  className="rounded-full border border-white px-4 py-2 font-playfair text-sm text-white"
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="rounded-full bg-[#F9C06A] px-4 py-2 font-playfair text-sm text-[#1e1e1e]"
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
