import "./Hero.scss";

const heroStats = [
  { value: "5+", label: "лет опыта" },
  { value: "1000+", label: "довольных клиентов" },
  { value: "4.9", label: "средний рейтинг" },
];

const heroHighlights = [
  "Аккуратные стрижки",
  "Уход за бородой",
  "Удобная запись",
];

const whatsappMessage = "Здравствуйте! Я хочу записаться в Tokmok Barber.";
const whatsappLink = `https://wa.me/996703636766?text=${encodeURIComponent(whatsappMessage)}`;

export const Hero = () => {
  return (
    <section id="hero" aria-label="Барбершоп в Токмоке">
      <div className="container">
        <div className="hero">
          <div
            className="hero__content"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <span
              className="hero__subtitle"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              Premium barbershop • Токмок
            </span>

            <h1 className="hero__title" data-aos="fade-up" data-aos-delay="250">
              Барбершоп в Токмоке — <span>мужские стрижки, борода и стиль</span>
            </h1>

            <p className="hero__desc" data-aos="fade-up" data-aos-delay="350">
              Современный барбершоп в Токмоке. Мужские стрижки, оформление
              бороды, уход за усами и комфортная онлайн запись через WhatsApp.
              Подберем удобное время быстро.
            </p>

            <div
              className="hero__actions"
              data-aos="fade-up"
              data-aos-delay="450"
            >
              <a
                href="#contact"
                // target="_blank"
                rel="noopener noreferrer"
                className="hero__btn hero__btn--primary"
                aria-label="Записаться в WhatsApp"
              >
                Записаться онлайн
              </a>

              <a href="#services" className="hero__btn hero__btn--secondary">
                Смотреть услуги
              </a>
            </div>

            <div
              className="hero__highlights"
              data-aos="fade-up"
              data-aos-delay="550"
            >
              {heroHighlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="hero__stats">
              {heroStats.map((item, index) => (
                <div
                  className="hero__stat"
                  key={item.label}
                  data-aos="zoom-in"
                  data-aos-delay={650 + index * 100}
                >
                  <h3>{item.value}</h3>
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="hero__visual"
            data-aos="fade-left"
            data-aos-delay="250"
          >
            <div className="hero__image-card">
              <div
                className="hero__badge"
                data-aos="zoom-in"
                data-aos-delay="350"
              >
                Barber Service
              </div>

              <div
                className="hero__floating hero__floating--top"
                data-aos="fade-down"
                data-aos-delay="500"
              >
                <span>Top Master</span>
              </div>

              <div
                className="hero__info-card"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <h2 className="hero__info-title">Ближайшая запись</h2>

                <div className="hero__info-grid">
                  <div className="hero__info-item">
                    <p>Формат</p>
                    <strong>WhatsApp запись</strong>
                  </div>

                  <div className="hero__info-item">
                    <p>Мастер</p>
                    <strong>Дежурный</strong>
                  </div>

                  <div className="hero__info-item">
                    <p>Город</p>
                    <strong>Токмок</strong>
                  </div>

                  <div className="hero__info-item">
                    <p>Ответ</p>
                    <strong>5–10 мин</strong>
                  </div>
                </div>

                <div className="hero__card-actions">
                  <a
                    href="#contact"
                    // target="_blank"
                    rel="noopener noreferrer"
                    className="hero__card-btn hero__card-btn--primary"
                    aria-label="Быстро записаться через WhatsApp"
                  >
                    Быстро записаться
                  </a>

                  <a
                    href="#services"
                    className="hero__card-btn hero__card-btn--secondary"
                  >
                    Смотреть услуги
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
