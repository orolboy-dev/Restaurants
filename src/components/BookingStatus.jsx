import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  X,
  Lock,
  User,
  Phone,
  Calendar,
  Clock,
  Users,
  Armchair,
  UtensilsCrossed,
  CheckCircle2,
  Trash2,
  LogOut,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../lib/format";

// Versiya o'zgarganda eski (boshqa tuzilishdagi) ma'lumotlar bilan to'qnashuv bo'lmaydi
export const ORDERS_STORAGE_KEY = "ochoq_olov_orders_v2";
export const ACTIVE_BOOKING_KEY = "ochoq_olov_active_booking";
const ADMIN_AUTH_KEY = "ochoq_olov_admin_auth";
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123"; // faqat demo uchun

const SAMPLE_ORDERS = [
  {
    id: "ORD-101",
    customerName: "Sardor Karimov",
    phone: "+998 90 123 45 67",
    date: "2026-12-26",
    time: "19:30",
    guests: 4,
    table: "Stol #4 · Deraza yonida (4 kishilik)",
    tableId: "T-04",
    items: [
      { name: "Terrakota Margarita", qty: 2, price: 9.5 },
      { name: "Tutunli Ember burger", qty: 2, price: 11.0 },
      { name: "Ziravorli Hibiscus fizz", qty: 4, price: 4.5 },
    ],
    note: "Tug‘ilgan kun uchun sham bo‘lsa yaxshi bo‘lardi",
    status: "new",
    createdAt: "2026-12-26 16:40",
  },
];

