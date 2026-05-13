"use client";

import { useState } from "react";
import { useMenuStore } from "@/store/menu-store";

export function MenuForm() {
  const addMenuItem = useMenuStore((state) => state.addMenuItem);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = () => {
    if (!name || !category || !price) return;

    addMenuItem({
      id: crypto.randomUUID(),
      name,
      category,
      price: Number(price),
    });

    setName("");
    setCategory("");
    setPrice("");
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Menu Management
        </p>

        <h2 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-white">
          Create Menu Item
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Menu Item"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-zinc-500"
        />

        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-zinc-500"
        />

        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          type="number"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-zinc-500"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="mt-6 rounded-2xl bg-white text-black px-6 py-4 text-sm font-medium transition hover:opacity-90"
      >
        Add Menu Item
      </button>
    </div>
  );
}