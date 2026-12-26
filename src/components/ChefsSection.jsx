import { useRef } from "react";
import { CHEFS } from "../data/chefsData";
import { useLanguage } from "../context/LanguageContext";
import { pick } from "../lib/format";
import { useScrollReveal } from "../lib/motion";

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function experienceText(years, lang) {
  if (lang === "en") return `${years} years experience`;
  if (lang === "ru") return `${years} лет опыта`;
  return `${years} yillik tajriba`;
}

export default function ChefsSection() {
  const { t, lang } = useLanguage();
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section id="chefs" ref={ref} className="max-w-6xl mx-auto px-4 py-16">
      <div data-reveal className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
          {t.chefs.kicker}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.chefs.title}</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CHEFS.map((chef) => (
          <article
            key={chef.id}
            data-reveal
            className="p-6 rounded-2xl bg-white dark:bg-[#261D1A] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 flex items-center gap-5 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
          >
            <div
              aria-hidden="true"
              className="w-18 h-18 min-w-[72px] min-h-[72px] rounded-2xl bg-gradient-to-br from-[#C85A32] to-[#2C1E16] text-white flex items-center justify-center text-xl font-bold tracking-wide"
            >
              {initials(chef.name)}
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">{chef.name}</h3>
              <p className="text-sm text-[#C85A32] font-medium mt-0.5">
                {pick(chef.role, lang)} · {experienceText(chef.experience, lang)}
              </p>
              <p className="text-sm opacity-75 mt-1.5">{pick(chef.specialty, lang)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
