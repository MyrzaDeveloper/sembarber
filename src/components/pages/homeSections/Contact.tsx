"use client";

import { FormEvent, useState } from "react";
import "./Contact.scss";

const phone = "996703636766";
const whatsappBase = `https://wa.me/${phone}`;

const twoGisLink =
  "https://2gis.kg/search/Улица%20М.Афанасьева%2C%20168а%2F2";

const mapEmbedSrc =
  "https://www.google.com/maps?q=42.851333,75.293722&z=17&output=embed";

export const Contact = () => {
  const [name, setName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // ❗ Эгер толтурулбаса
    if (!name.trim() || !clientPhone.trim()) {
      setError("Заполните все поля");
      return;
    }

    // ❗ Эгер толтурулса
    setError("");

    const text = `
Здравствуйте! Хочу записаться в Sem Barber.

Имя: ${name}
Телефон: ${clientPhone}
Сообщение: ${message || "Запись на услугу"}
    `.trim();

    const url = `${whatsappBase}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact">
          <div className="contact__top">
            <h2 className="contact__title">
              Запишитесь в <span>Sem Barber</span>
            </h2>

            <p className="contact__desc">
              Оставьте заявку — я быстро отвечу и подберу удобное время.
            </p>
          </div>

          <div className="contact__wrapper">
            {/* LEFT */}
            <div className="contact__left">
              <div className="contact__info">
                <div className="contact__row">
                  <span>Телефон</span>
                  <a href="tel:+996703636766">+996 (703) 636-766</a>
                </div>

                <div className="contact__row">
                  <span>Адрес</span>
                  <p>г. Токмок, ул. М. Афанасьева 168а/2</p>
                </div>

                <div className="contact__row">
                  <span>График</span>
                  <p>Пн–Вс: 10:00–22:00</p>
                </div>
              </div>

              <div className="contact__actions">
                <a
                  href={`${whatsappBase}?text=${encodeURIComponent(
                    "Здравствуйте! Хочу записаться в Sem Barber."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__btn contact__btn--primary"
                >
                  Написать в WhatsApp
                </a>

                <a href="tel:+996703636766" className="contact__btn">
                  Позвонить
                </a>

                <a
                  href={twoGisLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__btn"
                >
                  Открыть в 2ГИС
                </a>
              </div>

              <div className="contact__map">
                <iframe
                  src={mapEmbedSrc}
                  loading="lazy"
                  allowFullScreen
                  title="Sem Barber map"
                />
              </div>
            </div>

            {/* RIGHT */}
            <div className="contact__right">
              <div className="contact__form-box">
                <h3>Оставить заявку</h3>
                <p>Я свяжусь с вами в WhatsApp или по телефону.</p>

                <form className="contact__form" onSubmit={handleSubmit}>
                  <div className="contact__field">
                    <label>Ваше имя</label>
                    <input
                      type="text"
                      placeholder="Например: Айбек"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="contact__field">
                    <label>Номер телефона</label>
                    <input
                      type="text"
                      placeholder="+996..."
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                    />
                  </div>

                  <div className="contact__field">
                    <label>Сообщение</label>
                    <textarea
                      placeholder="Например: хочу записаться на стрижку"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {/* ❗ ОШИБКА */}
                  {error && (
                    <div className="contact__error">{error}</div>
                  )}

                  <button type="submit" className="contact__submit">
                    Отправить заявку
                  </button>

                  <span className="contact__policy">
                    Нажимая “Отправить”, вы соглашаетесь на обработку заявки.
                  </span>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};