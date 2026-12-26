import { createContext, useContext, useEffect, useState } from "react";

const TRANSLATIONS = {
  uz: {
    demoBanner:
      "PORTFOLIO DEMO LOYIHA — Barcha buyurtmalar, band qilishlar va sharhlar sinov rejimida",
    brand: "O‘choq & Olov",
    nav: {
      home: "Bosh sahifa",
      about: "Biz haqimizda",
      menu: "Menyu",
      popular: "Mashhur",
      reservation: "Band qilish",
      chefs: "Oshpazlar",
      gallery: "Galereya",
      contact: "Aloqa",
    },
    admin: "Admin",
    cart: "Savat",
    heroTag: "Iliq muhit • Zamonaviy oshxona",
    heroTitle: "Har bir taomda olov tafti va tabiiy ta’m",
    heroDesc:
      "Mahalliy mahsulotlardan tayyorlanadigan mualliflik pitsalari, burgerlar, salatlar va ichimliklar maskani.",
    viewMenu: "Menyuni ko‘rish",
    bookTable: "Stol band qilish",
    openNewTab: "Yangi oynada",
    popularTitle: "Mashhur taomlar",
    menuTitle: "Bizning menyu",
    addToCart: "Savatga qo‘shish",
    footer: "© 2026 O‘choq & Olov — Portfolio uchun demo restoran veb-sayti.",
  },
  en: {
    demoBanner:
      "PORTFOLIO DEMO PROJECT — All orders, reservations, and reviews run in test mode",
    brand: "Hearth & Fire",
    nav: {
      home: "Home",
      about: "About Us",
      menu: "Menu",
      popular: "Popular",
      reservation: "Reservation",
      chefs: "Chefs",
      gallery: "Gallery",
      contact: "Contact",
    },
    admin: "Admin",
    cart: "Cart",
    heroTag: "Warm ambiance • Modern kitchen",
    heroTitle: "Fire-kissed flavors and honest ingredients",
    heroDesc:
      "Signature wood-fired pizzas, smash burgers, seasonal salads, and crafted drinks.",
    viewMenu: "Explore Menu",
    bookTable: "Reserve a Table",
    openNewTab: "New tab",
    popularTitle: "Popular Dishes",
    menuTitle: "Our Menu",
    addToCart: "Add to Cart",
    footer: "© 2026 Hearth & Fire — Demo restaurant web app for portfolio.",
  },
  ru: {
    demoBanner:
      "ПОРТФОЛИО ДЕМО-ПРОЕКТ — Заказы, бронирования и отзывы работают в тестовом режиме",
    brand: "Очаг и Пламя",
    nav: {
      home: "Главная",
      about: "О нас",
      menu: "Меню",
      popular: "Популярное",
      reservation: "Бронь",
      chefs: "Повара",
      gallery: "Галерея",
      contact: "Контакты",
    },
    admin: "Админ",
    cart: "Корзина",
    heroTag: "Тёплая атмосфера • Современная кухня",
    heroTitle: "Вкус живого огня и натуральных продуктов",
    heroDesc:
      "Авторская пицца из печи, бургеры, сезонные салаты и освежающие напитки.",
    viewMenu: "Смотреть меню",
    bookTable: "Забронировать стол",
    openNewTab: "В новом окне",
    popularTitle: "Популярные блюда",
    menuTitle: "Наше меню",
    addToCart: "В корзину",
    footer: "© 2026 Очаг и Пламя — Демо-сайт ресторана для портфолио.",
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("demo_lang") || "uz");

  useEffect(() => {
    localStorage.setItem("demo_lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}