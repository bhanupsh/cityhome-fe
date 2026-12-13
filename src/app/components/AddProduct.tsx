"use client";

import { useState } from "react";
import type { CreateProductInput } from "../services/productService";

interface AddProductProps {
  onAdd: (product: CreateProductInput) => Promise<void>;
}

export default function AddProduct({ onAdd }: AddProductProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState<CreateProductInput>({
    sku: "",
    name: "",
    category: "",
    price: 0,
    quantity: 0,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: name === "price" || name === "quantity" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    try {
      setLoading(true);
      await onAdd(form);

      setForm({
        sku: "",
        name: "",
        category: "",
        price: 0,
        quantity: 0,
      });

      setIsOpen(false);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to add product.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
      >
        + Add Product
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-semibold">Add New Product</h2>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-black text-xl cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="sku"
                value={form.sku}
                onChange={handleChange}
                placeholder="SKU"
                className="w-full border rounded-lg p-3"
                required
              />

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Product Name"
                className="w-full border rounded-lg p-3"
                required
              />

              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Category"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="Price"
                min="0"
                step="0.01"
                className="w-full border rounded-lg p-3"
                required
              />

              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                placeholder="Quantity"
                min="0"
                className="w-full border rounded-lg p-3"
                required
              />

              {message && <p className="text-sm text-red-600">{message}</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="border px-4 py-2 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 cursor-pointer disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
