import { useState, useEffect } from "react";
import { fetchToday, fetchSlots } from "./api";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Calendar from "./components/Calendar";
import TimeSlots from "./components/TimeSlots";
import VisitCard from "./components/VisitCard";
import BottomBar from "./components/BottomBar";

export default function App() {
  // --- «Сегодня» ---
  const [today, setToday] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  // --- Текущий просмотр календаря ---
  const [currentYear, setCurrentYear] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);

  // --- Слоты ---
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // --- Загрузка «сегодня» при монтировании ---
  useEffect(() => {
    let cancelled = false;
    setTodayLoading(true);
    setTodayError(null);

    fetchToday()
      .then((data) => {
        if (cancelled) return;
        setToday(data);
        setCurrentYear(data.year);
        setCurrentMonth(data.month);
        setSelectedDay(data.day);
      })
      .catch((err) => {
        if (cancelled) return;
        setTodayError(err.message);
      })
      .finally(() => {
        if (!cancelled) setTodayLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  // --- Загрузка слотов при смене дня ---
  useEffect(() => {
    if (selectedDay === null || currentMonth === null || currentYear === null) return;

    let cancelled = false;
    setSlotsLoading(true);
    setSlotsError(null);
    setSelectedTime(null); // сброс времени при смене дня

    fetchSlots({ day: selectedDay, month: currentMonth, year: currentYear })
      .then((data) => {
        if (cancelled) return;
        // Защита от гонок: проверяем, что ответ пришёл на актуальный день
        const d = data.date;
        if (d.day !== selectedDay || d.month !== currentMonth || d.year !== currentYear) return;
        setSlots(data.slots);
      })
      .catch((err) => {
        if (cancelled) return;
        setSlotsError(err.message);
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false);
      });

    return () => { cancelled = true; };
  }, [selectedDay, currentMonth, currentYear]);

  // --- Обработчики ---
  const handleDayClick = (day) => {
    setSelectedDay(day);
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
  };

  const handlePrevMonth = () => {
    let m = currentMonth - 1;
    let y = currentYear;
    if (m < 0) { m = 11; y -= 1; }
    setCurrentMonth(m);
    setCurrentYear(y);
    if (selectedDay && !isDayValid(selectedDay, m, y)) {
      setSelectedDay(null);
      setSelectedTime(null);
    }
  };

  const handleNextMonth = () => {
    let m = currentMonth + 1;
    let y = currentYear;
    if (m > 11) { m = 0; y += 1; }
    setCurrentMonth(m);
    setCurrentYear(y);
    if (selectedDay && !isDayValid(selectedDay, m, y)) {
      setSelectedDay(null);
      setSelectedTime(null);
    }
  };

  // Вспомогательная проверка (использует today с сервера)
  const isDayValid = (day, month, year) => {
    if (!today) return false;
    const date = new Date(year, month, day);
    const t = new Date(today.year, today.month, today.day);
    return date >= t;
  };

  // --- Рендер ---
  // Пока грузится «сегодня» — заглушка
  if (todayLoading) {
    return (
      <>
        <Header />
        <main className="main">
          <div className="main__container">
            <p className="loading-message">Загрузка…</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (todayError) {
    return (
      <>
        <Header />
        <main className="main">
          <div className="main__container">
            <p className="error-message">Ошибка: {todayError}</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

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
              today={today}
            />
            <TimeSlots
              selectedDay={selectedDay}
              currentMonth={currentMonth}
              currentYear={currentYear}
              selectedTime={selectedTime}
              slots={slots}
              loading={slotsLoading}
              error={slotsError}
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