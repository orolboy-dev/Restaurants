import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { ShieldCheck, ShoppingBag, UtensilsCrossed, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import BookingStatus from "./BookingStatus";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { pulse } from "../lib/motion";

export default function Layout() {
  const { totalCount } = useCart();
  const { t } = useLanguage();
  const location = useLocation();

  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const badgeRef = useRef(null);
  const lastCount = useRef(totalCount);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeAdmin = useCallback(() => setAdminOpen(false), []);

  const navItems = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/kitchen", label: t.nav.kitchen },
    { to: "/contact", label: t.nav.contact },
  ];

  // Sahifa yoki #bo'lim o'zgarganda to'g'ri joyga silliq scroll qilish
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        requestAnimationFrame(() =>
          target.scrollIntoView({ behavior: "smooth", block: "start" })
        );
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);

  // Savatga taom qo'shilganda badge "sakrab" o'tadi
  useEffect(() => {
    if (lastCount.current !== totalCount) {
      pulse(badgeRef.current, 1.4);
      lastCount.current = totalCount;
    }
  }, [totalCount]);

  // Escape bosilganda mobil menyu yopiladi
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2C1E16] dark:bg-[#1A1412] dark:text-[#F5EFEA] transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#C85A32] focus:text-white"
      >
        {t.ui.skip}
      </a>

      <div className="bg-[#2C1E16] text-[#FAF6F0] dark:bg-[#C85A32] dark:text-white text-[11px] sm:text-xs text-center py-1.5 px-4 font-medium tracking-wide">
        {t.demoBanner}
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#FAF6F0]/90 dark:bg-[#1A1412]/90 border-b border-[#2C1E16]/10 dark:border-[#F5EFEA]/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <NavLink
            to="/"
            end
            aria-label={t.brand}
            className="flex items-center gap-2.5 font-bold text-lg text-[#C85A32] whitespace-nowrap shrink-0"
          >
            <span className="w-9 h-9 rounded-xl bg-[#C85A32]/12 border border-[#C85A32]/25 flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline tracking-tight">{t.brand}</span>
          </NavLink>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1 p-1 rounded-2xl bg-[#2C1E16]/[0.04] dark:bg-white/[0.05] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                    isActive
                      ? "bg-[#C85A32] text-white shadow-sm"
                      : "text-[#2C1E16]/80 dark:text-[#F5EFEA]/80 hover:text-[#C85A32] hover:bg-white/70 dark:hover:bg-white/10"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher />
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/75 dark:bg-white/5 text-sm font-medium whitespace-nowrap hover:border-[#C85A32] hover:text-[#C85A32] transition cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
              <span>{t.ui.admin}</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`${t.ui.cart}: ${totalCount}`}
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl bg-[#C85A32] text-white text-sm font-semibold whitespace-nowrap shadow-sm hover:bg-[#b04b27] active:scale-95 transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span ref={badgeRef} className="inline-block min-w-[1ch] text-center">
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={t.ui.openMenu}
              aria-expanded={mobileOpen}
              className="lg:hidden w-9 h-9 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/75 dark:bg-white/5 flex items-center justify-center hover:border-[#C85A32] transition cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden border-t border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 bg-[#FAF6F0]/95 dark:bg-[#1A1412]/95 px-4 py-3 space-y-2 animate-fade-up"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? "bg-[#C85A32] text-white"
                      : "hover:bg-[#2C1E16]/5 dark:hover:bg-white/10"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setAdminOpen(true);
              }}
              className="sm:hidden w-full flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 text-sm font-medium cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
              <span>{t.ui.admin}</span>
            </button>
          </nav>
        )}
      </header>

      <main id="main-content" key={location.pathname} className="flex-1 animate-fade-up">
        <Outlet />
      </main>

      <Footer />
      <CartDrawer open={cartOpen} onClose={closeCart} />
      <BookingStatus open={adminOpen} onClose={closeAdmin} />
    </div>
  );
}
