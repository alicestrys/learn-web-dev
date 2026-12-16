export default function VisitCard() {
  return (
    <aside className="visit-card">
      <p className="visit-card__label">ВАШ ВИЗИТ</p>
      
      <div className="visit-card__group">
        <p className="visit-card__label">МАСТЕР</p>
        <p className="visit-card__value">Дмитрий Волков</p>
      </div>
      
      <div className="visit-card__group">
        <p className="visit-card__label">УСЛУГА</p>
        <p className="visit-card__value">Стрижка + борода</p>
      </div>
      
      <div className="visit-card__group">
        <p className="visit-card__label">К ОПЛАТЕ</p>
        <p className="visit-card__price">2 200 ₽</p>
      </div>
      
      <p className="visit-card__address">ул. Садовая, 15, Москва</p>
    </aside>
  );
}   