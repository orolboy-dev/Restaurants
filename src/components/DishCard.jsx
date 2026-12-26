import { useEffect, useRef, useState } from "react";
import { Flame, Plus, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice, pick } from "../lib/format";
import { pulse } from "../lib/motion";
import MediaImage from "./MediaImage";

// Taom kartochkasi — menyu va "Mashhur taomlar" bo'limlarida ishlatiladi
export default function DishCard({ dish }) {
  const { t, lang } = useLanguage();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const buttonRef = useRef(null);
  const timerRef = useRef(null);

  const name = pick(dish.name, lang);
  const description = pick(dish.description, lang);
  const categoryLabel = t.menu.categories[dish.category];

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleAdd() {
    addToCart({ id: dish.id, name, price: dish.price, image: dish.image, category: categoryLabel });
    setAdded(true);
    pulse(buttonRef.current, 0.92);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 900);
  }

  return (
    <article className="group h-full rounded-2xl overflow-hidden border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 bg-white/85 dark:bg-[#241B18] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#C85A32]/20 to-[#2C1E16]/15">
        <MediaImage
          src={dish.image}
          alt={name}
          label={name}
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-110"
        />

        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2C1E16]/80 text-[#FAF6F0] backdrop-blur-sm">
          {categoryLabel}
        </span>

        {dish.isPopular && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#C85A32] text-white shadow-sm">
            <Flame className="w-3 h-3" aria-hidden="true" />
            {t.ui.top}
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <h3 className="font-bold text-base sm:text-lg leading-snug group-hover:text-[#C85A32] transition-colors">
              {name}
            </h3>
            <span className="font-bold text-sm text-[#C85A32] whitespace-nowrap">
              {formatPrice(dish.price)}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed opacity-75">{description}</p>
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={handleAdd}
          aria-label={`${t.ui.addToCart}: ${name}`}
          className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors duration-200 active:scale-95 cursor-pointer ${
            added
              ? "bg-[#2C1E16] text-white dark:bg-[#FAF6F0] dark:text-[#1A1412]"
              : "bg-[#C85A32] text-white hover:bg-[#b04b27]"
          }`}
        >
          {added ? (
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Plus className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
          )}
          <span>{added ? t.ui.added : t.ui.addToCart}</span>
        </button>
      </div>
    </article>
  );
}
