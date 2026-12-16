import { DAYS_OF_WEEK, MONTHS_GENITIVE } from "../utils/date";

export default function BottomBar({ 
  selectedDay, 
  currentMonth, 
  currentYear, 
  selectedTime 
}) {
  if (selectedDay === null) {
    return (
      <div className="bottom-bar">
        <span className="bottom-bar__text">Выберите день</span>
        <button className="btn btn--accent bottom-bar__btn" disabled>Далее →</button>
      </div>
    );
  }

  const date = new Date(currentYear, currentMonth, selectedDay);
  const weekday = DAYS_OF_WEEK[date.getDay()];
  const dateStr = `${weekday}, ${selectedDay} ${MONTHS_GENITIVE[currentMonth]} ${currentYear}`;

  return (
    <div className="bottom-bar">
      <span className="bottom-bar__text">
        {selectedTime ? `${dateStr} • ${selectedTime}` : `${dateStr} • время не выбрано`}
      </span>
      <button 
        className="btn btn--accent bottom-bar__btn" 
        disabled={!selectedTime}
      >
        Далее →
      </button>
    </div>
  );
}