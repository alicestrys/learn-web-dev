import { useState } from "react";
import { TODAY } from "./utils/date";
import Header from "./components/Header";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import VisitCard from "./components/VisitCard";
import BottomBar from "./components/BottomBar";
import Footer from "./components/Footer";

const INITIAL_SLOTS = [
  { time: "10:00" },
  { time: "11:30" },
  { time: "13:00" },
  { time: "15:30" },
  { time: "16:30" },
  { time: "17:30" },
];

export default function App() {
  // --- Состояние ---
  const [currentYear, setCurrentYear] = useState(TODAY.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(TODAY.getMonth());
  const [selectedDay, setSelectedDay] = useState(TODAY.getDate());
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots] = useState(INITIAL_SLOTS);

  // --- Обработчики ---
  const handleDayClick = (day) => {
    setSelectedDay(day);
    setSelectedTime(null); // Сброс времени при смене дня
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
  };

  const handlePrevMonth = () => {
    let newMonth = currentMonth - 1;
    let newYear = currentYear;
    if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    }
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    // Сбрасываем день, если он стал недоступным
    if (selectedDay && !isDayValid(selectedDay, newMonth, newYear)) {
      setSelectedDay(null);
      setSelectedTime(null);
    }
  };

  const handleNextMonth = () => {
    let newMonth = currentMonth + 1;
    let newYear = currentYear;
    if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    }
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
    if (selectedDay && !isDayValid(selectedDay, newMonth, newYear)) {
      setSelectedDay(null);
      setSelectedTime(null);
    }
  };

  // Вспомогательная проверка (чтобы не тянуть isDateSelectable в App)
  const isDayValid = (day, month, year) => {
    const date = new Date(year, month, day);
    const today = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
    return date >= today;
  };

  // --- Рендер ---
  return (
    <>
      <Header />
      
      <main className="main">
        <div className="main__container">
          
          <div className="steps">
            <a href="#" className="steps__back">← Назад</a>
            <div className="steps__list">
              <span className="steps__item steps__item--done">Мастер</span>
              <span className="steps__item steps__item--done">Услуга</span>
              <span className="steps__item steps__item--active">3 Дата и время</span>
              <span className="steps__item">4 Контакты</span>
              <span className="steps__item">5 Подтверждение</span>
            </div>
          </div>

          <span className="overline">ОНЛАЙН-ЗАПИСЬ / ШАГ 03</span>
          <h1 className="page-title">Дата и время</h1>
          <p className="page-subtitle">Выберите день, затем нажмите на свободное время.</p>

          <div className="booking">
            <Calendar 
              currentYear={currentYear}
              currentMonth={currentMonth}
              selectedDay={selectedDay}
              onDayClick={handleDayClick}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
            
            <TimeSlots 
              selectedDay={selectedDay}
              currentMonth={currentMonth}
              currentYear={currentYear}
              selectedTime={selectedTime}
              slots={slots}
              onTimeClick={handleTimeClick}
            />
            
            <VisitCard />
          </div>

          <BottomBar 
            selectedDay={selectedDay}
            currentMonth={currentMonth}
            currentYear={currentYear}
            selectedTime={selectedTime}
          />

        </div>
      </main>

      <Footer />
    </>
  );
}