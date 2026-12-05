
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import coffeeApi from "@/entities/coffee/services/coffee.services";
import type { Coffee } from "@/entities/coffee/types/coffee.types";

export default function ProductList({
  products,
}: {
  products: Coffee[];
}) {
  const router = useRouter();

  const [name, setName] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreateCoffee = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const price = Number(basePrice);

    if (!name.trim() || !basePrice.trim() || !Number.isFinite(price) || price < 0) {
      return;
    }

    setIsCreating(true);

    try {
      const created = await coffeeApi.createCoffee({
        name: name.trim(),
        base_price: price,
      });

      if (!created) {
        alert("Failed to create coffee");
        return;
      }

      setName("");
      setBasePrice("");
      router.refresh();
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteCoffee = async (id: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this coffee?");

    if (!confirmed) return;

    setDeletingId(id);

    try {
      const deleted = await coffeeApi.deleteCoffee(id);

      if (!deleted) {
        alert("Failed to delete coffee");
        return;
      }

      router.refresh();
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <h1 className="font-playfair text-4xl text-white">
        Products
      </h1>

      <p className="mt-2 text-sm text-white/60">
        {products.length} drinks
      </p>

      <form
        onSubmit={handleCreateCoffee}
        className="mt-8 flex flex-col gap-4 border border-white/20 p-4 md:flex-row md:items-end"
      >
        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="coffee-name" className="text-sm text-white">
            Coffee name
          </label>
          <input
            id="coffee-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter coffee name"
            required
            className="rounded-md border border-white/30 bg-transparent px-3 py-2 text-white outline-none"
          />
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="coffee-price" className="text-sm text-white">
            Base price
          </label>
          <input
            id="coffee-price"
            type="number"
            min="0"
            step="0.01"
            value={basePrice}
            onChange={(event) => setBasePrice(event.target.value)}
            placeholder="Enter price"
            required
            className="rounded-md border border-white/30 bg-transparent px-3 py-2 text-white outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isCreating}
          className="rounded-full bg-[#F9C06A] px-6 py-2 font-playfair text-sm text-[#1e1e1e] disabled:opacity-50"
        >
          {isCreating ? "Adding..." : "Add Coffee"}
        </button>
      </form>

      <div className="mt-8 grid gap-4">
        {products.length === 0 ? (
          <p className="text-white/60">No coffee found.</p>
        ) : (
          products.map((product) => (
            <article
              key={product.id}
              className="flex items-start justify-between gap-6 border border-white/20 p-4"
            >
              <div>
                <h2 className="font-playfair text-2xl text-white">
                  {product.name}
                </h2>

                <p className="mt-1 text-sm text-white/70">
                  {product.sku ?? "No SKU"} · {product.subcategory ?? "No category"}
                </p>

                <p className="mt-2 line-clamp-2 max-w-2xl text-sm text-white">
                  {product.description ?? "No description"}
                </p>

                <p className="mt-3 font-playfair text-lg text-white">
                  ${Number(product.base_price).toFixed(2)}
                </p>

                <p className="text-xs text-white/60">
                  {product.in_stock ? "In stock" : "Out of stock"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleDeleteCoffee(product.id)}
                disabled={deletingId === product.id}
                className="shrink-0 rounded-full bg-[#F9C06A] px-4 py-2 font-playfair text-sm text-[#1e1e1e] disabled:opacity-50"
              >
                {deletingId === product.id ? "Deleting..." : "Delete"}
              </button>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
