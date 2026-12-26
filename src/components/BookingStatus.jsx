import { useState } from "react";
import { fetchReservations, loginAdmin } from "../services/api";

export default function BookingStatus({ open, onClose }) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("demo1234");
  const [token, setToken] = useState(() => localStorage.getItem("demo_admin_token") || "");
  const [list, setList] = useState([]);
  const [error, setError] = useState("");

  if (!open) return null;

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await loginAdmin({ username, password });
      localStorage.setItem("demo_admin_token", res.token);
      setToken(res.token);
      const data = await fetchReservations(res.token);
      setList(data.reservations || []);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleLoad() {
    setError("");
    try {
      const data = await fetchReservations(token);
      setList(data.reservations || []);
    } catch (err) {
      setError(err.message);
      setToken("");
      localStorage.removeItem("demo_admin_token");
    }
  }

  function handleLogout() {
    localStorage.removeItem("demo_admin_token");
    setToken("");
    setList([]);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-[#FAF6F0] dark:bg-[#1A1412] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Demo Admin Panel (Band qilishlar)</h3>
          <button onClick={onClose} className="text-sm opacity-70 hover:opacity-100 cursor-pointer">
            ✕ Yopish
          </button>
        </div>

        {!token ? (
          <form onSubmit={handleLogin} className="space-y-3">
            <p className="text-xs opacity-75">Demo kirish: admin / demo1234</p>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Login"
              className="w-full px-3 py-2 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parol"
              className="w-full px-3 py-2 rounded-xl border border-[#2C1E16]/15 dark:border-[#F5EFEA]/15 bg-transparent"
            />
            {error && <p className="text-xs text-red-500">{error}</p>}
            <button className="w-full py-2.5 rounded-xl bg-[#C85A32] text-white text-sm font-medium cursor-pointer">
              Kirish
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="flex gap-2">
              <button
                onClick={handleLoad}
                className="px-4 py-2 rounded-xl bg-[#C85A32] text-white text-xs font-medium cursor-pointer"
              >
                Ro‘yxatni yangilash
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl border border-[#2C1E16]/20 dark:border-[#F5EFEA]/20 text-xs cursor-pointer"
              >
                Chiqish
              </button>
            </div>
            {error && <p className="text-xs text-red-500">{error}</p>}
            <div className="max-h-64 overflow-y-auto space-y-2">
              {list.length === 0 ? (
                <p className="text-xs opacity-70">Hozircha yozuvlar yo‘q yoki “Ro‘yxatni yangilash”ni bosing.</p>
              ) : (
                list.map((r) => (
                  <div key={r.id} className="p-3 rounded-xl bg-white dark:bg-[#261D1A] text-xs">
                    <p className="font-bold text-[#C85A32]">{r.bookingCode} • {r.name}</p>
                    <p>{r.phone} • {r.date} {r.time} ({r.guests} kishi)</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
