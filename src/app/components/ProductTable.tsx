"use client";

import type { Product } from "../types/product";

interface ProductTableProps {
  products: Product[];
  loading: boolean;
}

export default function ProductTable({ products, loading }: ProductTableProps) {
  if (loading) {
    return <p className="py-6 text-center">Loading products...</p>;
  }

  if (products.length === 0) {
    return <p className="py-6 text-center text-gray-500">No products found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-3">SKU</th>
            <th className="border p-3">Product Name</th>
            <th className="border p-3">Category</th>
            <th className="border p-3">Price</th>
            <th className="border p-3">Quantity</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="border p-3">{product.sku}</td>
              <td className="border p-3">{product.name}</td>
              <td className="border p-3">{product.category}</td>
              <td className="border p-3">{Number(product.price).toFixed(2)}</td>
              <td className="border p-3">{product.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
