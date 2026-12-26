import { useRef } from "react";
import { ExternalLink, MapPin, Phone, Clock } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useScrollReveal } from "../lib/motion";

const MAPS_QUERY = encodeURIComponent("Amir Temur shoh ko‘chasi 45, Toshkent");

export default function ContactSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  useScrollReveal(ref);

  const rows = [
    { icon: MapPin, label: t.contact.address, value: t.contact.addressValue },
    {
      icon: Phone,
      label: t.contact.phone,
      value: (
        <a href="tel:+998900000000" className="hover:text-[#C85A32] transition">
          {t.contact.phoneValue}
        </a>
      ),
    },
    { icon: Clock, label: t.contact.hours, value: t.contact.hoursValue },
  ];

  return (
    <section id="contact" ref={ref} className="bg-[#F3ECE1] dark:bg-[#261D1A] py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C85A32] mb-2">
            {t.contact.kicker}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.contact.title}</h2>

          <ul className="space-y-4">
            {rows.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#C85A32]/15 text-[#C85A32] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider opacity-60">{label}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="text-xs opacity-60 mt-6">({t.contact.demoNote})</p>
        </div>

        <a
          data-reveal
          href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.contact.openMap} — ${t.contact.addressValue}`}
          className="group relative rounded-3xl overflow-hidden border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 h-64 md:h-72 bg-[#FAF6F0] dark:bg-[#1A1412] flex flex-col items-center justify-center gap-3 text-center p-6 hover:border-[#C85A32] transition"
        >
          <span className="w-14 h-14 rounded-2xl bg-[#C85A32] text-white flex items-center justify-center shadow-md group-hover:-translate-y-1 transition-transform">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </span>
          <span className="font-semibold">{t.contact.openMap}</span>
          <span className="text-xs opacity-70 max-w-xs">{t.contact.mapHint}</span>
          <ExternalLink className="w-4 h-4 opacity-60 absolute top-4 right-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
