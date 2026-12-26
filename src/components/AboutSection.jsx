import { useRef } from "react";
import { Award, Clock, Sparkles } from "lucide-react";
import { IMAGES, FALLBACK_GRADIENTS } from "../data/img";
import { useLanguage } from "../context/LanguageContext";
import { useScrollReveal } from "../lib/motion";
import MediaImage from "./MediaImage";

export default function AboutSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  useScrollReveal(ref);

  const stats = [
    { icon: Sparkles, value: "100%", label: t.about.statFresh },
    { icon: Clock, value: t.about.timeValue, label: t.about.statTime },
    { icon: Award, value: "Demo", label: t.about.statConcept },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="bg-[#F3ECE1]/70 dark:bg-[#221A17]/70 border-y border-[#2C1E16]/10 dark:border-[#F5EFEA]/10"
    >
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div data-reveal className={`group relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br ${FALLBACK_GRADIENTS.interior} shadow-md hover:shadow-xl transition-shadow duration-300`}>
          <MediaImage
            src={IMAGES.aboutInterior}
            alt={t.about.imageAlt}
            label={t.about.imageAlt}
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <div>
          <div data-reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
              {t.about.kicker}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">{t.about.title}</h2>
            <p className="text-base leading-relaxed opacity-80 mb-8">{t.about.desc}</p>
          </div>

          <dl data-reveal className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2C1E16]/12 dark:border-[#F5EFEA]/12">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="group rounded-2xl p-3 -ml-3 hover:bg-white/60 dark:hover:bg-white/5 transition">
                <dt className="sr-only">{label}</dt>
                <dd className="m-0">
                  <div className="flex items-center gap-1.5 text-[#C85A32] font-bold text-xl md:text-2xl mb-1">
                    <Icon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                    <span>{value}</span>
                  </div>
                </dd>
                <p className="text-xs opacity-75">{label}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
