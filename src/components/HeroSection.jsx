import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck2, ExternalLink, Flame } from "lucide-react";
import { IMAGES, FALLBACK_GRADIENTS } from "../data/img";
import { useLanguage } from "../context/LanguageContext";
import { useHeroIntro } from "../lib/motion";
import MediaImage from "./MediaImage";

export default function HeroSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  useHeroIntro(ref);

  return (
    <section
      ref={ref}
      className="max-w-6xl mx-auto px-4 pt-14 pb-16 md:pt-20 md:pb-24 grid md:grid-cols-2 gap-10 md:gap-14 items-center"
    >
      <div>
        <span
          data-hero
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C85A32]/15 text-[#C85A32] mb-5"
        >
          <Flame className="w-3.5 h-3.5" aria-hidden="true" />
          {t.hero.tag}
        </span>

        <h1 data-hero className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-5">
          {t.hero.title}
        </h1>

        <p data-hero className="text-base md:text-lg opacity-80 mb-8 max-w-lg leading-relaxed">
          {t.hero.desc}
        </p>

        <div data-hero className="flex flex-wrap items-center gap-3">
          <Link
            to="/kitchen#menu"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C85A32] text-white font-medium shadow-sm hover:bg-[#b04b27] hover:-translate-y-0.5 transition"
          >
            {t.hero.viewMenu}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            to="/kitchen#reservation"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#2C1E16]/20 dark:border-[#F5EFEA]/20 font-medium hover:border-[#C85A32] hover:text-[#C85A32] transition"
          >
            <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
            {t.hero.bookTable}
          </Link>

          <a
            href="/kitchen"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-3 rounded-xl text-sm opacity-75 hover:opacity-100 transition"
          >
            <span>{t.ui.openNewTab}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div data-hero-media className="relative">
        <div
          className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${FALLBACK_GRADIENTS.hero} aspect-[4/3] shadow-xl animate-float-slow`}
        >
          <MediaImage
            src={IMAGES.hero}
            alt={t.brand}
            label={t.brand}
            Icon={Flame}
            loading="eager"
            imgClassName="transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
