import { MONTHS_NOMINATIVE, buildCalendarGrid, isDateSelectable } from "../utils/date";

export default function Calendar({
  currentYear,
  currentMonth,
  selectedDay,
  onDayClick,
  onPrevMonth,
  onNextMonth,
  today,
}) {
  const weeks = buildCalendarGrid(currentYear, currentMonth);
  const monthName = MONTHS_NOMINATIVE[currentMonth];

  const note =
    currentMonth === 5 && currentYear === 2026
      ? "ЗАПИСЬ НА 18–21 ИЮНЯ"
      : "";

  return (
    <section className="card calendar">
      <div className="calendar__header">
        <button className="calendar__nav" onClick={onPrevMonth} aria-label="Предыдущий месяц">‹</button>
        <h2 className="calendar__month">{monthName} {currentYear}</h2>
        <button className="calendar__nav" onClick={onNextMonth} aria-label="Следующий месяц">›</button>
      </div>

      {note && <span className="calendar__note">{note}</span>}

      <div className="calendar__weekdays">
        <span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span>
      </div>

      <div className="calendar__days">
        {weeks.map((week, wi) =>
          week.map((day, di) => {
            if (day === null) {
              return <span key={`e-${wi}-${di}`} className="calendar__day calendar__day--empty" />;
            }

            const selectable = isDateSelectable(day, currentMonth, currentYear, today);
            const isSelected = day === selectedDay;

            let classes = "calendar__day";
            if (!selectable) classes += " calendar__day--disabled";
            if (selectable) classes += " calendar__day--free";
            if (isSelected) classes += " calendar__day--selected";

            return (
              <span
                key={`${wi}-${di}`}
                className={classes}
                onClick={() => selectable && onDayClick(day)}
              >
                {day}
              </span>
            );
          })
        )}
      </div>
    </section>
  );
}