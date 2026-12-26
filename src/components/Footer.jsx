import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 py-8 px-4 text-center text-sm opacity-75">
      <p>{t.footer}</p>
    </footer>
  );
}
