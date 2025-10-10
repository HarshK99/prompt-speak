// components/TopicInput.tsx
import React from "react";

export function TopicInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">Topic</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder='e.g. "Do failures make you stronger?"'
        className="w-full rounded-md border px-3 py-2"
      />
    </div>
  );
}
