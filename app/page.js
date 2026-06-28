"use client";
import { useState } from "react";

export default function Home() {
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleExplain = async () => {
    if (!error.trim()) return;
    setLoading(true);
    setResult("");

    const res = await fetch("/api/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error, language }),
    });

    const data = await res.json();
    setResult(data.explanation || "Something went wrong.");
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center px-4 py-16">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-2">🔍 Error Explainer</h1>
        <p className="text-center text-gray-400 mb-10">
          Paste any error message — get a plain English explanation + fix instantly.
        </p>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 mb-4 text-gray-300 focus:outline-none focus:border-blue-500"
        >
          <option value="">Select language / framework (optional)</option>
          <option>JavaScript</option>
          <option>TypeScript</option>
          <option>Python</option>
          <option>React</option>
          <option>Next.js</option>
          <option>Node.js</option>
          <option>Java</option>
          <option>C++</option>
        </select>

        <textarea
          value={error}
          onChange={(e) => setError(e.target.value)}
          placeholder="Paste your error message here..."
          rows={6}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none mb-4"
        />

        <button
          onClick={handleExplain}
          disabled={loading || !error.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
        >
          {loading ? "Explaining..." : "Explain Error →"}
        </button>

        {result && (
          <div className="mt-8 bg-gray-800 border border-gray-700 rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Explanation</h2>
              <button
                onClick={handleCopy}
                className="text-sm bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-md transition"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</p>
          </div>
        )}
      </div>
    </main>
  );
}