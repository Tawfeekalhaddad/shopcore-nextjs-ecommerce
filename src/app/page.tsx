"use client";
import React, { useState } from "react";
import { PRODUCTS, Product } from "../data/products";

export default function StorefrontPage() {
  const [cart, setCart] = useState<Record<string, number>>({});

  const addToCart = (product: Product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }));
  };

  const subtotal = PRODUCTS.reduce((acc, p) => acc + (cart[p.id] ?? 0) * (p.priceCents / 100), 0);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <h1 className="text-3xl font-bold mb-6">ShopCore Storefront</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="font-semibold text-lg">{p.name}</h2>
            <p className="text-cyan-400 my-2">${(p.priceCents / 100).toFixed(2)}</p>
            <button onClick={() => addToCart(p)} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-lg font-semibold">Cart Subtotal: ${subtotal.toFixed(2)}</p>
    </main>
  );
}
