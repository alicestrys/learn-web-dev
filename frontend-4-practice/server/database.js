// server/database.js

// «Сегодня» — 18 июня 2026 (как в вашем макете)
export const today = { day: 18, month: 5, year: 2026 };

// Два набора слотов
const slotsA = [
  { time: "10:00", available: true },
  { time: "11:30", available: true },
  { time: "13:00", available: true },
  { time: "15:30", available: true },
  { time: "16:30", available: true },
  { time: "17:30", available: false },
];

const slotsB = [
  { time: "10:00", available: true },
  { time: "11:30", available: false },
  { time: "13:00", available: true },
  { time: "15:30", available: true },
  { time: "16:30", available: false },
  { time: "17:30", available: true },
];

export function getSlotsForDate(day, month, year) {
  // Чётные дни — один набор, нечётные — другой.
  // Можно легко заменить на реальные данные.
  const isEven = day % 2 === 0;
  return isEven ? slotsA : slotsB;
}