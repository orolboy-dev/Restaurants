import { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

export default function CartDrawer({ open, onClose }) {
  const { items, subtotal, updateQty, removeFromCart, clearCart } = useCart();
  const { t } = useLanguage();
  const [ordered, setOrdered] = useState(false);

  if (!open) return null;

  const safeItems = Array.isArray(items) ? items : [];
  const safeSubtotal = Number(subtotal) || 0;

  function handleCheckout() {
    if (safeItems.length === 0) return;
    clearCart();
    setOrdered(true);
    window.setTimeout(() => {
      setOrdered(false);
      onClose();
    }, 1500);
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#FAF6F0] dark:bg-[#1A1412] text-[#2C1E16] dark:text-[#F5EFEA] h-full flex flex-col shadow-2xl border-l border-[#2C1E16]/10 dark:border-[#F5EFEA]/10">
        <div className="px-5 py-4 border-b border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <ShoppingBag className="w-5 h-5 text-[#C85A32]" />
            <span>{t.cartTitle || "Savat"}</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 rounded-xl hover:bg-[#2C1E16]/10 dark:hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {ordered ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-12 h-12 text-[#C85A32] mb-3" />
              <p className="font-bold text-lg">Buyurtma qabul qilindi</p>
              <p className="text-sm opacity-75 mt-1">
                Demo rejimida savat tozalandi.
              </p>
            </div>
          ) : safeItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 opacity-70">
              <ShoppingBag className="w-10 h-10 mb-3 text-[#C85A32]" />
              <p className="font-medium">Savat hozircha bo‘sh</p>
            </div>
          ) : (
            safeItems.map((item) => {
              const itemId = item.id ?? item.name;
              const price = Number(item.price) || 0;
              const qty = Number(item.qty) || 1;
              return (
                <div
                  key={itemId}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 dark:bg-[#241B18] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                  ) : null}

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                    <p className="text-xs text-[#C85A32] font-semibold">
                      ${(price * qty).toFixed(2)}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQty(itemId, qty - 1)}
                        className="w-7 h-7 rounded-lg border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-semibold w-5 text-center">
                        {qty}
                      </span>
                      <button
                        onClick={() => updateQty(itemId, qty + 1)}
                        className="w-7 h-7 rounded-lg border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(itemId)}
                    aria-label="Remove item"
                    className="p-2 rounded-lg text-red-600 hover:bg-red-500/10 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="p-5 border-t border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 space-y-3">
          <div className="flex items-center justify-between font-bold text-base">
            <span>Jami</span>
            <span className="text-[#C85A32]">${safeSubtotal.toFixed(2)}</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={safeItems.length === 0}
            className="w-full py-3 rounded-xl bg-[#C85A32] text-white font-semibold hover:bg-[#b04b27] disabled:opacity-40 transition cursor-pointer"
          >
            Buyurtma berish
          </button>
        </div>
      </div>
    </div>
  );
}