// ==============================
// 1. ДАННЫЕ
// ==============================
const MONTHS_NOMINATIVE = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];
const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря"
];
const DAYS_OF_WEEK = [
  "Воскресенье", "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота"
];

// Захардкоженные слоты (можно заменить на функцию)
const ALL_SLOTS = ["10:00", "11:30", "13:00", "15:30", "16:30", "17:30"];

// «Сегодня» — фиксируем для удобства проверки.
// В реальном проекте: const TODAY = new Date();
const TODAY = new Date(2026, 5, 18); // 18 июня 2026

// ==============================
// 2. СОСТОЯНИЕ
// ==============================
const state = {
  currentYear: TODAY.getFullYear(),
  currentMonth: TODAY.getMonth(), // 0-индексный
  selectedDay: TODAY.getDate(),
  selectedTime: null,
  slots: [...ALL_SLOTS],
};

// ==============================
// 3. ЧИСТЫЕ ФУНКЦИИ
// ==============================
function compareDates(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function isDateSelectable(day, month, year) {
  const date = new Date(year, month, day);
  const today = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
  return date >= today;
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Возвращает массив недель (каждая — массив из 7 элементов).
 * null — пустая ячейка.
 */
function buildCalendarGrid(year, month) {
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

// ==============================
// 4. РЕНДЕР
// ==============================
const calendarMonthEl = document.getElementById("calendarMonth");
const calendarDaysEl = document.getElementById("calendarDays");
const calendarNoteEl = document.getElementById("calendarNote");
const timeDateEl = document.getElementById("timeDate");
const timeSlotsEl = document.getElementById("timeSlots");
const bottomBarTextEl = document.getElementById("bottomBarText");
const nextBtn = document.getElementById("nextBtn");

function renderCalendar() {
  const { currentYear, currentMonth, selectedDay } = state;

  calendarMonthEl.textContent =
    `${MONTHS_NOMINATIVE[currentMonth]} ${currentYear}`;

  const weeks = buildCalendarGrid(currentYear, currentMonth);

  let html = "";
  weeks.forEach(week => {
    week.forEach(day => {
      if (day === null) {
        html += `<span class="calendar__day calendar__day--empty"></span>`;
        return;
      }
      const selectable = isDateSelectable(day, currentMonth, currentYear);
      const isSelected = day === selectedDay;

      const classes = ["calendar__day"];
      if (!selectable) classes.push("calendar__day--disabled");
      if (selectable) classes.push("calendar__day--free");
      if (isSelected) classes.push("calendar__day--selected");

      html += `<span class="${classes.join(" ")}" data-day="${day}">${day}</span>`;
    });
  });

  calendarDaysEl.innerHTML = html;

  // Навешиваем обработчики заново после перерисовки
  calendarDaysEl.querySelectorAll(".calendar__day--free").forEach(el => {
    el.addEventListener("click", onDayClick);
  });

  // Заметка про запись (пример: для июня)
  if (currentMonth === 5 && currentYear === 2026) {
    calendarNoteEl.textContent = "ЗАПИСЬ НА 18–21 ИЮНЯ";
  } else {
    calendarNoteEl.textContent = "";
  }
}

function renderTimeSlots() {
  const { selectedDay, currentMonth, currentYear, selectedTime, slots } = state;

  // Заголовок даты
  const weekday = new Date(currentYear, currentMonth, selectedDay).getDay();
  timeDateEl.textContent =
    `${DAYS_OF_WEEK[weekday].slice(0, 2)}, ${selectedDay} ${MONTHS_GENITIVE[currentMonth]}`;

  // Слоты
  let html = "";
  slots.forEach(time => {
    const busy = isSlotBusy(time, selectedDay, currentMonth, currentYear);
    const isSelected = time === selectedTime;
    const classes = ["slot"];
    if (busy) classes.push("slot--busy");
    if (isSelected) classes.push("slot--selected");
    html += `<button class="${classes.join(" ")}" data-time="${time}" ${busy ? "disabled" : ""}>${time}</button>`;
  });
  timeSlotsEl.innerHTML = html;

  timeSlotsEl.querySelectorAll(".slot:not(:disabled)").forEach(el => {
    el.addEventListener("click", onTimeSlotClick);
  });
}

// Простая логика «занятости»: например, 17:30 занято всегда
function isSlotBusy(time) {
  return time === "17:30";
}

// ==============================
// 5. ОБРАБОТЧИКИ
// ==============================
function onDayClick(event) {
  const day = Number(event.currentTarget.dataset.day);
  if (!isDateSelectable(day, state.currentMonth, state.currentYear)) return;

  state.selectedDay = day;
  state.selectedTime = null; // сброс времени при смене дня
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function onTimeSlotClick(event) {
  const time = event.currentTarget.dataset.time;
  state.selectedTime = time;
  renderTimeSlots();
  updateBottomBar();
}

function setupMonthNavigation() {
  document.getElementById("prevMonth").addEventListener("click", () => {
    let m = state.currentMonth - 1;
    let y = state.currentYear;
    if (m < 0) { m = 11; y -= 1; }
    state.currentMonth = m;
    state.currentYear = y;
    // Если выбранный день недоступен — сбрасываем
    if (!isDateSelectable(state.selectedDay, m, y)) {
      state.selectedDay = null;
      state.selectedTime = null;
    }
    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
  });

  document.getElementById("nextMonth").addEventListener("click", () => {
    let m = state.currentMonth + 1;
    let y = state.currentYear;
    if (m > 11) { m = 0; y += 1; }
    state.currentMonth = m;
    state.currentYear = y;
    if (!isDateSelectable(state.selectedDay, m, y)) {
      state.selectedDay = null;
      state.selectedTime = null;
    }
    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
  });
}

// ==============================
// 6. НИЖНЯЯ ПАНЕЛЬ
// ==============================
function updateBottomBar() {
  const { selectedDay, currentMonth, currentYear, selectedTime } = state;

  if (selectedDay === null) {
    bottomBarTextEl.textContent = "Выберите день";
    nextBtn.disabled = true;
    return;
  }

  const date = new Date(currentYear, currentMonth, selectedDay);
  const weekday = DAYS_OF_WEEK[date.getDay()];
  const dateStr = `${weekday}, ${selectedDay} ${MONTHS_GENITIVE[currentMonth]} ${currentYear}`;

  if (selectedTime) {
    bottomBarTextEl.textContent = `${dateStr} • ${selectedTime}`;
    nextBtn.disabled = false;
  } else {
    bottomBarTextEl.textContent = `${dateStr} • время не выбрано`;
    nextBtn.disabled = true;
  }
}

// ==============================
// 7. ИНИЦИАЛИЗАЦИЯ
// ==============================
function init() {
  // День по умолчанию — сегодня, если доступен
  state.selectedDay = TODAY.getDate();
  state.selectedTime = null;

  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
  setupMonthNavigation();
}

document.addEventListener("DOMContentLoaded", init);