export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#F3ECE1] dark:bg-[#261D1A] py-16 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32] mb-2">09 • Aloqa</p>
          <h2 className="text-3xl font-bold mb-4">Bizni qanday topasiz?</h2>
          <ul className="space-y-3 text-sm opacity-85">
            <li><strong>Manzil:</strong> Toshkent sh., Amir Temur shoh ko‘chasi, 45 (Demo manzil)</li>
            <li><strong>Telefon:</strong> +998 (90) 000-00-00 (Demo)</li>
            <li><strong>Ish vaqti:</strong> Har kuni 10:00 — 23:00</li>
          </ul>
        </div>
        <div className="rounded-2xl overflow-hidden border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 h-60 bg-[#FAF6F0] dark:bg-[#1A1412] flex items-center justify-center text-sm opacity-75">
          📍 Interaktiv xarita joyi (Google Maps / Leaflet ulash uchun tayyor)
        </div>
      </div>
    </section>
  );
}
