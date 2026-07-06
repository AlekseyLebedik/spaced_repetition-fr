export type RepetitionTopic = {
  id: string | number;
  title: string;
  description?: string;
};

export type RepetitionSearchValue = {
  topicQuery: string;
  selectedTopic: RepetitionTopic | null;
  date: Date | null;
};

export type RepetitionSearchBoxProps = {
  value: RepetitionSearchValue;
  onChange: (value: RepetitionSearchValue) => void;

  topicOptions: RepetitionTopic[];
  isTopicsLoading?: boolean;
};
