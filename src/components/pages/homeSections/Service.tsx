"use client";
import "./Service.scss";

type ServiceItem = {
  title: string;
  price: string;
};

const services: ServiceItem[] = [
  {
    title: "Мужская стрижка",
    price: "300 сом",
  },
  {
    title: "Стрижка + борода",
    price: "450 сом",
  },
  {
    title: "Оформление бороды",
    price: "150 сом",
  },
  {
    title: "Обучение стрижке",
    price: "самовызов",
  },
];

export const Service = () => {
  const phone = "996703636766";

  const handleWhatsApp = (service: string) => {
    const message =
      service === "Обучение стрижке"
        ? "Здравствуйте! Я хочу получить информацию об обучении стрижке."
        : `Здравствуйте! Я хочу записаться на услугу ${service}.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="services" aria-label="Услуги барбершопа">
      <div className="container">
        <div className="service">
          <div className="service__top" data-aos="fade-up">
            <span>Услуги</span>
            <h2>Наши услуги и цены</h2>
            <p>
              Мужские стрижки, борода, комплексный уход и обучение стрижке в
              Токмоке. Быстрая запись через WhatsApp.
            </p>
          </div>

          <div className="service__list">
            {services.map((item, index) => (
              <div
                className={`service__card ${
                  item.title === "Обучение стрижке"
                    ? "service__card--accent"
                    : ""
                }`}
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={index * 120}
              >
                <div className="service__info">
                  <h3>{item.title}</h3>
                  <p>{item.price}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleWhatsApp(item.title)}
                  className="service__btn"
                  aria-label={`Записаться на услугу ${item.title} через WhatsApp`}
                >
                  Записаться
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
