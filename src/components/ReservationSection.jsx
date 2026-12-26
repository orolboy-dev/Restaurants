import { useEffect, useMemo, useRef, useState } from "react";
import { Armchair, CalendarCheck2, Sparkles, Users, UtensilsCrossed, X, AlertCircle } from "lucide-react";
import { ACTIVE_BOOKING_KEY, readOrders, saveNewOrder } from "./BookingStatus";
import { useLanguage } from "../context/LanguageContext";
import { isValidPhone, todayISO } from "../lib/format";
import { useScrollReveal } from "../lib/motion";

// Stollar: id saqlanadi (til o'zgarsa ham band holati buzilmaydi)
const TABLES = [
  { id: "T-01", number: 1, seats: 2, zone: "hall", place: "center", tag: "romantic" },
  { id: "T-02", number: 2, seats: 2, zone: "hall", place: "center", tag: "romantic" },
  { id: "T-03", number: 3, seats: 4, zone: "window", place: "window", tag: "view" },
  { id: "T-04", number: 4, seats: 4, zone: "window", place: "window", tag: "view" },
  { id: "T-05", number: 5, seats: 4, zone: "fireplace", place: "fireplace", tag: "cozy" },
  { id: "T-06", number: 6, seats: 4, zone: "fireplace", place: "fireplace", tag: "cozy" },
  { id: "T-07", number: 7, seats: 6, zone: "hall", place: "family", tag: "family" },
  { id: "T-08", number: 8, seats: 6, zone: "hall", place: "family", tag: "family" },
  { id: "T-09", number: 9, seats: 4, zone: "terrace", place: "terrace", tag: "breeze" },
  { id: "T-10", number: 10, seats: 6, zone: "terrace", place: "terrace", tag: "breeze" },
  { id: "T-11", number: 11, seats: 8, zone: "vip", place: "vip", tag: "vip" },
  { id: "T-12", number: 12, seats: 12, zone: "vip", place: "banquet", tag: "banquet" },
];

const ZONES = ["all", "hall", "window", "fireplace", "terrace", "vip"];
const DEFAULT_TABLE = "T-03";
const DEFAULT_TIME = "19:00";

