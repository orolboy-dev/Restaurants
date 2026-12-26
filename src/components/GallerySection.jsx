import { Flame, UtensilsCrossed, Sparkles } from "lucide-react";
import { FALLBACK_GRADIENTS, handleImageFallback } from "../data/img";
import { useLanguage } from "../context/LanguageContext";

export default function GallerySection() {
  const { t } = useLanguage();

  const items = [
    {
      id: "interior",
      title: t.gallery?.interior || "Asosiy zal interyeri",
      image: "/images/gallery-interior.webp",
      tag: "Zal",
    },
    {
      id: "oven",
      title: t.gallery?.oven || "Olovli pech",
      image: "/images/gallery-oven.webp",
      tag: "Olov",
    },
    {
      id: "pizza",
      title: t.gallery?.pizza || "Mualliflik pitsasi",
      image: "/images/gallery-pizza.webp",
      tag: "Pitsa",
    },
    {
      id: "drinks",
      title: t.gallery?.drinks || "Mavsumiy ichimliklar",
      image: "/images/gallery-drinks.webp",
      tag: "Bar",
    },
  ];

  return (
    <section id="gallery" className="max-w-6xl mx-auto px-4 py-16">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
          07 · {t.nav?.gallery || "Galereya"}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          {t.galleryTitle || "Restoran muhiti va taomlar"}
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, idx) => (
          <figure
            key={item.id}
            style={{ animationDelay: `${idx * 70}ms` }}
            className="group relative rounded-3xl overflow-hidden border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 bg-white/80 dark:bg-[#241B18] aspect-[4/5] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 animate-fade-up"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${FALLBACK_GRADIENTS.interior}`}
            />

            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              onError={(e) => handleImageFallback(e, `gallery-${item.id}`)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            <div
              data-fallback={`gallery-${item.id}`}
              className="hidden absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
            >
              <Flame className="w-10 h-10 text-[#C85A32] mb-2" />
              <span className="text-xs uppercase tracking-widest opacity-70">
                {item.image}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1A1412]/85 via-[#1A1412]/40 to-transparent text-white">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#C85A32] mb-1.5">
                {item.id === "oven" ? (
                  <Flame className="w-3 h-3" />
                ) : item.id === "drinks" ? (
                  <Sparkles className="w-3 h-3" />
                ) : (
                  <UtensilsCrossed className="w-3 h-3" />
                )}
                {item.tag}
              </span>
              <figcaption className="font-semibold text-base leading-snug">
                {item.title}
              </figcaption>
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}