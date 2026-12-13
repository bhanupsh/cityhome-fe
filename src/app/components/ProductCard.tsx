import type { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
      {/* Product Image Placeholder */}
      <div className="h-48 bg-gray-100 flex items-center justify-center">
        <span className="text-gray-400 text-sm">No Image Available</span>
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">{product.category}</p>

        <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>

        <p className="text-lg font-bold text-blue-700 mt-2">
          ₹{Number(product.price).toLocaleString("en-IN")}
        </p>

        <button className="w-full mt-3 bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800 cursor-pointer">
          View Product
        </button>
      </div>
    </div>
  );
}
