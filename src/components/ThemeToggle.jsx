import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { dark, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label="Mavzuni almashtirish"
      className="px-3 py-1.5 rounded-lg border border-[#2C1E16]/15 dark:border-[#F5EFEA]/20 text-sm font-medium hover:bg-[#2C1E16]/5 dark:hover:bg-white/10 transition cursor-pointer"
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
