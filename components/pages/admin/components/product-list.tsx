
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import coffeeApi from "@/entities/coffee/services/coffee.services";
import type { Coffee } from "@/entities/coffee/types/coffee.types";
import { AddCoffeeForm } from "@/entities/coffee/ui/add-coffee-form";
import { EditCoffeeForm } from "@/entities/coffee/ui/edit-coffee-form";

export default function ProductList({
  products,
}: {
  products: Coffee[];
}) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDeleteCoffee = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this coffee?"
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      const deleted = await coffeeApi.deleteCoffee(id);

      if (!deleted) {
        alert("Failed to delete coffee");
        return;
      }

      router.refresh();
    } catch (error) {
      console.error("Failed to delete coffee:", error);
      alert("Failed to delete coffee");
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

      <div className="mt-8">
        <AddCoffeeForm />
      </div>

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
                  {product.sku ?? "No SKU"} ·{" "}
                  {product.subcategory ?? "No category"}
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

              <div className="flex shrink-0 flex-col gap-2">
                <EditCoffeeForm coffeeId={product.id} />

                <button
                  type="button"
                  onClick={() => handleDeleteCoffee(product.id)}
                  disabled={deletingId === product.id}
                  className="rounded-full bg-[#F9C06A] px-4 py-2 font-playfair text-sm text-[#1e1e1e] disabled:opacity-50"
                >
                  {deletingId === product.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
