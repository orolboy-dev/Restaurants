import { useRef } from "react";
import { Quote } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useScrollReveal } from "../lib/motion";

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section id="testimonials" ref={ref} className="max-w-6xl mx-auto px-4 py-16">
      <div data-reveal className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">
          {t.testimonials.kicker}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.testimonials.title}</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {t.testimonials.reviews.map((review) => (
          <figure
            key={review.author}
            data-reveal
            className="p-6 rounded-2xl bg-white dark:bg-[#261D1A] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 flex flex-col gap-4"
          >
            <Quote className="w-6 h-6 text-[#C85A32]/70" aria-hidden="true" />
            <blockquote className="text-sm leading-relaxed opacity-85 flex-1">“{review.text}”</blockquote>
            <figcaption className="flex items-center justify-between gap-2 pt-3 border-t border-[#2C1E16]/10 dark:border-[#F5EFEA]/10">
              <span className="font-semibold text-sm">{review.author}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#C85A32]/15 text-[#C85A32] font-medium">
                {t.testimonials.badge}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
