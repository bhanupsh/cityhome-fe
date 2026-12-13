"use client";

import type { Pagination as PaginationType } from "../types/product";

interface PaginationProps {
  pagination: PaginationType | null;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  pagination,
  onPageChange,
}: PaginationProps) {
  if (!pagination || pagination.totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between mt-4">
      <button
        onClick={() => onPageChange(pagination.currentPage - 1)}
        disabled={!pagination.hasPreviousPage}
        className="border rounded px-4 py-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Previous
      </button>

      <span className="text-sm text-gray-600">
        Page {pagination.currentPage} of {pagination.totalPages}
        {" · "}
        {pagination.totalProducts} products
      </span>

      <button
        onClick={() => onPageChange(pagination.currentPage + 1)}
        disabled={!pagination.hasNextPage}
        className="border rounded px-4 py-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
}
