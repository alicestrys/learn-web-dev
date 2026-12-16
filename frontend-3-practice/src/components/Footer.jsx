export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__col">
          <p className="footer__logo">КОНТУР.</p>
          <p className="footer__text">Барбершоп на Садовой</p>
          <p className="footer__copy">© 2026. Все права защищены.</p>
        </div>
        <div className="footer__col">
          <p className="footer__title">КОНТАКТЫ</p>
          <p className="footer__text">📍 ул. Садовая, 15, Москва</p>
          <p className="footer__text">📞 +7 (495) 123-45-67</p>
        </div>
        <div className="footer__col">
          <p className="footer__title">РЕЖИМ РАБОТЫ</p>
          <p className="footer__text">Пн–Пт: 9:00 – 21:00</p>
          <p className="footer__text">Сб–Вс: 10:00 – 19:00</p>
        </div>
        <div className="footer__col footer__col--right">
          <a href="#" className="footer__link">Записаться ↗</a>
        </div>
      </div>
    </footer>
  );
}