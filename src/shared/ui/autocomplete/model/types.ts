import type { ReactNode } from "react";

export type AutocompleteOptionId = string | number;

export type AutocompleteProps<T> = {
  value: string;
  onChange: (value: string) => void;

  options: T[];
  getOptionId: (option: T) => AutocompleteOptionId;
  getOptionLabel: (option: T) => string;

  onSelect: (option: T) => void;

  placeholder?: string;
  isLoading?: boolean;
  disabled?: boolean;
  minLength?: number;
  emptyText?: string;

  renderOption?: (option: T) => ReactNode;
};
