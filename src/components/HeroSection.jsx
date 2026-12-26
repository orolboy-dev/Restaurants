import { Link } from "react-router-dom";
import { Flame, ExternalLink } from "lucide-react";
import { IMAGES, FALLBACK_GRADIENTS, handleImageFallback } from "../data/img";
import { useLanguage } from "../context/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-4 py-14 md:py-22 grid md:grid-cols-2 gap-10 items-center">
      <div className="animate-fade-up">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C85A32]/15 text-[#C85A32] mb-4">
          <Flame className="w-3.5 h-3.5" />
          {t.heroTag}
        </span>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
          {t.heroTitle}
        </h1>

        <p className="text-base md:text-lg opacity-80 mb-8 max-w-lg">
          {t.heroDesc}
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/menu"
            className="px-6 py-3 rounded-xl bg-[#C85A32] text-white font-medium hover:bg-[#b04b27] hover:-translate-y-0.5 transition"
          >
            {t.viewMenu}
          </Link>

          <Link
            to="/reservation"
            className="px-6 py-3 rounded-xl border border-[#2C1E16]/20 dark:border-[#F5EFEA]/20 font-medium hover:border-[#C85A32] transition"
          >
            {t.bookTable}
          </Link>

          <a
            href="/menu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm opacity-80 hover:opacity-100 transition"
          >
            <span>{t.openNewTab}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div
        className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${FALLBACK_GRADIENTS.hero} aspect-[4/3] shadow-xl animate-float-slow`}
      >
        <img
          src={IMAGES.hero}
          alt={t.brand}
          onError={(e) => handleImageFallback(e, "hero-fallback")}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div
          data-fallback="hero-fallback"
          className="hidden absolute inset-0 flex flex-col items-center justify-center text-center p-6"
        >
          <Flame className="w-12 h-12 text-[#C85A32] mb-2" />
          <span className="text-xs uppercase tracking-widest opacity-70">
            public/images/hero.webp
          </span>
        </div>
      </div>
    </section>
  );
}