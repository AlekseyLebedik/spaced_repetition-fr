import { useState } from "react";

import { Autocomplete } from "@/shared/ui/autocomplete";
import { useDebounce } from "@/shared/lib/hooks/useDebounce";

type SearchItem = {
  id: number;
  title: string;
  description: string;
};

const mockResults: SearchItem[] = [
  {
    id: 1,
    title: "React",
    description: "JavaScript library",
  },
  {
    id: 2,
    title: "Redux Toolkit",
    description: "State manager",
  },
  {
    id: 3,
    title: "Tailwind CSS",
    description: "Utility-first CSS",
  },
];

export function GlobalSearch() {
  const [query, setQuery] = useState("");

  const debouncedQuery = useDebounce(query, 300);

  const results =
    debouncedQuery.length >= 2
      ? mockResults.filter((item) =>
          item.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
        )
      : [];

  return (
    <Autocomplete
      value={query}
      onChange={setQuery}
      options={results}
      getOptionId={(option) => option.id}
      getOptionLabel={(option) => option.title}
      minLength={2}
      placeholder="Поиск..."
      emptyText="Ничего не найдено"
      onSelect={(option) => {
        console.log("Selected:", option);
      }}
      renderOption={(option) => (
        <div className="flex flex-col">
          <span className="font-medium">{option.title}</span>
          <span className="text-xs text-zinc-500">{option.description}</span>
        </div>
      )}
    />
  );
}
