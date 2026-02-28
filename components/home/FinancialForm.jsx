"use client";

import { useState } from "react";

function keepOnlyNumbers(value) {
  return value.replace(/\D/g, "");
}

export default function FinancialForm({ onResult }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const raw = e.target.value;
    setQuery(keepOnlyNumbers(raw));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    if (typeof onResult === "function") onResult(null);
    try {
      const res = await fetch(`/api/financial?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error en la solicitud");
      if (typeof onResult === "function") onResult(data);
    } catch (err) {
      if (typeof onResult === "function") onResult({ found: false, error: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md">
      <label htmlFor="financial-query" className="text-sm font-medium text-foreground">
        Cédula de Identidad
      </label>
      <input
        id="financial-query"
        type="text"
        inputMode="numeric"
        value={query}
        onChange={handleChange}
        placeholder="Solo números..."
        className="border border-secondary/30 rounded px-3 py-2 text-foreground bg-background focus:ring-2 focus:ring-primary focus:border-primary"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded bg-primary text-white px-4 py-2 disabled:opacity-50 hover:bg-primary/90 transition-colors"
      >
        {loading ? "Buscando..." : "Buscar"}
      </button>
    </form>
  );
}
