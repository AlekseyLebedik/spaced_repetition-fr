// src/shared/ui/date-picker/ui/DatePicker.tsx

import { useEffect, useMemo, useRef, useState } from "react";
import type { DatePickerProps } from "../model/types";
import {
  formatDate,
  getCalendarDays,
  getMonthTitle,
  isDateDisabled,
  isSameDay,
  isToday,
  parseDate,
} from "@shared/lib/date";

const WEEK_DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

export function DatePicker({
  value,
  onChange,
  placeholder = "дд.мм.гггг",
  disabled = false,
  minDate,
  maxDate,
  error,
  label,
}: DatePickerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value ? formatDate(value) : "");
  const [visibleMonth, setVisibleMonth] = useState(
    value ? new Date(value.getFullYear(), value.getMonth(), 1) : new Date(),
  );

  const calendarDays = useMemo(() => {
    return getCalendarDays(visibleMonth);
  }, [visibleMonth]);

  const parsedInputDate = parseDate(inputValue);

  const isInputInvalid =
    inputValue.length === 10 &&
    (!parsedInputDate || isDateDisabled(parsedInputDate, minDate, maxDate));

  useEffect(() => {
    setInputValue(value ? formatDate(value) : "");

    if (value) {
      setVisibleMonth(new Date(value.getFullYear(), value.getMonth(), 1));
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!rootRef.current) {
        return;
      }

      if (!rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value.replace(/[^\d.]/g, "").slice(0, 10);

    setInputValue(nextValue);
    setIsOpen(true);

    if (nextValue === "") {
      onChange(null);
      return;
    }

    const parsedDate = parseDate(nextValue);

    if (parsedDate && !isDateDisabled(parsedDate, minDate, maxDate)) {
      onChange(parsedDate);
      setVisibleMonth(
        new Date(parsedDate.getFullYear(), parsedDate.getMonth(), 1),
      );
    }
  };

  const handleInputBlur = () => {
    if (inputValue === "") {
      onChange(null);
      return;
    }

    const parsedDate = parseDate(inputValue);

    if (!parsedDate || isDateDisabled(parsedDate, minDate, maxDate)) {
      setInputValue(value ? formatDate(value) : "");
    }
  };

  const handleSelectDate = (date: Date) => {
    if (isDateDisabled(date, minDate, maxDate)) {
      return;
    }

    onChange(date);
    setInputValue(formatDate(date));
    setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    setIsOpen(false);
  };

  const handlePrevMonth = () => {
    setVisibleMonth((current) => {
      return new Date(current.getFullYear(), current.getMonth() - 1, 1);
    });
  };

  const handleNextMonth = () => {
    setVisibleMonth((current) => {
      return new Date(current.getFullYear(), current.getMonth() + 1, 1);
    });
  };

  return (
    <div ref={rootRef} className="relative w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-zinc-800">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type="text"
          value={inputValue}
          disabled={disabled}
          placeholder={placeholder}
          inputMode="numeric"
          onFocus={() => setIsOpen(true)}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          className={[
            "w-full truncate rounded-sm border border-zinc-200 bg-white px-4 py-3 pl-4 pr-14 text-sm text-zinc-900 outline-none transition",
            "placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400 sm:text-base",
            error || isInputInvalid
              ? "border-red-400 focus:border-red-400 focus:ring-red-100"
              : "border-zinc-200 focus:border-zinc-400 focus:ring-zinc-100",
          ].join(" ")}
        />
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen((current) => !current)}
          className="
            absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2
            items-center justify-center text-zinc-500 transition
            hover:text-zinc-900
            disabled:cursor-not-allowed disabled:text-zinc-300
          "
          aria-label="Открыть календарь"
        >
          <CalendarIcon />
        </button>
      </div>

      {(error || isInputInvalid) && (
        <p className="mt-1.5 text-xs text-red-500">
          {error || "Введите дату в формате дд.мм.гггг"}
        </p>
      )}

      {isOpen && !disabled && (
        <div
          className="
    absolute right-0 z-50 mt-1 w-[min(340px,calc(100vw-32px))]
    rounded-t-none rounded-b-sm
    border border-zinc-200 bg-white p-3 shadow-xl
  "
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="
                flex h-9 w-9 items-center justify-center rounded-lg
                text-zinc-600 transition hover:bg-zinc-100 active:bg-zinc-200
              "
              aria-label="Предыдущий месяц"
            >
              ←
            </button>

            <div className="text-sm font-semibold text-zinc-900">
              {getMonthTitle(visibleMonth)}
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              className="
                flex h-9 w-9 items-center justify-center rounded-lg
                text-zinc-600 transition hover:bg-zinc-100 active:bg-zinc-200
              "
              aria-label="Следующий месяц"
            >
              →
            </button>
          </div>

          <div className="grid w-full grid-cols-7 gap-1">
            {WEEK_DAYS.map((day) => (
              <div
                key={day}
                className="flex h-8 items-center justify-center text-xs font-medium text-zinc-400"
              >
                {day}
              </div>
            ))}

            {calendarDays.map((date) => {
              const isCurrentMonth =
                date.getMonth() === visibleMonth.getMonth();

              const selected = value ? isSameDay(date, value) : false;
              const today = isToday(date);
              const dateDisabled = isDateDisabled(date, minDate, maxDate);

              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  disabled={dateDisabled}
                  onClick={() => handleSelectDate(date)}
                  className={[
                    "flex aspect-square min-w-0 items-center justify-center rounded-sm text-sm transition",
                    "disabled:cursor-not-allowed disabled:opacity-30",
                    selected
                      ? "bg-zinc-900 font-semibold text-white"
                      : "text-zinc-800 hover:bg-zinc-100 active:bg-zinc-200",
                    !selected && today
                      ? "border border-zinc-300 font-semibold"
                      : "",
                    !selected && !isCurrentMonth ? "text-zinc-300" : "",
                  ].join(" ")}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg
      className="z-10 bg-white"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 3V6M17 3V6M4 9H20M6 5H18C19.1046 5 20 5.89543 20 7V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V7C4 5.89543 4.89543 5 6 5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
