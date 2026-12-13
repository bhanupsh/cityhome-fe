"use client";

import { useRef, useState } from "react";

interface ProductImportProps {
  onImport: (file: File) => Promise<void>;
}

export default function ProductImport({ onImport }: ProductImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleImport() {
    const file = fileInputRef.current?.files?.[0];

    if (!file) {
      setMessage("Please select a CSV file.");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setMessage("Please select a valid CSV file.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await onImport(file);

      setMessage("Import completed successfully!");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Import failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,text/csv"
        className="border rounded-lg p-2"
      />

      <button
        type="button"
        onClick={handleImport}
        disabled={loading}
        className="bg-gray-600 text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-gray-500 disabled:opacity-50"
      >
        {loading ? "Importing..." : "Import CSV"}
      </button>

      {message && <p className="text-sm text-gray-600">{message}</p>}
    </div>
  );
}
