import { IMAGES } from "./img";

// Kategoriya kalitlari; matnlar translations.js dagi menu.categories dan olinadi
export const MENU_CATEGORY_KEYS = ["all", "pizza", "burger", "salads", "drinks"];

// Har bir taom uchta tilda. Narx (USD) hamma tilda bir xil.
export const MENU_ITEMS = [
  {
    id: 1,
    category: "pizza",
    price: 9.5,
    isPopular: true,
    image: IMAGES.pizza,
    name: { uz: "Terrakota Margarita", en: "Terracotta Margherita", ru: "Терракота Маргарита" },
    description: {
      uz: "Pishirilgan pomidor sousi, mozzarella, yangi rayhon va zaytun moyi.",
      en: "Roasted tomato sauce, mozzarella, fresh basil and olive oil.",
      ru: "Запечённый томатный соус, моцарелла, свежий базилик и оливковое масло.",
    },
  },
  {
    id: 2,
    category: "pizza",
    price: 11.5,
    isPopular: true,
    image: IMAGES.pizzaDiavola,
    name: { uz: "Diavola Piccante", en: "Diavola Piccante", ru: "Диавола Пиканте" },
    description: {
      uz: "Achchiq salami, fior di latte pishlog‘i, chilili asal va oregano.",
      en: "Spicy salami, fior di latte cheese, chili honey and oregano.",
      ru: "Острая салями, сыр фиор ди латте, перцовый мёд и орегано.",
    },
  },
  {
    id: 3,
    category: "pizza",
    price: 12.2,
    isPopular: false,
    image: IMAGES.pizzaTruffle,
    name: { uz: "Tryufelli qo‘ziqorinli pitsa", en: "Truffle Mushroom Pizza", ru: "Пицца с трюфелем и грибами" },
    description: {
      uz: "Oq qo‘ziqorin, ricotta, timyan va tryufel moyi.",
      en: "White mushrooms, ricotta, thyme and truffle oil.",
      ru: "Белые грибы, рикотта, тимьян и трюфельное масло.",
    },
  },
  {
    id: 4,
    category: "burger",
    price: 11.0,
    isPopular: true,
    image: IMAGES.burgerEmber,
    name: { uz: "Tutunli Ember burger", en: "Smoky Ember Burger", ru: "Смоки Эмбер бургер" },
    description: {
      uz: "Mol go‘shti kotleti, cheddar pishloq, karamellashgan piyoz va tutunli sous.",
      en: "Beef patty, cheddar, caramelized onion and smoky sauce.",
      ru: "Говяжья котлета, чеддер, карамелизованный лук и дымный соус.",
    },
  },
  {
    id: 5,
    category: "burger",
    price: 12.8,
    isPopular: false,
    image: IMAGES.burgerSmash,
    name: { uz: "Ikki qavatli Smash Melt", en: "Double Smash Melt", ru: "Дабл Смэш Мелт" },
    description: {
      uz: "Ikki qavatli smash kotlet, brioche bulka, tuzlangan bodring va maxsus sous.",
      en: "Double smash patties, brioche bun, pickles and house sauce.",
      ru: "Двойная смэш-котлета, булочка бриош, маринованный огурец и фирменный соус.",
    },
  },
  {
    id: 6,
    category: "burger",
    price: 10.4,
    isPopular: false,
    image: IMAGES.burgerChicken,
    name: { uz: "Qarsildoq tovuqli burger", en: "Crispy Herb Chicken Burger", ru: "Бургер с хрустящей курицей" },
    description: {
      uz: "Qarsildoq tovuq fileosi, slav karami va limon-sarimsoq mayonezi.",
      en: "Crispy chicken fillet, slaw and lemon-garlic mayo.",
      ru: "Хрустящее куриное филе, капустный слоу и лимонно-чесночный майонез.",
    },
  },
  {
    id: 7,
    category: "salads",
    price: 7.8,
    isPopular: false,
    image: IMAGES.saladBurrata,
    name: { uz: "Sitrusli burrata salati", en: "Citrus Burrata Salad", ru: "Салат с буррата и цитрусами" },
    description: {
      uz: "Burrata pishlog‘i, apelsin bo‘laklari, rukola va qovurilgan yong‘oq.",
      en: "Burrata, orange segments, rocket and toasted nuts.",
      ru: "Буррата, дольки апельсина, рукола и обжаренные орехи.",
    },
  },
  {
    id: 8,
    category: "salads",
    price: 8.6,
    isPopular: true,
    image: IMAGES.saladCaesar,
    name: { uz: "Grilda pishirilgan Sezar", en: "Charred Caesar Bowl", ru: "Цезарь на гриле" },
    description: {
      uz: "Grilda pishirilgan romaine salati, parmesan, kruton va anchous-limon sous.",
      en: "Grilled romaine, parmesan, croutons and anchovy-lemon dressing.",
      ru: "Ромэн на гриле, пармезан, гренки и заправка с анчоусами и лимоном.",
    },
  },
  {
    id: 9,
    category: "salads",
    price: 8.2,
    isPopular: false,
    image: IMAGES.saladBeet,
    name: { uz: "Pishirilgan lavlagi va echki pishlog‘i", en: "Roasted Beet & Goat Cheese", ru: "Запечённая свёкла с козьим сыром" },
    description: {
      uz: "Lavlagi, echki pishlog‘i, pista va balzamik sirka.",
      en: "Roasted beetroot, goat cheese, pistachios and balsamic vinegar.",
      ru: "Запечённая свёкла, козий сыр, фисташки и бальзамический уксус.",
    },
  },
  {
    id: 10,
    category: "drinks",
    price: 4.5,
    isPopular: true,
    image: IMAGES.drinkHibiscus,
    name: { uz: "Ziravorli Hibiscus fizz", en: "Spiced Hibiscus Fizz", ru: "Пряный Hibiscus физ" },
    description: {
      uz: "Karkade damlamasi, laym sharbati, yalpiz va gazlangan suv.",
      en: "Hibiscus infusion, lime juice, mint and sparkling water.",
      ru: "Настой каркаде, лаймовый сок, мята и газированная вода.",
    },
  },
  {
    id: 11,
    category: "drinks",
    price: 4.9,
    isPopular: false,
    image: IMAGES.drinkOrange,
    name: { uz: "Qizil apelsinli tonik", en: "Blood Orange Tonic", ru: "Тоник с красным апельсином" },
    description: {
      uz: "Qizil apelsin sharbati, rozmarin novdasi va muzli tonik.",
      en: "Blood orange juice, rosemary sprig and iced tonic.",
      ru: "Сок красного апельсина, веточка розмарина и ледяной тоник.",
    },
  },
  {
    id: 12,
    category: "drinks",
    price: 5.2,
    isPopular: false,
    image: IMAGES.drinkCoffee,
    name: { uz: "Vanilli cold brew", en: "Cold Brew Vanilla Cream", ru: "Колд брю с ванильными сливками" },
    description: {
      uz: "18 soat damlangan qahva va yengil vanilli ko‘pik.",
      en: "18-hour cold brew with a light vanilla cream foam.",
      ru: "Кофе холодного заваривания 18 часов и лёгкая ванильная пенка.",
    },
  },
];

export function findDish(id) {
  return MENU_ITEMS.find((item) => item.id === Number(id)) || null;
}
