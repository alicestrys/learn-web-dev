import { DAYS_OF_WEEK, MONTHS_GENITIVE } from "../utils/date";

export default function TimeSlots({
  selectedDay,
  currentMonth,
  currentYear,
  selectedTime,
  slots,
  loading,
  error,
  onTimeClick,
}) {
  if (selectedDay === null) {
    return (
      <section className="card time">
        <div className="time__header">
          <h2 className="time__title">Время визита</h2>
        </div>
        <p className="time__note">Выберите день в календаре.</p>
      </section>
    );
  }

  const date = new Date(currentYear, currentMonth, selectedDay);
  const weekday = DAYS_OF_WEEK[date.getDay()];

  return (
    <section className="card time">
      <div className="time__header">
        <h2 className="time__title">Время визита</h2>
        <p className="time__date">
          {weekday.slice(0, 2)}, {selectedDay} {MONTHS_GENITIVE[currentMonth]}
        </p>
      </div>

      <p className="time__label">УТРО / ДЕНЬ</p>

      {loading && <p className="time__note">Загрузка слотов…</p>}
      {error && <p className="error-message">Ошибка: {error}</p>}

      {!loading && !error && (
        <div className="time__slots">
          {slots.map((slot) => {
            const busy = !slot.available;
            const isSelected = slot.time === selectedTime;

            let classes = "slot";
            if (busy) classes += " slot--busy";
            if (isSelected) classes += " slot--selected";

            return (
              <button
                key={slot.time}
                className={classes}
                disabled={busy}
                onClick={() => onTimeClick(slot.time)}
              >
                {slot.time}
              </button>
            );
          })}
        </div>
      )}

      {!loading && !error && (
        <p className="time__note">Время московское (UTC+3).</p>
      )}
    </section>
  );
}