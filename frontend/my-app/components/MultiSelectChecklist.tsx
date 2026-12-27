"use client";

import { useState } from "react";

interface Props {
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
  searchable?: boolean;
  columns?: 1 | 2 | 3;
}

// Checkbox list for picking any number of options, with an optional search box.
// Long (searchable) lists show the picks as removable chips, and on phones the
// list scrolls inside its own box so the page doesn't become one long column.
export default function MultiSelectChecklist({
  options,
  selected,
  onChange,
  searchable = false,
  columns = 2,
}: Props) {
  const [query, setQuery] = useState("");
  const visible = query.trim()
    ? options.filter((o) => o.toLowerCase().includes(query.trim().toLowerCase()))
    : options;

  const toggle = (option: string) =>
    onChange(
      selected.includes(option)
        ? selected.filter((s) => s !== option)
        : [...selected, option],
    );

  const gridCols =
    columns === 3 ? "sm:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : "";

  const listBox = searchable
    ? "max-h-[22rem] overflow-y-auto rounded-xl border-[1.5px] border-gray-200 p-3 sm:max-h-none sm:overflow-visible sm:border-0 sm:p-0"
    : "";

  return (
    <div>
      {searchable && (
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="field-input mb-3"
        />
      )}
      {selected.length > 0 && (
        <p className="text-sm text-gray-600 mb-2">{selected.length} selected</p>
      )}
      {searchable && selected.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {selected.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggle(s)}
              className="inline-flex items-center gap-1.5 rounded-full bg-maroon-50 px-3 py-1.5 text-sm font-semibold text-maroon-700 hover:bg-maroon-100"
              aria-label={`Remove ${s}`}
            >
              {s} <span aria-hidden>×</span>
            </button>
          ))}
        </div>
      )}
      <div className={listBox}>
        <div className={`grid grid-cols-1 ${gridCols} gap-x-4 gap-y-0.5`}>
          {visible.map((option) => (
            <label
              key={option}
              className="flex items-center gap-3 py-1.5 text-lg text-gray-800 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => toggle(option)}
                className="w-5 h-5 shrink-0"
              />
              {option}
            </label>
          ))}
          {visible.length === 0 && (
            <p className="text-gray-600">No matches for &ldquo;{query}&rdquo;.</p>
          )}
        </div>
      </div>
    </div>
  );
}
