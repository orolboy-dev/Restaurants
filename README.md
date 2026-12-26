# O‘choq & Olov — Warm Modern Restaurant SPA

**O‘choq & Olov** — zamonaviy restoran uchun yaratilgan **Warm Modern** uslubidagi React Single Page Application (SPA) portfolio loyihasi. Loyiha to‘liq frontend (client-side) arxitekturada qurilgan bo‘lib, hech qanday alohida backend serversiz ishlaydi va deploy qilishga tayyor.

## Asosiy imkoniyatlar

- **3 sahifali SPA arxitektura (`React Router`)**:
  - `/` — Asosiy sahifa (Hero, Biz haqimizda, Interaktiv menyu)
  - `/kitchen` — Mashhur taomlar va oshpazlar jamoasi
  - `/contact` — Restoran galereyasi, stol band qilish va aloqa
- **Interaktiv Savat (`CartContext` + `localStorage`)**: Taomlarni qo‘shish, miqdorini o‘zgartirish, o‘chirish va umumiy summani avtomatik hisoblash.
- **Ko‘p tillilik (`UZ` / `EN` / `RU`)**: Interfeys tilini real vaqtda almashtirish.
- **Kunduzgi va Tungi rejim (`Light / Dark Mode`)**: Terrakota va iliq krem ranglar palitrasiga moslashtirilgan tema.
- **Responsive dizayn va silliq animatsiyalar**: Mobil menyu, `fade-up` va hover effektlari, `lucide-react` ikonkalari.

## Texnologiyalar

- **React** + **Vite**
- **React Router DOM**
- **Tailwind CSS**
- **Lucide React** (ikonkalar)

## Loyiha tuzilmasi

```text
client/
├── public/
│   └── images/          # Taomlar, ichimliklar va interyer rasmlari (.webp, .png)
├── src/
│   ├── components/      # Layout, HeroSection, AboutSection, MenuSection, CartDrawer va b.
│   ├── context/         # CartContext, ThemeContext, LanguageContext
│   ├── data/            # menuData.js, img.js
│   ├── pages/           # HomePage, KitchenPage, ContactPage
│   ├── App.jsx          # Marshrutlar (Routes)
│   └── index.css        # Tailwind va maxsus animatsiyalar
└── package.json