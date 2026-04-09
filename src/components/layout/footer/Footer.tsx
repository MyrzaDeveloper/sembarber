import "./Footer.scss";

const phone = "996703636766";

const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent(
  "Здравствуйте! Я хочу записаться в Sem Barber."
)}`;

export const Footer = () => {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer">
          <div className="footer__top">
            <div className="footer__col footer__brand">
              <div className="footer__logo">
                <div className="footer__logo-icon">S</div>
                <div>
                  <h3>Sem Barber</h3>
                  <p>Premium Barbershop • Токмок</p>
                </div>
              </div>

              <p className="footer__desc">
                Мужские стрижки, борода и стиль. Работаю лично с каждым
                клиентом, создавая аккуратный и уверенный образ.
              </p>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__btn"
              >
                Написать в WhatsApp
              </a>
            </div>

            <div className="footer__col">
              <h4>Навигация</h4>
              <nav>
                <a href="#hero">Главная</a>
                <a href="#service">Услуги</a>
                <a href="#barber">Барбер</a>
                <a href="#reviews">Отзывы</a>
                <a href="#contact">Контакты</a>
              </nav>
            </div>

            <div className="footer__col">
              <h4>Контакты</h4>

              <div className="footer__contacts">
                <a href="tel:+996703636766">+996 (703) 636-766</a>
                <p>Токмок, центр города</p>
                {/* <p>Пн–Вс: 10:00–22:00</p> */}
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <p>© {new Date().getFullYear()} Sem Barber. Все права защищены.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};