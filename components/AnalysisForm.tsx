"use client";

import { useState } from "react";
import ResultCard from "@/components/ResultCard";

export default function AnalysisForm() {
  const [adCopy, setAdCopy] = useState("");
  const [landingUrl, setLandingUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!adCopy.trim() || !landingUrl.trim()) {
  setError("Please enter both Ad Copy and Landing Page URL.");
  return;
}
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          adCopy,
          landingUrl,
        }),
      });

      const data = await response.json();

      try {
        const parsed = JSON.parse(
          data.result.replace("```json", "").replace("```", "")
        );

        setResult(parsed);
      } catch {
        setError("Couldn't parse AI response.");
      }
    } catch (error) {
      console.error(error);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 max-w-3xl mx-auto bg-slate-900 p-6 rounded-xl border border-slate-800">

      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Ad Copy
        </label>

        <textarea
          value={adCopy}
          onChange={(e) => setAdCopy(e.target.value)}
          placeholder="Paste your ad copy here..."
          className="w-full h-40 rounded-lg bg-slate-800 p-4 outline-none"
        />
      </div>

      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Landing Page URL
        </label>

        <input
          type="text"
          value={landingUrl}
          onChange={(e) => setLandingUrl(e.target.value)}
          placeholder="https://example.com"
          className="w-full rounded-lg bg-slate-800 p-4 outline-none"
        />
      </div>

      <button
       disabled={loading}
        onClick={handleAnalyze}
       className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 py-3 rounded-lg font-semibold"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {error && (
        <div className="mt-6 bg-red-600 text-white p-4 rounded-lg">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8">

          <div
  className={`rounded-xl p-6 text-center mb-6 ${
    result.score >= 80
      ? "bg-green-600"
      : result.score >= 50
      ? "bg-yellow-500"
      : "bg-red-600"
  }`}
>
            <h2 className="text-xl font-bold">Match Score</h2>

            <p className="text-5xl font-bold mt-3">
              {result.score}/100
            </p>
            <p className="mt-3 text-lg font-semibold">
  {result.score >= 80
    ? "🟢 Excellent Match"
    : result.score >= 50
    ? "🟡 Partial Match"
    : "🔴 Poor Match"}
</p>
          </div>
<h2 className="text-3xl font-bold text-center mb-6">
  Analysis Report
</h2>
          <ResultCard
            title="Persona Match"
            value={result.personaMatch}
          />

          <ResultCard
            title="Offer Match"
            value={result.offerMatch}
          />

          <ResultCard
            title="Trust Signals"
            value={result.trustSignals}
          />

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 mt-4">
            <h2 className="text-lg font-semibold text-blue-400 mb-4">
              Recommendations
            </h2>

            <ul className="list-disc ml-6 space-y-3">
              {result.recommendations.map(
                (item: string, index: number) => (
                  <li key={index}>{item}</li>
                )
              )}
            </ul>
          </div>

        </div>
      )}

    </div>
  );
}