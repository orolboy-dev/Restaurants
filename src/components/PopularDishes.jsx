import { useState } from "react";
import { Flame, Plus, UtensilsCrossed } from "lucide-react";
import { MENU_ITEMS } from "../data/menuData";
import { FALLBACK_GRADIENTS, handleImageFallback } from "../data/img";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export default function PopularDishes() {
  const [addedId, setAddedId] = useState(null);
  const { addToCart } = useCart();
  const { t } = useLanguage();

  const popularItems = MENU_ITEMS.filter((item) => item.isPopular);

  function handleAdd(item) {
    addToCart(item);
    setAddedId(item.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === item.id ? null : prev));
    }, 700);
  }

  return (
    <section id="popular" className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
          04 · {t.nav?.popular || "Mashhur taomlar"}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          {t.popularTitle || "Eng ko‘p buyurtma qilinadiganlar"}
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularItems.map((item, idx) => (
          <article
            key={item.id}
            style={{ animationDelay: `${idx * 65}ms` }}
            className="group rounded-2xl overflow-hidden border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 bg-white/85 dark:bg-[#241B18] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col animate-fade-up"
          >
            <div
              className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${FALLBACK_GRADIENTS.food}`}
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                onError={(e) => handleImageFallback(e, `popular-${item.id}`)}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />

              <div
                data-fallback={`popular-${item.id}`}
                className="hidden absolute inset-0 flex flex-col items-center justify-center text-center p-4"
              >
                <UtensilsCrossed className="w-8 h-8 text-[#C85A32] mb-1.5" />
                <span className="text-[11px] uppercase tracking-wider opacity-70">
                  {item.name}
                </span>
              </div>

              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2C1E16]/80 text-[#FAF6F0] backdrop-blur-sm">
                {item.category}
              </span>

              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#C85A32] text-white shadow-sm">
                <Flame className="w-3 h-3" />
                TOP
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <h3 className="font-bold text-lg leading-snug group-hover:text-[#C85A32] transition-colors">
                    {item.name}
                  </h3>
                  <span className="font-bold text-sm text-[#C85A32] whitespace-nowrap">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed opacity-75">
                  {item.description}
                </p>
              </div>

              <button
                onClick={() => handleAdd(item)}
                className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95 cursor-pointer ${
                  addedId === item.id
                    ? "bg-[#2C1E16] text-white dark:bg-[#FAF6F0] dark:text-[#1A1412]"
                    : "bg-[#C85A32] text-white hover:bg-[#b04b27]"
                }`}
              >
                <Plus
                  className={`w-4 h-4 transition-transform duration-300 ${
                    addedId === item.id ? "rotate-90" : "group-hover:rotate-90"
                  }`}
                />
                <span>{addedId === item.id ? "Qo‘shildi" : t.addToCart}</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}