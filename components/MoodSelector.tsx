// components/MoodSelector.tsx
import React from "react";

export type Mood = "funny" | "emotional" | "logical" | "inspirational";

interface MoodSelectorProps {
  selected: Mood;
  onSelect: (m: Mood) => void;
}

export function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  const options: { key: Mood; label: string }[] = [
    { key: "funny", label: "Funny" },
    { key: "emotional", label: "Emotional" },
    { key: "logical", label: "Logical" },
    { key: "inspirational", label: "Inspirational" },
  ];

  return (
    <div>
      {/* Label above the buttons */}
      <label className="block text-sm font-medium mb-2 text-gray-700">
        Mood
      </label>

      {/* Buttons list */}
      <div className="flex gap-2 flex-wrap">
        {options.map((o) => {
          const isSelected = selected === o.key;

          return (
            <button
              key={o.key}
              type="button"
              onClick={() => onSelect(o.key)}
              className={`px-4 py-2 rounded-md border text-sm font-medium transition-all duration-150
                ${
                  isSelected
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
