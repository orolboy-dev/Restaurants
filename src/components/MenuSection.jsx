import { useRef, useState } from "react";
import { MENU_CATEGORY_KEYS, MENU_ITEMS } from "../data/menuData";
import { useLanguage } from "../context/LanguageContext";
import { useCardStagger, useScrollReveal } from "../lib/motion";
import DishCard from "./DishCard";

export default function MenuSection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  useScrollReveal(sectionRef);
  useCardStagger(gridRef, activeCategory);

  const items =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" ref={sectionRef} className="max-w-6xl mx-auto px-4 py-16">
      <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
            {t.menu.kicker}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.menu.title}</h2>
        </div>

        <div role="tablist" aria-label={t.menu.title} className="flex flex-wrap gap-2">
          {MENU_CATEGORY_KEYS.map((key) => {
            const active = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#C85A32] text-white shadow-sm"
                    : "border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 hover:border-[#C85A32] hover:text-[#C85A32]"
                }`}
              >
                {t.menu.categories[key]}
              </button>
            );
          })}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-center py-12 opacity-70">{t.menu.empty}</p>
      ) : (
        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <DishCard key={item.id} dish={item} />
          ))}
        </div>
      )}
    </section>
  );
}
