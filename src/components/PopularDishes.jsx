import { useRef } from "react";
import { MENU_ITEMS } from "../data/menuData";
import { useLanguage } from "../context/LanguageContext";
import { useScrollReveal } from "../lib/motion";
import DishCard from "./DishCard";

export default function PopularDishes() {
  const { t } = useLanguage();
  const ref = useRef(null);
  useScrollReveal(ref);

  const popular = MENU_ITEMS.filter((item) => item.isPopular);

  return (
    <section id="popular" ref={ref} className="max-w-6xl mx-auto px-4 py-16">
      <div data-reveal className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
          {t.popular.kicker}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.popular.title}</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {popular.map((item) => (
          <div key={item.id} data-reveal>
            <DishCard dish={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
