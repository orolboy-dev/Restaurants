import { useState } from "react";
import { createReservation, getReservationByCode } from "../services/api";

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "19:00",
    guests: 2,
    note: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(null);

  const [lookupCode, setLookupCode] = useState("");
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupError, setLookupError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await createReservation(form);
      setBooked(res.reservation);
      setForm({ name: "", phone: "", date: "", time: "19:00", guests: 2, note: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCheck(e) {
    e.preventDefault();
    setLookupError("");
    setLookupResult(null);
    if (!lookupCode.trim()) return;
    try {
      const res = await getReservationByCode(lookupCode);
      setLookupResult(res.reservation);
    } catch (err) {
      setLookupError(err.message);
    }
  }

  return (
    <section id="reservation" className="max-w-6xl mx-auto px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32] mb-2">05 • Stol band qilish</p>
      <h2 className="text-3xl font-bold mb-8">Onlayn stol band qilish (Demo)</h2>

      <div className="grid lg:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-[#261D1A] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Ismingiz"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="px-4 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
            />
            <input
              required
              placeholder="Telefon (+998 90 123 45 67)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="px-4 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
            />
            <input
              required
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="px-4 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="px-3 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
              />
              <input
                required
                type="number"
                min="1"
                max="20"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="px-3 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
              />
            </div>
          </div>

          <input
            placeholder="Qo‘shimcha izoh (ixtiyoriy)"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
          />

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-[#C85A32] text-white font-medium hover:bg-[#b04b27] transition cursor-pointer disabled:opacity-50"
          >
            {loading ? "Yuborilmoqda..." : "Stol band qilish"}
          </button>

          {booked && (
            <div className="p-4 rounded-xl bg-[#C85A32]/15 border border-[#C85A32]/30 text-sm space-y-1">
              <p className="font-bold text-[#C85A32]">
                Stolingiz band qilindi! Kod: {booked.bookingCode}
              </p>
              <p>
                {booked.name} • {booked.date} soat {booked.time} ({booked.guests} kishi)
              </p>
              <p className="text-xs opacity-75">Holati: {booked.status}</p>
            </div>
          )}
        </form>

        <div className="p-6 rounded-2xl bg-[#F3ECE1] dark:bg-[#261D1A] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 space-y-4">
          <h3 className="font-bold text-lg">Band qilish holatini tekshirish</h3>
          <p className="text-xs opacity-75">Masalan: RES-1234</p>
          <form onSubmit={handleCheck} className="space-y-3">
            <input
              placeholder="Band qilish kodi"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-white dark:bg-[#1A1412]"
            />
            <button className="w-full py-2.5 rounded-xl bg-[#2C1E16] text-white dark:bg-[#C85A32] text-sm font-medium cursor-pointer">
              Tekshirish
            </button>
          </form>

          {lookupError && <p className="text-xs text-red-500">{lookupError}</p>}
          {lookupResult && (
            <div className="p-3 rounded-xl bg-white dark:bg-[#1A1412] text-xs space-y-1">
              <p className="font-bold text-[#C85A32]">{lookupResult.bookingCode} — {lookupResult.status}</p>
              <p>{lookupResult.name} ({lookupResult.guests} kishi)</p>
              <p>{lookupResult.date} • {lookupResult.time}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