export function readOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(SAMPLE_ORDERS));
      return SAMPLE_ORDERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readRawOrders() {
  try {
    return localStorage.getItem(ORDERS_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribeOrders(callback) {
  window.addEventListener("orders-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("orders-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function writeOrders(orders) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    /* ignore quota errors */
  }
  window.dispatchEvent(new Event("orders-updated"));
}

export function saveNewOrder(order) {
  const updated = [order, ...readOrders()];
  writeOrders(updated);
  return updated;
}

// Savatdagi taomlarni band qilingan stolga biriktiradi; stol bo'lmasa tezkor zakaz yaratadi.
// Qaytaradi: biriktirilgan band (yoki null — tezkor zakaz bo'lgan holatda)
export function attachItemsToActiveBooking(cartItems, labels = {}) {
  const current = readOrders();
  let active = null;
  try {
    const raw = sessionStorage.getItem(ACTIVE_BOOKING_KEY);
    active = raw ? JSON.parse(raw) : null;
  } catch {
    active = null;
  }

  if (active?.orderId && current.some((o) => o.id === active.orderId)) {
    const updated = current.map((o) =>
      o.id === active.orderId
        ? { ...o, items: [...(Array.isArray(o.items) ? o.items : []), ...cartItems] }
        : o
    );
    writeOrders(updated);
    sessionStorage.removeItem(ACTIVE_BOOKING_KEY);
    return active;
  }

  const now = new Date();
  writeOrders([
    {
      id: `ORD-${Math.floor(100 + Math.random() * 900)}`,
      customerName: labels.quickName || "Menu order",
      phone: labels.notProvided || "—",
      date: now.toISOString().slice(0, 10),
      time: now.toTimeString().slice(0, 5),
      guests: 1,
      table: labels.quickTable || "—",
      tableId: null,
      items: cartItems,
      note: "",
      status: "new",
      createdAt: now.toLocaleString(),
    },
    ...current,
  ]);
  return null;
}

const STATUS_STYLE = {
  new: "bg-[#C85A32]/15 text-[#C85A32]",
  confirmed: "bg-emerald-600/15 text-emerald-700 dark:text-emerald-300",
  done: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-300",
};

export default function BookingStatus({ open, onClose }) {
  const { t } = useLanguage();
  const a = t.admin;
  const panelRef = useRef(null);

  const [isAuth, setIsAuth] = useState(() => sessionStorage.getItem(ADMIN_AUTH_KEY) === "true");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  // Buyurtmalar localStorage'dan olinadi va o'zgarganda avtomatik yangilanadi
  const rawOrders = useSyncExternalStore(subscribeOrders, readRawOrders);
  const orders = useMemo(() => readOrders(), [rawOrders]);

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

  const visibleOrders = useMemo(
    () => (filter === "all" ? orders : orders.filter((o) => o.status === filter)),
    [orders, filter]
  );

  if (!open) return null;

  function handleLogin(e) {
    e.preventDefault();
    if (username.trim() === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      setIsAuth(true);
      setError("");
    } else {
      setError(a.wrong);
    }
    setPassword("");
  }

  function handleLogout() {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    setIsAuth(false);
    setUsername("");
    setPassword("");
  }

  function updateOrders(next) {
    writeOrders(next);
  }

  function setStatus(id, status) {
    updateOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
  }

  function removeOrder(id) {
    updateOrders(orders.filter((o) => o.id !== id));
  }

  const btnBase = "inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={isAuth ? a.panelTitle(orders.length) : a.loginTitle}
        className={`w-full ${isAuth ? "max-w-4xl" : "max-w-md"} max-h-[90vh] flex flex-col rounded-3xl bg-[#FAF6F0] dark:bg-[#1E1714] text-[#2C1E16] dark:text-[#F5EFEA] border border-[#2C1E16]/12 dark:border-[#F5EFEA]/12 shadow-2xl overflow-hidden outline-none animate-fade-up`}
      >
        <div className="px-6 py-4 border-b border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <Lock className="w-5 h-5 text-[#C85A32] shrink-0" aria-hidden="true" />
            <h3 className="font-bold text-lg truncate">
              {isAuth ? a.panelTitle(orders.length) : a.loginTitle}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {isAuth && (
              <button
                type="button"
                onClick={handleLogout}
                className={`${btnBase} border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 hover:border-[#C85A32] hover:text-[#C85A32]`}
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{a.logout}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={a.close}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-sm opacity-75 hover:opacity-100 hover:bg-[#2C1E16]/5 dark:hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{a.close}</span>
            </button>
          </div>
        </div>

        {!isAuth ? (
          <form onSubmit={handleLogin} autoComplete="off" className="p-6 space-y-4">
            <div>
              <label htmlFor="admin-login" className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">
                {a.login}
              </label>
              <input
                id="admin-login"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={a.loginPlaceholder}
                required
                className="w-full px-4 py-3 rounded-2xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/80 dark:bg-white/5 outline-none focus:border-[#C85A32] transition"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold uppercase tracking-wider opacity-75 mb-1.5">
                {a.password}
              </label>
              <input
                id="admin-pass"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={a.passwordPlaceholder}
                required
                className="w-full px-4 py-3 rounded-2xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white/80 dark:bg-white/5 outline-none focus:border-[#C85A32] transition"
              />
            </div>

            {error && (
              <div role="alert" className="flex items-center gap-2 text-xs font-medium text-red-600 bg-red-500/10 px-3.5 py-2.5 rounded-xl">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#C85A32] text-white font-semibold hover:bg-[#b04b27] active:scale-[0.99] transition cursor-pointer"
            >
              {a.signIn}
            </button>

            <p className="text-[11px] text-center opacity-60">{a.demoHint}</p>
          </form>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <div className="flex flex-wrap gap-2" role="tablist">
              {Object.keys(a.filters).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={filter === key}
                  onClick={() => setFilter(key)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    filter === key
                      ? "bg-[#C85A32] text-white"
                      : "border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 hover:border-[#C85A32]"
                  }`}
                >
                  {a.filters[key]}
                </button>
              ))}
            </div>

            {visibleOrders.length === 0 ? (
              <p className="text-center py-12 opacity-70 text-sm">{a.empty}</p>
            ) : (
              <div className="space-y-4">
                {visibleOrders.map((order) => {
                  const items = Array.isArray(order.items) ? order.items : [];
                  const total = items.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.qty) || 1), 0);
                  const status = order.status || "new";

                  return (
                    <article key={order.id} className="rounded-2xl p-5 bg-white/85 dark:bg-[#261E1B] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 shadow-xs space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#C85A32]">#{order.id}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_STYLE[status] || STATUS_STYLE.new}`}>
                              {a.status[status] || a.status.new}
                            </span>
                          </div>
                          <h4 className="font-bold text-base mt-1 flex items-center gap-2">
                            <User className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
                            <span>{order.customerName}</span>
                          </h4>
                          <p className="text-xs opacity-75 flex items-center gap-1.5 mt-0.5">
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{order.phone}</span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {status !== "confirmed" && status !== "done" && (
                            <button
                              type="button"
                              onClick={() => setStatus(order.id, "confirmed")}
                              className={`${btnBase} bg-emerald-600 text-white hover:bg-emerald-700`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{a.confirm}</span>
                            </button>
                          )}
                          {status !== "done" && (
                            <button
                              type="button"
                              onClick={() => setStatus(order.id, "done")}
                              className={`${btnBase} border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 hover:border-[#C85A32]`}
                            >
                              {a.arrived}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeOrder(order.id)}
                            aria-label={a.remove}
                            title={a.remove}
                            className="p-1.5 rounded-xl text-red-600 hover:bg-red-500/10 transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <dl className="grid sm:grid-cols-4 gap-2.5 text-xs p-3 rounded-xl bg-[#FAF6F0] dark:bg-[#1A1412]">
                        <Info icon={Calendar} label={a.date} value={order.date || "—"} />
                        <Info icon={Clock} label={a.arrival} value={order.time || "—"} />
                        <Info icon={Users} label={a.guests} value={a.guestsCount(order.guests || 1)} />
                        <Info icon={Armchair} label={a.table} value={order.table || "—"} />
                      </dl>

                      <div className="border-t border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 pt-3">
                        <p className="text-xs font-semibold uppercase tracking-wider opacity-70 mb-2 flex items-center gap-1.5">
                          <UtensilsCrossed className="w-3.5 h-3.5 text-[#C85A32]" aria-hidden="true" />
                          <span>{a.preOrder}</span>
                        </p>

                        {items.length === 0 ? (
                          <p className="text-xs opacity-65">{a.noPreOrder}</p>
                        ) : (
                          <div className="space-y-1.5">
                            {items.map((it, i) => (
                              <div key={`${order.id}-${i}`} className="flex items-center justify-between text-xs py-1 px-2.5 rounded-lg bg-[#2C1E16]/[0.03] dark:bg-white/[0.04]">
                                <span>
                                  <strong>{it.qty}×</strong> {it.name}
                                </span>
                                <span className="font-semibold text-[#C85A32]">
                                  {formatPrice((Number(it.price) || 0) * (Number(it.qty) || 1))}
                                </span>
                              </div>
                            ))}
                            <div className="flex items-center justify-between text-xs font-bold pt-1.5">
                              <span>{a.preTotal}</span>
                              <span className="text-[#C85A32] text-sm">{formatPrice(total)}</span>
                            </div>
                          </div>
                        )}

                        {order.note ? <p className="text-xs italic opacity-75 mt-2">{a.note(order.note)}</p> : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-[#C85A32] shrink-0" aria-hidden="true" />
      <div>
        <dt className="opacity-60 block">{label}</dt>
        <dd className="m-0 font-semibold">{value}</dd>
      </div>
    </div>
  );
}
