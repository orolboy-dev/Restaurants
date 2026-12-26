import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ShoppingBag,
  ShieldCheck,
  Sun,
  Moon,
  UtensilsCrossed,
  ExternalLink,
  Globe,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import BookingStatus from "./BookingStatus";

export default function Layout() {
  const { totalCount } = useCart();
  const { dark, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: "/", label: t.nav.home },
    { to: "/kitchen", label: `${t.nav.popular} · ${t.nav.chefs}` },
    { to: "/contact", label: `${t.nav.gallery} · ${t.nav.contact}` },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2C1E16] dark:bg-[#1A1412] dark:text-[#F5EFEA] transition-colors duration-300">
      <div className="bg-[#2C1E16] text-[#FAF6F0] dark:bg-[#C85A32] dark:text-white text-[11px] sm:text-xs text-center py-1.5 px-4 font-medium tracking-wide">
        {t.demoBanner}
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#FAF6F0]/85 dark:bg-[#1A1412]/85 border-b border-[#2C1E16]/10 dark:border-[#F5EFEA]/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 font-bold text-lg text-[#C85A32] whitespace-nowrap shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-[#C85A32]/12 border border-[#C85A32]/25 flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4" />
            </span>
            <span className="tracking-tight">{t.brand}</span>
          </NavLink>

          <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-2xl bg-[#2C1E16]/[0.04] dark:bg-white/[0.05] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10">
            {navItems.map((item) => (
              <div key={item.to} className="inline-flex items-center group">
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                      isActive
                        ? "bg-[#C85A32] text-white shadow-sm"
                        : "text-[#2C1E16]/80 dark:text-[#F5EFEA]/80 hover:text-[#C85A32] hover:bg-white/60 dark:hover:bg-white/10"
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <a
                    href={item.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title={`${item.label} — ${t.openNewTab}`}
                    aria-label={`${item.label} — ${t.openNewTab}`}
                    className="opacity-55 hover:opacity-100 transition"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </NavLink>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <label className="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/60 dark:bg-white/5 text-xs hover:border-[#C85A32]/60 transition">
              <Globe className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                aria-label="Language"
                className="bg-transparent outline-none cursor-pointer font-semibold"
              >
                <option value="uz" className="text-[#2C1E16]">UZ</option>
                <option value="en" className="text-[#2C1E16]">EN</option>
                <option value="ru" className="text-[#2C1E16]">RU</option>
              </select>
            </label>

            <button
              onClick={toggleTheme}
              aria-label="Theme toggle"
              className="w-9 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/60 dark:bg-white/5 flex items-center justify-center hover:border-[#C85A32] transition cursor-pointer"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setAdminOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/60 dark:bg-white/5 text-sm font-medium whitespace-nowrap hover:border-[#C85A32] transition cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#C85A32]" />
              <span>{t.admin}</span>
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 h-9 rounded-xl bg-[#C85A32] text-white text-sm font-semibold whitespace-nowrap shadow-sm hover:bg-[#b04b27] active:scale-95 transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{totalCount}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/60 dark:bg-white/5 flex items-center justify-center hover:border-[#C85A32] transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 bg-[#FAF6F0]/95 dark:bg-[#1A1412]/95 px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-[#C85A32] text-white"
                      : "hover:bg-[#2C1E16]/5 dark:hover:bg-white/10"
                  }`
                }
              >
                <span>{item.label}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </NavLink>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setAdminOpen(true);
              }}
              className="sm:hidden w-full flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 text-sm font-medium cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#C85A32]" />
              <span>{t.admin}</span>
            </button>
          </div>
        )}
      </header>

      <main key={location.pathname} className="flex-1 animate-fade-up">
        <Outlet />
      </main>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <BookingStatus open={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  );
}