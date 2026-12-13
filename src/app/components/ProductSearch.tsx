"use client";

interface ProductSearchProps {
  search: string;
  onSearch: (value: string) => void;
}

export default function ProductSearch({
  search,
  onSearch,
}: ProductSearchProps) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search products by name or SKU..."
        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      {search && (
        <button
          onClick={() => onSearch("")}
          className="border px-4 rounded-lg cursor-pointer hover:bg-gray-100"
        >
          Clear
        </button>
      )}
    </div>
  );
}
