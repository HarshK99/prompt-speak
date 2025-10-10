// components/TopicTypeSelector.tsx
import React from "react";

export type TopicType = "abstract" | "personal" | "opinion" | "situational";

interface TopicTypeSelectorProps {
  selected: TopicType;
  onSelect: (t: TopicType) => void;
}

export function TopicTypeSelector({ selected, onSelect }: TopicTypeSelectorProps) {
  const options: { key: TopicType; label: string }[] = [
    { key: "abstract", label: "Abstract" },
    { key: "personal", label: "Personal" },
    { key: "opinion", label: "Opinion" },
    { key: "situational", label: "Situational" },
  ];

  return (
    <div>
      <label className="block text-sm font-medium mb-2 text-gray-700">
        Topic Type
      </label>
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
