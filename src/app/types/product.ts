export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface Pagination {
  currentPage: number;
  limit: number;
  totalProducts: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ProductResponse {
  success: boolean;
  products: Product[];
  pagination: Pagination;
}

export interface ImportResponse {
  success: boolean;
  message: string;
  totalRecords: number;
  inserted: number;
  duplicatesSkipped: number;
}

export interface CreateProductInput {
  sku: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
}
