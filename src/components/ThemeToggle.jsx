import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function ThemeToggle() {
  const { dark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const nextLabel = dark ? t.ui.lightMode : t.ui.darkMode;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`${t.ui.toggleTheme}: ${nextLabel}`}
      title={`${t.ui.toggleTheme}: ${nextLabel}`}
      className="w-9 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/75 dark:bg-white/5 flex items-center justify-center hover:border-[#C85A32] hover:text-[#C85A32] transition cursor-pointer"
    >
      {dark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
    </button>
  );
}
