// src/utils/date.js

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

// Фиксируем "сегодня" для удобства проверки (18 июня 2026)
export const TODAY = new Date(2026, 5, 18);

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function isDateSelectable(day, month, year, todayDate = TODAY) {
  const date = new Date(year, month, day);
  const today = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate());
  return date >= today;
}

/**
 * Возвращает массив недель (каждая — массив из 7 элементов).
 * null — пустая ячейка.
 */
export function buildCalendarGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = getDaysInMonth(year, month);

  // getDay(): 0 = Вс. Приводим к Пн = 0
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