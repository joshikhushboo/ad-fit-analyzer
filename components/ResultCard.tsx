"use client";

import { useState } from "react";

type Props = {
  title: string;
  value: string;
};

export default function ResultCard({ title, value }: Props) {
  const [expanded, setExpanded] = useState(false);

  const shortText =
    value.length > 180 ? value.slice(0, 180) + "..." : value;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-4">
      <h2 className="text-lg font-semibold text-blue-400 mb-2">
        {title}
      </h2>

      <p className="text-gray-300 leading-7">
        {expanded ? value : shortText}
      </p>

      {value.length > 180 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 text-blue-400 hover:underline"
        >
          {expanded ? "Show Less" : "Show More"}
        </button>
      )}
    </div>
  );
}