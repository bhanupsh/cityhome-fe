"use client";

import { useEffect, useState } from "react";

import ProductSearch from "../components/ProductSearch";
import ProductTable from "../components/ProductTable";
import Pagination from "../components/Pagination";
import ProductImport from "../components/ProductImport";
import AddProduct from "../components/AddProduct";

import {
  getProducts,
  importProducts,
  createProduct,
} from "../services/productService";

import type {
  Product,
  Pagination as PaginationType,
  CreateProductInput,
} from "../types/product";

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<PaginationType | null>(null);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch products
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts(page, 20, search);

        setProducts(data.products);
        setPagination(data.pagination);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load products",
        );
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [page, search, refreshKey]);

  // Search products
  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  // Import CSV
  async function handleImport(file: File) {
    await importProducts(file);
    setPage(1);
    setRefreshKey((current) => current + 1);
  }

  // Add product
  async function handleAddProduct(product: CreateProductInput) {
    await createProduct(product);
    setPage(1);
    setSearch("");
    setRefreshKey((current) => current + 1);
  }

  return (
    <main className="max-w-7xl mx-auto p-6">
      {/* Dashboard Header */}
      <h1 className="text-2xl font-bold mb-6">City Home - Product Dashboard</h1>

      {/* Search, Import and Add Product */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <ProductSearch search={search} onSearch={handleSearch} />
        </div>

        <ProductImport onImport={handleImport} />

        <AddProduct onAdd={handleAddProduct} />
      </div>

      {/* Error Message */}
      {error && <p className="text-red-600 mb-4">{error}</p>}

      {/* Product Table */}
      <ProductTable products={products} loading={loading} />

      {/* Pagination */}
      <Pagination pagination={pagination} onPageChange={setPage} />
    </main>
  );
}
