"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchMessage() {
    setLoading(true);

    try {
      const response = await fetch("/api/hello");

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      setMessage(data.message);
    } catch (error) {
      console.error(error);
      setMessage("Could not connect to backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">
        Next.js + FastAPI
      </h1>

      <button
        onClick={fetchMessage}
        disabled={loading}
        className="mt-5 rounded bg-blue-600 px-4 py-2 text-white"
      >
        {loading ? "Loading..." : "Contact Backend"}
      </button>

      <p className="mt-5">
        {message}
      </p>
    </main>
  );
}