import { useEffect, useRef, useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, Armchair } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { findDish } from "../data/menuData";
import { formatPrice, pick } from "../lib/format";
import MediaImage from "./MediaImage";
import { ACTIVE_BOOKING_KEY, attachItemsToActiveBooking } from "./BookingStatus";

function readActiveBooking() {
  try {
    const raw = sessionStorage.getItem(ACTIVE_BOOKING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function CartDrawer({ open, onClose }) {
  const { items, subtotal, updateQty, removeFromCart, clearCart } = useCart();
  const { t, lang } = useLanguage();
  const [sent, setSent] = useState(null);
  const panelRef = useRef(null);
  // Escape bilan yopish va fon scroll'ini to'xtatish
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeBooking = readActiveBooking();

  function handleConfirm() {
    if (items.length === 0) return;
    const labels = {
      quickName: t.cart.quickName,
      notProvided: t.cart.notProvided,
      quickTable: t.cart.quickTable,
    };
    const booking = attachItemsToActiveBooking(items, labels);
    clearCart();
    setSent(booking ?? { quick: true });
    window.setTimeout(() => {
      setSent(null);
      onClose();
    }, 1600);
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.title}
        className="w-full max-w-md bg-[#FAF6F0] dark:bg-[#1A1412] text-[#2C1E16] dark:text-[#F5EFEA] h-full flex flex-col shadow-2xl border-l border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 outline-none animate-fade-up"
      >
        <div className="px-5 py-4 border-b border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <ShoppingBag className="w-5 h-5 text-[#C85A32]" aria-hidden="true" />
            <span>{t.cart.title}</span>
            {items.length > 0 && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#C85A32]/15 text-[#C85A32]">
                {items.reduce((sum, it) => sum + (Number(it.qty) || 1), 0)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cart.closeCart}
            className="p-2 rounded-xl hover:bg-[#2C1E16]/10 dark:hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-fade-up">
              <CheckCircle2 className="w-12 h-12 text-[#C85A32] mb-3" aria-hidden="true" />
              <p className="font-bold text-lg">{sent.quick ? t.cart.sentQuick : t.cart.sentTitle}</p>
              {!sent.quick && sent.table && (
                <p className="text-xs opacity-80 mt-1">{t.cart.sentFor(sent.table, sent.customerName)}</p>
              )}
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 opacity-75">
              <ShoppingBag className="w-10 h-10 mb-3 text-[#C85A32]" aria-hidden="true" />
              <p className="font-medium">{t.cart.empty}</p>
              <p className="text-xs opacity-75 mt-1">{t.cart.emptyHint}</p>
            </div>
          ) : (
            <>
              {activeBooking?.table && (
                <div className="p-3 rounded-2xl bg-[#C85A32]/12 border border-[#C85A32]/25 text-xs flex items-center gap-2.5">
                  <Armchair className="w-4 h-4 text-[#C85A32] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#C85A32]">{activeBooking.table}</p>
                    <p className="opacity-80">
                      {activeBooking.customerName} · {activeBooking.date}, {activeBooking.time}
                    </p>
                  </div>
                </div>
              )}

              {items.map((item) => {
                const dish = findDish(item.id);
                const name = dish ? pick(dish.name, lang) : item.name;
                const image = dish?.image ?? item.image;
                const qty = Number(item.qty) || 1;
                const price = Number(item.price) || 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 dark:bg-[#241B18] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10"
                  >
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#C85A32]/15">
                      <MediaImage src={image} alt={name} label="" iconClassName="w-5 h-5 text-[#C85A32]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm truncate">{name}</h4>
                      <p className="text-xs text-[#C85A32] font-semibold">{formatPrice(price * qty)}</p>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          aria-label={t.cart.decrease}
                          onClick={() => updateQty(item.id, qty - 1)}
                          className="w-7 h-7 rounded-lg border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 flex items-center justify-center hover:border-[#C85A32] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="text-xs font-semibold w-5 text-center" aria-live="polite">
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={t.cart.increase}
                          onClick={() => updateQty(item.id, qty + 1)}
                          className="w-7 h-7 rounded-lg border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 flex items-center justify-center hover:border-[#C85A32] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={t.cart.remove}
                      className="p-2 rounded-lg text-red-600 hover:bg-red-500/10 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {!sent && (
          <div className="p-5 border-t border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 space-y-3">
            <div className="flex items-center justify-between font-bold text-base">
              <span>{t.cart.total}</span>
              <span className="text-[#C85A32]">{formatPrice(subtotal)}</span>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              disabled={items.length === 0}
              className="w-full py-3 rounded-xl bg-[#C85A32] text-white font-semibold hover:bg-[#b04b27] disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              {t.cart.confirm}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
