export type DatePickerProps = {
  value: Date | null;
  onChange: (date: Date | null) => void;

  placeholder?: string;
  disabled?: boolean;

  minDate?: Date;
  maxDate?: Date;

  error?: string;
  label?: string;
};
