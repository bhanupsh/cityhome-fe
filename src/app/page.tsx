"use client";

import { useEffect, useState } from "react";

import ProductCard from "./components/ProductCard";

import { getProducts, getCategories } from "./services/productService";

import type { Product, Pagination } from "./types/product";

const PRODUCTS_PER_PAGE = 12;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load categories from database
  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        console.error("Failed to load categories:", err);
      }
    }

    loadCategories();
  }, []);

  // Load products whenever category or page changes
  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts(
          page,
          PRODUCTS_PER_PAGE,
          "",
          selectedCategory,
        );

        setProducts(data.products);
        setPagination(data.pagination);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load products",
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [selectedCategory, page]);

  // Handle category selection
  function handleCategoryChange(category: string) {
    setSelectedCategory(category);
    setPage(1);
  }

  // Handle pagination
  function handlePageChange(newPage: number) {
    setPage(newPage);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-[#D6A56C]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-[#344E41]">
              Make Your Home Beautiful
            </h2>

            <p className="text-gray-600 mt-4 text-lg">
              Discover quality products for every space.
            </p>

            <button
              onClick={() => {
                handleCategoryChange("");
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="mt-7 bg-[#344E41] text-white px-7 py-3 rounded-lg hover:bg-[#263B30] cursor-pointer"
            >
              Explore Products
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-[#344E41] mb-5">
          Shop by Category
        </h2>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleCategoryChange("")}
            className={`px-5 py-3 rounded-lg border cursor-pointer ${
              selectedCategory === ""
                ? "bg-[#344E41] text-white border-[#344E41]"
                : "bg-white text-gray-700 border-[#DAD7CD] hover:bg-[#F5F3EF]"
            }`}
          >
            All Categories
          </button>

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-5 py-3 rounded-lg border cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#344E41] text-white border-[#344E41]"
                  : "bg-white text-gray-700 border-[#DAD7CD] hover:bg-[#F5F3EF]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#344E41]">
              {selectedCategory || "Explore Products"}
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              {pagination
                ? `Showing ${products.length} of ${pagination.totalProducts} products`
                : "Discover our complete collection"}
            </p>
          </div>

          {selectedCategory && (
            <button
              onClick={() => handleCategoryChange("")}
              className="text-[#344E41] hover:underline cursor-pointer"
            >
              View All
            </button>
          )}
        </div>

        {loading && <p className="text-center py-10">Loading products...</p>}

        {error && <p className="text-center text-red-600 py-10">{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p className="text-center py-10 text-gray-500">No products found.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination - Only 4 Buttons */}
            {pagination && pagination.totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-10">
                {/* First Page */}
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-lg bg-[#344E41] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#263B30] cursor-pointer"
                >
                  1
                </button>

                {/* Previous */}
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={!pagination.hasPreviousPage}
                  className="px-4 py-2 rounded-lg border border-[#DAD7CD] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F5F3EF] cursor-pointer"
                >
                  Previous
                </button>

                {/* Next */}
                <button
                  onClick={() => handlePageChange(page + 1)}
                  disabled={!pagination.hasNextPage}
                  className="px-4 py-2 rounded-lg border border-[#DAD7CD] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F5F3EF] cursor-pointer"
                >
                  Next
                </button>

                {/* Last Page */}
                <button
                  onClick={() => handlePageChange(pagination.totalPages)}
                  disabled={page === pagination.totalPages}
                  className="px-4 py-2 rounded-lg bg-[#344E41] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#263B30] cursor-pointer"
                >
                  Last
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
