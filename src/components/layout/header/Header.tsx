"use client";

import { useEffect, useState } from "react";
import "./Header.scss";

const navLinks = [
  { href: "#hero", label: "Главная" },
  { href: "#services", label: "Услуги" },
  { href: "#barber", label: "Барберы" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contact", label: "Контакты" },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const whatsappLink =
    "https://wa.me/996703636766?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B0%D1%82%D1%8C%D1%81%D1%8F%20%D0%B2%20Sem%20Barber.";

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header id="header" className={scrolled ? "scrolled" : ""}>
      <div className="container">
        <div className="header">
          <a
            href="#hero"
            className="header__logo"
            onClick={closeMenu}
            aria-label="Sem Barber — перейти на главную"
          >
            <div className="header__logo-icon">S</div>

            <div className="header__logo-text">
              <h3>Sem Barber</h3>
              <p>Premium Barbershop • Токмок</p>
            </div>
          </a>

          <nav
            className={`header__nav ${menuOpen ? "active" : ""}`}
            aria-label="Основная навигация"
          >
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a
              href="tel:+996703636766"
              className="header__phone"
              aria-label="Позвонить в Sem Barber"
            >
              +996 (703) 636-766
            </a>

            <a
              href="#contact"
              // target="_blank"
              rel="noopener noreferrer"
              className="header__btn"
              onClick={closeMenu}
              aria-label="Записаться через WhatsApp"
            >
              Записаться
            </a>

            <button
              className={`header__burger ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`header__overlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      <div
        id="mobile-menu"
        className={`header__mobile ${menuOpen ? "active" : ""}`}
      >
        <nav className="header__mobile-nav" aria-label="Мобильная навигация">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__mobile-bottom">
          <a href="tel:+996703636766" onClick={closeMenu}>
            +996 (703) 636-766
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="header__mobile-btn"
            onClick={closeMenu}
          >
            Записаться сейчас
          </a>
        </div>
      </div>
    </header>
  );
};