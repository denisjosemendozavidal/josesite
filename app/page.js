"use client";

import { useState } from "react";
import FinancialForm from "../components/home/FinancialForm";
import FinancialResults from "../components/home/FinancialResults";

export default function HomePage() {
  const [searchResult, setSearchResult] = useState(null);

  return (
    <main className="min-h-screen">
      <section className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-semibold mb-8 text-primary">Inicio</h1>
        <FinancialForm onResult={setSearchResult} />
        <FinancialResults result={searchResult} />
      </section>
    </main>
  );
}
