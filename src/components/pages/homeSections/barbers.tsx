"use client";

import Image from "next/image";
import "./barbers.scss";
import image from "@/assets/barbers.png";

export const Barber = () => {
  const whatsappMessage = "Здравствуйте! Хочу записаться в Sem Barber.";
  const whatsappLink = `https://wa.me/996703636766?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  return (
    <section id="barber">
      <div className="container">
        <div className="barber">
          <div
            className="barber__content"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <span className="barber__subtitle">Твой барбер</span>

            <h2 className="barber__title">
              Сем — барбер с опытом и чувством стиля
            </h2>

            <p className="barber__desc">
              Более 5+ лет опыта в мужских стрижках и оформлении бороды. Работаю
              лично с каждым клиентом, без потока — только внимание, точность и
              результат.
            </p>

            <div
              className="barber__features"
              data-aos="fade-up"
              data-aos-delay="250"
            >
              <span>Индивидуальный подход</span>
              <span>Точные fade-стрижки</span>
              <span>Премиальный сервис</span>
            </div>

            <a
              href="#contact"
              // target="_blank"
              rel="noopener noreferrer"
              className="barber__btn"
              data-aos="fade-up"
              data-aos-delay="350"
              aria-label="Записаться через WhatsApp"
            >
              Записаться
            </a>
          </div>

          <div
            className="barber__image"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <Image
              src={image}
              alt="Барбер Сем"
              fill
              className="barber__img"
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
            <div
              className="barber__badge"
              data-aos="zoom-in"
              data-aos-delay="450"
            >
              5+ лет опыта
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
