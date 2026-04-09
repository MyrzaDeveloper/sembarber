"use client";
import "./Reviews.scss";

const reviews = [
  {
    name: "Азиз",
    text: "Очень аккуратная стрижка и приятная атмосфера. Видно, что мастер знает свое дело. Теперь хожу только сюда.",
    rating: 5,
  },
  {
    name: "Руслан",
    text: "Сервис на уровне. Подобрали стиль именно под форму лица, результатом очень доволен. Рекомендую.",
    rating: 5,
  },
  {
    name: "Эмир",
    text: "Отличное место в Токмоке. Все чисто, стильно и без лишней суеты. Бороду тоже оформили идеально.",
    rating: 5,
  },
];

export const Reviews = () => {
  return (
    <section id="reviews">
      <div className="container">
        <div className="reviews">
          <div className="reviews__top" data-aos="fade-up">
            <span className="reviews__subtitle">Отзывы клиентов</span>
            <h2 className="reviews__title">
              Что говорят о <span>Sem Barber</span>
            </h2>
            <p className="reviews__desc">
              Реальные отзывы клиентов, которые уже оценили качество сервиса,
              атмосферу и результат.
            </p>
          </div>

          <div className="reviews__list">
            {reviews.map((item, index) => (
              <article
                className="reviews__card"
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 140}
              >
                <div className="reviews__stars" aria-label={`${item.rating} из 5`}>
                  {"★".repeat(item.rating)}
                </div>

                <p className="reviews__text">“{item.text}”</p>

                <div className="reviews__bottom">
                  <div className="reviews__avatar">{item.name.charAt(0)}</div>
                  <div className="reviews__info">
                    <h3>{item.name}</h3>
                    <span>Клиент Sem Barber</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};