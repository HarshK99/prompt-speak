// components/MoodSelector.tsx
import React from "react";

export type Mood = "funny" | "emotional" | "logical" | "inspirational";

export function MoodSelector({ selected, onSelect }: { selected: Mood; onSelect: (m: Mood) => void }) {
  const options: { key: Mood; label: string }[] = [
    { key: "funny", label: "Funny" },
    { key: "emotional", label: "Emotional" },
    { key: "logical", label: "Logical" },
    { key: "inspirational", label: "Inspirational" },
  ];

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Mood</label>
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
