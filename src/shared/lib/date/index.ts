export function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function formatDate(date: Date) {
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}

export function parseDate(value: string): Date | null {
  const match = value.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);

  if (!match) {
    return null;
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  const date = new Date(year, month - 1, day);

  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  return isValid ? date : null;
}

export function isSameDay(first: Date, second: Date) {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

export function isToday(date: Date) {
  return isSameDay(date, new Date());
}

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isDateDisabled(date: Date, minDate?: Date, maxDate?: Date) {
  const current = startOfDay(date).getTime();

  if (minDate && current < startOfDay(minDate).getTime()) {
    return true;
  }

  if (maxDate && current > startOfDay(maxDate).getTime()) {
    return true;
  }

  return false;
}

export function getMonthTitle(date: Date) {
  const title = new Intl.DateTimeFormat("ru-RU", {
    month: "long",
    year: "numeric",
  }).format(date);

  return title[0].toUpperCase() + title.slice(1);
}

export function getCalendarDays(monthDate: Date) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);

  const mondayBasedDay = (firstDayOfMonth.getDay() + 6) % 7;

  const calendarStartDate = new Date(year, month, 1 - mondayBasedDay);

  return Array.from({ length: 42 }, (_, index) => {
    return new Date(
      calendarStartDate.getFullYear(),
      calendarStartDate.getMonth(),
      calendarStartDate.getDate() + index,
    );
  });
}
