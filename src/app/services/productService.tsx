import type { ProductResponse, ImportResponse } from "../types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

// Fetch products with pagination and search

export async function getProducts(
  page: number = 1,
  limit: number = 20,
  search: string = "",
  category: string = "",
): Promise<ProductResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
    category,
  });

  const response = await fetch(`${API_URL}/api/products?${params.toString()}`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch products");
  }

  return data;
}

// Import CSV file
export async function importProducts(file: File): Promise<ImportResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/import/products`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Product import failed");
  }

  return data;
}

export interface CreateProductInput {
  sku: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export async function createProduct(product: CreateProductInput) {
  const response = await fetch(`${API_URL}/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create product");
  }

  return data;
}

export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${API_URL}/api/products/categories`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch categories");
  }

  return data.categories;
}
