"use client";
import "./Work.scss";

const steps = [
  {
    number: "01",
    title: "Выбираете услугу",
    text: "Ознакомьтесь с услугами и выберите подходящий вариант стрижки или оформления бороды.",
  },
  {
    number: "02",
    title: "Записываетесь в WhatsApp",
    text: "Нажимаете на кнопку записи, и сразу открывается WhatsApp с готовым сообщением для удобной записи.",
  },
  {
    number: "03",
    title: "Подбираю стиль под вас",
    text: "На месте я учитываю форму лица, тип волос и ваши пожелания, чтобы подобрать лучший образ.",
  },
  {
    number: "04",
    title: "Получаете аккуратный результат",
    text: "В итоге вы получаете чистую, стильную и современную стрижку с вниманием к каждой детали.",
  },
];

export const Work = () => {
  return (
    <section id="work">
      <div className="container">
        <div className="work">
          <div className="work__top" data-aos="fade-up">
            <span className="work__subtitle">Как я работаю</span>
            <h2 className="work__title">
              Понятный и удобный процесс <span>без лишней суеты</span>
            </h2>
            <p className="work__desc">
              Все просто: от записи до готового образа. Лично работаю с каждым
              клиентом, чтобы результат был точным и подходил именно вам.
            </p>
          </div>

          <div className="work__list">
            {steps.map((item, index) => (
              <article
                className="work__card"
                key={item.number}
                data-aos="fade-up"
                data-aos-delay={index * 120}
              >
                <div className="work__number">{item.number}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};