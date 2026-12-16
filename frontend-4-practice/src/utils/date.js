// src/utils/date.js (полный файл)

export const MONTHS_NOMINATIVE = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

export const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря"
];

export const DAYS_OF_WEEK = [
  "Воскресенье", "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота"
];

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

// Теперь today передаётся вторым аргументом.
// Если не передан — используем 18 июня 2026 (для обратной совместимости).
const DEFAULT_TODAY = { day: 18, month: 5, year: 2026 };

export function isDateSelectable(day, month, year, today = DEFAULT_TODAY) {
  const date = new Date(year, month, day);
  const t = new Date(today.year, today.month, today.day);
  return date >= t;
}

export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = getDaysInMonth(year, month);

  let startOffset = firstDay.getDay() - 1;
  if (startOffset < 0) startOffset = 6;

  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}