"use client";

import { useState } from "react";

export default function ReviewSubmitForm() {
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/reviews/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, body, rating }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit");
      setStatus("success");
      setAuthor("");
      setBody("");
      setRating(5);
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Tu nombre"
        className="border border-secondary/30 rounded px-3 py-2 focus:ring-2 focus:ring-primary focus:border-primary"
        required
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Tu reseña"
        className="border border-secondary/30 rounded px-3 py-2 min-h-[100px] focus:ring-2 focus:ring-primary focus:border-primary"
        required
      />
      <label className="flex items-center gap-2">
        <span>Valoración:</span>
        <input
          type="number"
          min={1}
          max={5}
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="border border-secondary/30 rounded px-2 py-1 w-16 focus:ring-2 focus:ring-primary focus:border-primary"
        />
      </label>
      <button type="submit" disabled={status === "sending"} className="rounded bg-primary text-white px-4 py-2 hover:bg-primary/90 transition-colors">
        {status === "sending" ? "Enviando..." : "Enviar reseña"}
      </button>
      {status === "success" && <p className="text-green-600 text-sm">¡Gracias! Tu reseña fue enviada.</p>}
      {status === "error" && <p className="text-primary text-sm">Algo salió mal. Inténtalo de nuevo.</p>}
    </form>
  );
}
