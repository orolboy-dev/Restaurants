# O‘choq & Olov — Restoran SPA (Demo)

**O‘choq & Olov** — zamonaviy restoran uchun yaratilgan React Single Page Application (SPA) portfolio loyihasi.
Backend talab qilmaydi: barcha ma’lumotlar brauzerda (`localStorage`) saqlanadi va deploy qilishga tayyor.

## Asosiy imkoniyatlar

- **3 sahifa (`React Router`)**
  - `/` — Bosh sahifa: hero, biz haqimizda, oshpazlar, mijozlar fikri
  - `/kitchen` — Stol band qilish, mashhur taomlar, to‘liq menyu
  - `/contact` — Galereya va aloqa ma’lumotlari
- **Stol band qilish** — 12 ta stol, zona bo‘yicha filtr, sana/vaqt bo‘yicha band holati, mehmonlar soniga mos stollar, forma validatsiyasi.
- **Savat** — taom qo‘shish, miqdorini o‘zgartirish, jami summa; band stolga biriktirish yoki tezkor zakaz.
- **Admin panel** — buyurtmalarni ko‘rish, tasdiqlash, filtrlash va o‘chirish (demo kirish ma’lumotlari kirish oynasida ko‘rsatilgan).
- **3 tilda (UZ / EN / RU)** — barcha matnlar, taomlar, oshpazlar va admin panel tanlangan tilda ko‘rsatiladi.
- **Kunduzgi / tungi rejim** — qurilma sozlamasiga qarab boshlanadi, foydalanuvchi o‘zgartira oladi.
- **Animatsiyalar (GSAP + ScrollTrigger)** — hero kirish animatsiyasi, scroll bilan paydo bo‘ladigan bo‘limlar, menyu filtrlanganda kartochkalar ketma-ket chiqishi, savat belgisining "sakrashi".
- **Qulaylik** — `prefers-reduced-motion` ni hurmat qiladi, klaviatura bilan boshqarish, ARIA yorliqlari, mobil moslashuv, Escape bilan oynalarni yopish, anchor (`#menu`, `#reservation`) silliq scroll.

## Texnologiyalar

- React 19 + Vite 8
- React Router DOM 7
- Tailwind CSS 4
- GSAP 3 (`gsap`, `ScrollTrigger`)
- Lucide React (ikonkalar)

## Ishga tushirish

```bash
cd client
npm install
npm run dev        # ishlab chiqish serveri
npm run build      # production build (dist/)
npm run preview    # build natijasini ko‘rish
npm run lint       # oxlint tekshiruvi
```

## Demo kirish (Admin panel)

- Login: `admin`
- Parol: `admin123`

> Bu faqat demo uchun. Haqiqiy loyihada autentifikatsiya serverda bo‘lishi kerak.

## Loyiha tuzilmasi

```text
client/
├── public/
│   ├── favicon.svg
│   └── images/              # Taomlar, ichimliklar va interyer rasmlari
├── src/
│   ├── components/          # Layout, HeroSection, MenuSection, ReservationSection,
│   │                        # CartDrawer, BookingStatus (admin), DishCard va b.
│   ├── context/             # CartContext, ThemeContext, LanguageContext
│   ├── data/                # menuData.js, chefsData.js, img.js
│   ├── i18n/                # translations.js — UZ / EN / RU matnlari
│   ├── lib/                 # format.js (narx, telefon), motion.js (GSAP animatsiyalar)
│   ├── App.jsx              # Marshrutlar
│   ├── main.jsx
│   └── index.css
├── index.html
└── package.json
```

## Yangi matn yoki taom qo‘shish

- **Matnlar:** `src/i18n/translations.js` — har bir kalit uchta tilda (`uz`, `en`, `ru`) bo‘lishi kerak.
- **Taomlar:** `src/data/menuData.js` — `name` va `description` maydonlari uchta tilda yoziladi.
- **Narx valyutasi:** `src/lib/format.js` dagi `formatPrice` funksiyasida bir joyda o‘zgartiriladi.

## Eslatma

- Backend yo‘q: buyurtmalar faqat shu brauzerning `localStorage` ida saqlanadi.
- Xarita havolasi Google Maps’ga yo‘naltiradi (API kalit talab qilinmaydi).
