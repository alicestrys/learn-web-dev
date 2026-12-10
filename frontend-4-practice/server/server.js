// server/server.js
import { today, getSlotsForDate } from "./database.js";

const DELAY_MS = 600;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Экспорт по умолчанию — функция, принимающая и возвращающая middleware
export default function apiMiddleware(req, res, next) {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/api/booking/today") {
    delay(DELAY_MS).then(() => {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(today));
    });
    return;
  }

  if (url.pathname === "/api/slots") {
    const day = Number(url.searchParams.get("day"));
    const month = Number(url.searchParams.get("month"));
    const year = Number(url.searchParams.get("year"));

    if (!day || !year || Number.isNaN(month)) {
      res.statusCode = 400;
      res.end(JSON.stringify({ error: "Bad request" }));
      return;
    }

    delay(DELAY_MS).then(() => {
      const slots = getSlotsForDate(day, month, year);
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ date: { day, month, year }, slots }));
    });
    return;
  }

  next();
}