import { Flame, Sparkles, Clock, Award } from "lucide-react";
import { IMAGES, FALLBACK_GRADIENTS, handleImageFallback } from "../data/img";
import { useLanguage } from "../context/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Sparkles,
      value: "100%",
      label: t.aboutStats?.fresh || "Yangi masalliqlar",
    },
    {
      icon: Clock,
      value: "25 daq",
      label: t.aboutStats?.time || "O‘rtacha tayyorlanish",
    },
    {
      icon: Award,
      value: "Demo",
      label: t.aboutStats?.concept || "Portfolio konsepsiya",
    },
  ];

  const aboutSrc = IMAGES.aboutInterior || IMAGES.interior || "/images/about-interior.png";

  return (
    <section
      id="about"
      className="bg-[#F3ECE1]/70 dark:bg-[#221A17]/70 border-y border-[#2C1E16]/10 dark:border-[#F5EFEA]/10"
    >
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div
          className={`group relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br ${FALLBACK_GRADIENTS.interior} shadow-md hover:shadow-xl transition-all duration-300 animate-fade-up`}
        >
          <img
            src={aboutSrc}
            alt={t.aboutTitle || "An'ana va zamonaviy gastronomiya uyg'unligi"}
            loading="lazy"
            onError={(e) => handleImageFallback(e, "about-fallback")}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div
            data-fallback="about-fallback"
            className="hidden absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
          >
            <Flame className="w-10 h-10 text-[#C85A32] mb-2" />
            <span className="text-xs uppercase tracking-widest opacity-70">
              {aboutSrc}
            </span>
          </div>
        </div>

        <div className="animate-fade-up">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
            02 · {t.nav?.about || "Biz haqimizda"}
          </p>

          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            {t.aboutTitle || "An’ana va zamonaviy gastronomiya uyg‘unligi"}
          </h2>

          <p className="text-base leading-relaxed opacity-80 mb-8">
            {t.aboutDesc ||
              "Loyihamizning asosiy g‘oyasi — mehmonlarga uydagidek iliq muhit va restoran darajasidagi sifatli taomlarni taqdim etish. Har kuni ertalab yangi xamir qoriladi va souslar tabiiy sabzavotlardan tayyorlanadi."}
          </p>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2C1E16]/12 dark:border-[#F5EFEA]/12">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl p-3 -ml-3 hover:bg-white/60 dark:hover:bg-white/5 transition"
                >
                  <div className="flex items-center gap-1.5 text-[#C85A32] font-bold text-xl md:text-2xl mb-1">
                    <Icon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                    <span>{stat.value}</span>
                  </div>
                  <p className="text-xs opacity-75">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}