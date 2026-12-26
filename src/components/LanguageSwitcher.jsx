import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher() {
  const { lang, setLang, languages, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = languages.find((item) => item.code === lang) || languages[0];

  useEffect(() => {
    if (!open) return undefined;

    function handlePointer(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t.ui.selectLang}
        className="inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/75 dark:bg-white/5 text-xs font-semibold hover:border-[#C85A32] transition cursor-pointer"
      >
        <Globe className="w-3.5 h-3.5 text-[#C85A32]" aria-hidden="true" />
        <span>{current.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.ui.selectLang}
          className="absolute right-0 mt-2 w-44 p-1.5 rounded-2xl bg-[#FAF6F0] dark:bg-[#241B18] border border-[#2C1E16]/12 dark:border-[#F5EFEA]/12 shadow-xl z-50 animate-fade-up"
        >
          {languages.map((item) => {
            const active = item.code === lang;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setLang(item.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-[#C85A32] text-white font-semibold"
                      : "hover:bg-[#2C1E16]/6 dark:hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-bold">{item.label}</span>
                    <span className={active ? "text-white/85" : "opacity-70"}>{item.name}</span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
