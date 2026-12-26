import { useRef } from "react";
import { Flame, Sparkles, UtensilsCrossed } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useScrollReveal } from "../lib/motion";
import MediaImage from "./MediaImage";
import { FALLBACK_GRADIENTS } from "../data/img";

const GALLERY = [
  { id: "interior", image: "/images/gallery-interior.webp", Icon: UtensilsCrossed },
  { id: "oven", image: "/images/gallery-oven.webp", Icon: Flame },
  { id: "pizza", image: "/images/gallery-pizza.webp", Icon: UtensilsCrossed },
  { id: "drinks", image: "/images/gallery-drinks.webp", Icon: Sparkles },
];

export default function GallerySection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section id="gallery" ref={ref} className="max-w-6xl mx-auto px-4 py-16">
      <div data-reveal className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
          {t.gallery.kicker}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.gallery.title}</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {GALLERY.map(({ id, image, Icon }) => {
          const item = t.gallery.items[id];
          return (
            <figure
              key={id}
              data-reveal
              className="group relative rounded-3xl overflow-hidden border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 bg-white/80 dark:bg-[#241B18] aspect-[4/5] shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${FALLBACK_GRADIENTS.interior}`} />
              <MediaImage
                src={image}
                alt={item.title}
                label={item.title}
                Icon={Icon}
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1A1412]/85 via-[#1A1412]/40 to-transparent text-white">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#C85A32] mb-1.5">
                  {item.tag}
                </span>
                <span className="block font-semibold text-base leading-snug">{item.title}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
