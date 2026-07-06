// src/shared/ui/autocomplete/ui/Autocomplete.tsx

import { useState } from "react";
import type { AutocompleteProps } from "../model/types";

export function Autocomplete<T>({
  value,
  onChange,
  options,
  getOptionId,
  getOptionLabel,
  onSelect,
  placeholder = "Search...",
  isLoading = false,
  disabled = false,
  minLength = 1,
  emptyText = "The search is empty..",
  renderOption,
}: AutocompleteProps<T>) {
  const [isOpen, setIsOpen] = useState(false);

  const canShowDropdown = isOpen && value.trim().length >= minLength;
  const hasOptions = options.length > 0;

  const handleSelect = (option: T) => {
    onSelect(option);
    onChange(getOptionLabel(option));
    setIsOpen(false);
  };

  return (
    <div className="relative w-full">
      <input
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onFocus={() => setIsOpen(true)}
        onChange={(event) => {
          onChange(event.target.value);
          setIsOpen(true);
        }}
        className={[
          "w-full truncate border border-zinc-200 bg-white px-4 py-3 text-sm",
          "text-zinc-900 outline-none transition",
          "placeholder:text-zinc-400",
          "focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100",
          "disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400",
          "sm:text-base",
          canShowDropdown ? "rounded-t-sm rounded-b-none" : "rounded-sm",
        ].join(" ")}
      />

      {canShowDropdown && (
        <div className="absolute left-0 right-0 z-50 mt-1 max-h-64 overflow-y-auto rounded-t-none rounded-b-sm border border-zinc-200 bg-white p-1 shadow-lg">
          {isLoading && (
            <div className="px-3 py-3 text-sm text-zinc-500">Загрузка...</div>
          )}

          {!isLoading && !hasOptions && (
            <div className="px-3 py-3 text-sm text-zinc-500">{emptyText}</div>
          )}

          {!isLoading &&
            hasOptions &&
            options.map((option) => (
              <button
                key={getOptionId(option)}
                type="button"
                onClick={() => handleSelect(option)}
                className="
                  flex w-full items-center rounded-lg px-3 py-2 text-left text-sm
                  text-zinc-900 transition
                  hover:bg-zinc-100 active:bg-zinc-200
                "
              >
                {renderOption ? renderOption(option) : getOptionLabel(option)}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
