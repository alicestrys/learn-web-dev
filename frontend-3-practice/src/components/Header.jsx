export default function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <a href="#" className="logo">КОНТУР.</a>
        <nav className="nav">
          <a href="#" className="nav__link">Услуги</a>
          <a href="#" className="nav__link">Команда</a>
          <a href="#" className="nav__link">Отзывы</a>
          <a href="#" className="nav__link">Контакты</a>
        </nav>
        <a href="#" className="btn btn--accent">На главную ↗</a>
      </div>
    </header>
  );
}