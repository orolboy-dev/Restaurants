const REVIEWS = [
  { id: 1, author: "Aziza T.", text: "Pitsa xamiri juda yupqa va mazali, muhit esa kechki ovqat uchun juda qulay." },
  { id: 2, author: "Sardor M.", text: "Onlayn stol band qilish bir necha soniya oldi. Xizmat sifati a’lo darajada." },
  { id: 3, author: "Dilnoza K.", text: "Citrus Burrata salati va Hibiscus ichimligi eng sevimli tanlovim bo‘ldi." },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="max-w-6xl mx-auto px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32] mb-2">08 • Mijozlar fikri</p>
      <h2 className="text-3xl font-bold mb-8">Mehmonlarimiz taassurotlari</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {REVIEWS.map((r) => (
          <div
            key={r.id}
            className="p-6 rounded-2xl bg-white dark:bg-[#261D1A] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold">{r.author}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#C85A32]/15 text-[#C85A32] font-medium">
                Demo fikr
              </span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">“{r.text}”</p>
          </div>
        ))}
      </div>
    </section>
  );
}
