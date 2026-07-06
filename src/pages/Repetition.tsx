import { useMemo, useState } from "react";
import {
  RepetitionSearchBox,
  type RepetitionSearchValue,
  type RepetitionTopic,
} from "@/features/repetition-search";

const topics: RepetitionTopic[] = [
  {
    id: 1,
    title: "React hooks",
    description: "useState, useEffect, useMemo",
  },
  {
    id: 2,
    title: "Redux Toolkit",
    description: "slice, store, async thunks",
  },
  {
    id: 3,
    title: "Английские слова",
    description: "spaced repetition vocabulary",
  },
];

export function RepetitionsPage() {
  const [search, setSearch] = useState<RepetitionSearchValue>({
    topicQuery: "",
    selectedTopic: null,
    date: null,
  });

  const filteredTopics = useMemo(() => {
    const query = search.topicQuery.trim().toLowerCase();

    if (!query) {
      return topics;
    }

    return topics.filter((topic) => topic.title.toLowerCase().includes(query));
  }, [search.topicQuery]);

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-6">
      <RepetitionSearchBox
        value={search}
        onChange={setSearch}
        topicOptions={filteredTopics}
      />
    </main>
  );
}