export default function ReservationSection() {
  const { t } = useLanguage();
  const r = t.reservation;
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(todayISO);
  const [time, setTime] = useState(DEFAULT_TIME);
  const [guests, setGuests] = useState(4);
  const [zone, setZone] = useState("all");
  const [tableId, setTableId] = useState(DEFAULT_TABLE);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState({});
  const [orders, setOrders] = useState(() => readOrders());
  const [preOrder, setPreOrder] = useState(null);

  useEffect(() => {
    const sync = () => setOrders(readOrders());
    window.addEventListener("orders-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("orders-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Tanlangan sana va vaqtda band bo'lgan stollar
  const bookedIds = useMemo(() => {
    const set = new Set();
    for (const o of orders) {
      if (o.status === "done") continue;
      if (o.date === date && o.time === time && o.tableId) set.add(o.tableId);
    }
    return set;
  }, [orders, date, time]);

  const tables = useMemo(
    () =>
      TABLES.map((tbl) => {
        const placeName = r.places[tbl.place];
        const label = r.tableLabel(tbl.number, placeName);
        return {
          ...tbl,
          label,
          placeName,
          tagName: r.tags[tbl.tag],
          fullName: `${label} (${r.seats(tbl.seats)})`,
        };
      }),
    [r]
  );

  const visibleTables = zone === "all" ? tables : tables.filter((tbl) => tbl.zone === zone);
  const selected = tables.find((tbl) => tbl.id === tableId) ?? tables[0];
  const selectedBooked = bookedIds.has(selected.id);
  const selectedTooSmall = selected.seats < Number(guests || 1);

  function scrollToMenu() {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function validate() {
    const next = {};
    if (!name.trim()) next.name = r.errName;
    if (!isValidPhone(phone)) next.phone = r.errPhone;
    if (!date) next.date = r.errDate;
    else if (date < todayISO()) next.date = r.errPast;
    if (!time) next.time = r.errTime;
    if (selectedBooked) next.table = r.errBooked;
    if (selectedTooSmall) next.table = r.errSeats;
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const orderId = `ORD-${Math.floor(100 + Math.random() * 900)}`;
    const booking = {
      orderId,
      customerName: name.trim(),
      table: selected.fullName,
      tableId: selected.id,
      date,
      time,
    };

    saveNewOrder({
      id: orderId,
      customerName: booking.customerName,
      phone: phone.trim(),
      date,
      time,
      guests: Number(guests) || selected.seats,
      table: selected.fullName,
      tableId: selected.id,
      items: [],
      note: note.trim(),
      status: "new",
      createdAt: new Date().toLocaleString(),
    });

    sessionStorage.setItem(ACTIVE_BOOKING_KEY, JSON.stringify(booking));
    setOrders(readOrders());
    setName("");
    setPhone("");
    setNote("");
    setErrors({});
    setPreOrder(booking);
  }

  function declinePreOrder() {
    sessionStorage.removeItem(ACTIVE_BOOKING_KEY);
    setPreOrder(null);
  }

  const fieldClass =
    "w-full px-4 py-2.5 rounded-xl border bg-transparent outline-none transition focus:border-[#C85A32] focus-visible:ring-2 focus-visible:ring-[#C85A32]/30";
  const okBorder = "border-[#2C1E16]/15 dark:border-[#F5EFEA]/15";
  const errBorder = "border-red-500 dark:border-red-400";
  const labelClass = "block text-xs font-semibold mb-1.5";
  const errorText = "mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1";

  return (
    <>
      {preOrder && (
        <div
          role="dialog"
          aria-labelledby="pre-order-title"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,600px)] rounded-2xl p-4 sm:p-5 bg-[#2C1E16] text-[#FAF6F0] border border-[#C85A32]/60 shadow-2xl animate-fade-up"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C85A32] flex items-center justify-center shrink-0">
                <UtensilsCrossed className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#F2B097] font-semibold">
                  {preOrder.table} · {r.preKicker}
                </p>
                <h3 id="pre-order-title" className="text-base sm:text-lg font-bold mt-0.5">
                  {r.preTitle}
                </h3>
                <p className="text-xs text-[#FAF6F0]/80 mt-0.5">{r.preDesc}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={declinePreOrder}
              aria-label={t.ui.close}
              className="p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={declinePreOrder}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-white/20 hover:bg-white/10 transition cursor-pointer"
            >
              {r.preNo}
            </button>
            <button
              type="button"
              onClick={() => {
                setPreOrder(null);
                scrollToMenu();
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#C85A32] text-white hover:bg-[#b04b27] transition cursor-pointer"
            >
              {r.preYes}
            </button>
          </div>
        </div>
      )}

      <section id="reservation" ref={sectionRef} className="max-w-5xl mx-auto px-4 pt-10 pb-12 scroll-mt-24">
        <div data-reveal className="rounded-3xl p-6 md:p-10 bg-white/85 dark:bg-[#241B18] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C85A32] font-semibold mb-2">{r.kicker}</p>
          <h2 className="text-3xl font-bold mb-2">{r.title}</h2>
          <p className="text-sm opacity-75 mb-8">{r.subtitle}</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="res-name" className={labelClass}>{r.nameLabel}</label>
                <input
                  id="res-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={r.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  className={`${fieldClass} ${errors.name ? errBorder : okBorder}`}
                />
                {errors.name && <p className={errorText}><AlertCircle className="w-3 h-3" aria-hidden="true" />{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="res-phone" className={labelClass}>{r.phoneLabel}</label>
                <input
                  id="res-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={r.phonePlaceholder}
                  aria-invalid={Boolean(errors.phone)}
                  className={`${fieldClass} ${errors.phone ? errBorder : okBorder}`}
                />
                {errors.phone && <p className={errorText}><AlertCircle className="w-3 h-3" aria-hidden="true" />{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="res-date" className={labelClass}>{r.dateLabel}</label>
                <input
                  id="res-date"
                  type="date"
                  min={todayISO()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  className={`${fieldClass} ${errors.date ? errBorder : okBorder}`}
                />
                {errors.date && <p className={errorText}><AlertCircle className="w-3 h-3" aria-hidden="true" />{errors.date}</p>}
              </div>

              <fieldset>
                <legend className={labelClass}>{r.timeLabel} · {r.guestsLabel}</legend>
                <div className="grid grid-cols-[1.35fr_0.65fr] gap-2">
                  <label className="sr-only" htmlFor="res-time">{r.timeLabel}</label>
                  <input
                    id="res-time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={`${fieldClass} px-2.5 text-sm ${okBorder}`}
                  />
                  <label className="sr-only" htmlFor="res-guests">{r.guestsLabel}</label>
                  <input
                    id="res-guests"
                    type="number"
                    min="1"
                    max="20"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={`${fieldClass} px-2.5 text-sm ${okBorder}`}
                  />
                </div>
              </fieldset>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Armchair className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
                  <span className="text-sm font-bold">
                    {r.pickTable}: <span className="text-[#C85A32]">{selected.fullName}</span>
                  </span>
                </div>

                <div role="group" aria-label={r.pickTable} className="flex flex-wrap gap-1.5">
                  {ZONES.map((key) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={zone === key}
                      onClick={() => setZone(key)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                        zone === key
                          ? "bg-[#C85A32] text-white"
                          : "bg-[#FAF6F0] dark:bg-[#1A1412] border border-[#2C1E16]/12 dark:border-[#F5EFEA]/12 hover:border-[#C85A32]"
                      }`}
                    >
                      {r.zones[key]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {visibleTables.map((tbl) => {
                  const isBooked = bookedIds.has(tbl.id);
                  const isSelected = tbl.id === selected.id;
                  const tooSmall = tbl.seats < Number(guests || 1);
                  const disabled = isBooked || tooSmall;

                  return (
                    <button
                      key={tbl.id}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={disabled}
                      title={isBooked ? r.booked : tooSmall ? r.errSeats : tbl.label}
                      onClick={() => {
                        setTableId(tbl.id);
                        setErrors((prev) => ({ ...prev, table: undefined }));
                      }}
                      className={`group text-left p-3.5 rounded-2xl border transition-all duration-200 ${
                        disabled
                          ? "opacity-45 cursor-not-allowed bg-zinc-500/10 border-zinc-500/20"
                          : isSelected
                          ? "bg-[#C85A32] text-white border-[#C85A32] shadow-md -translate-y-0.5 cursor-pointer"
                          : "bg-[#FAF6F0] dark:bg-[#1A1412] border-[#2C1E16]/12 dark:border-[#F5EFEA]/12 hover:border-[#C85A32] hover:-translate-y-0.5 cursor-pointer"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className={`text-xs font-bold ${isSelected ? "text-white" : "text-[#C85A32]"}`}>
                          T-{String(tbl.number).padStart(2, "0")}
                        </span>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            isBooked
                              ? "bg-red-500/15 text-red-600 dark:text-red-300"
                              : isSelected
                              ? "bg-white/20 text-white"
                              : "bg-[#C85A32]/12 text-[#C85A32]"
                          }`}
                        >
                          {isBooked ? r.booked : tbl.tagName}
                        </span>
                      </div>

                      <p className="font-semibold text-sm leading-tight">{tbl.placeName}</p>

                      <div className={`mt-2 inline-flex items-center gap-1 text-xs ${isSelected ? "text-white/90" : "opacity-75"}`}>
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{r.seats(tbl.seats)}</span>
                        {tbl.zone === "vip" && !isBooked && <Sparkles className="w-3 h-3 ml-0.5" aria-hidden="true" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {(errors.table || selectedBooked || selectedTooSmall) && (
                <p className={errorText} role="alert">
                  <AlertCircle className="w-3 h-3" aria-hidden="true" />
                  {errors.table || (selectedBooked ? r.errBooked : r.errSeats)}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="res-note" className={labelClass}>{r.noteLabel}</label>
              <input
                id="res-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={r.notePlaceholder}
                className={`${fieldClass} ${okBorder}`}
              />
            </div>

            <button
              type="submit"
              disabled={selectedBooked || selectedTooSmall}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#C85A32] text-white font-semibold hover:bg-[#b04b27] active:scale-[0.99] transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>{r.submit(selected.label)}</span>
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
