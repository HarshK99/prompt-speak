// components/TopicTypeSelector.tsx
import React from "react";

export type TopicType = "abstract" | "personal" | "opinion" | "situational";

export function TopicTypeSelector({ selected, onSelect }: { selected: TopicType; onSelect: (t: TopicType) => void }) {
  const options: { key: TopicType; label: string }[] = [
    { key: "abstract", label: "Abstract" },
    { key: "personal", label: "Personal" },
    { key: "opinion", label: "Opinion" },
    { key: "situational", label: "Situational" },
  ];

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Topic type</label>
      <div className="flex gap-2 flex-wrap">
        {options.map((o) => (
          <button
            key={o.key}
            onClick={() => onSelect(o.key)}
            className={`px-3 py-1 rounded-md border ${selected === o.key ? "bg-primary text-white" : ""}`}
            type="button"
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
