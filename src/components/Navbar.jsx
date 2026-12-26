import { useCart } from "../context/CartContext";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#home", label: "Bosh sahifa" },
  { href: "#about", label: "Biz haqimizda" },
  { href: "#menu", label: "Menyu" },
  { href: "#popular", label: "Mashhur" },
  { href: "#reservation", label: "Stol band qilish" },
  { href: "#chefs", label: "Oshpazlar" },
  { href: "#gallery", label: "Galereya" },
  { href: "#contact", label: "Aloqa" },
];

export default function Navbar({ onOpenCart, onOpenAdmin }) {
  const { totalCount } = useCart();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF6F0]/90 dark:bg-[#1A1412]/90 border-b border-[#2C1E16]/10 dark:border-[#F5EFEA]/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <a href="#home" className="font-bold text-xl tracking-tight text-[#C85A32]">
          O‘choq &amp; Olov <span className="text-xs font-normal opacity-70">(Demo)</span>
        </a>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#C85A32] transition">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={onOpenAdmin}
            className="px-3 py-1.5 rounded-lg border border-[#2C1E16]/15 dark:border-[#F5EFEA]/20 text-sm hover:border-[#C85A32] transition cursor-pointer"
          >
            Admin
          </button>
          <button
            onClick={onOpenCart}
            className="px-3.5 py-1.5 rounded-lg bg-[#C85A32] text-white text-sm font-medium hover:bg-[#b04b27] transition cursor-pointer"
          >
            Savat ({totalCount})
          </button>
        </div>
      </div>
    </header>
  );
}
