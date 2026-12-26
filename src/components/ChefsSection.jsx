import { CHEFS } from "../data/chefsData";

export default function ChefsSection() {
  return (
    <section id="chefs" className="max-w-6xl mx-auto px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#C85A32] mb-2">06 • Oshpazlar</p>
      <h2 className="text-3xl font-bold mb-8">Jamoamiz ustalari</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {CHEFS.map((chef) => (
          <div
            key={chef.id}
            className="p-6 rounded-2xl bg-white dark:bg-[#261D1A] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 flex items-center gap-5"
          >
            <div className="w-20 h-20 rounded-2xl bg-[#C85A32]/15 flex items-center justify-center text-3xl shrink-0 overflow-hidden">
              <img
                src={chef.image}
                alt={chef.name}
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="w-full h-full object-cover"
              />
              <span>👨‍🍳</span>
            </div>
            <div>
              <h3 className="font-bold text-lg">{chef.name}</h3>
              <p className="text-sm text-[#C85A32] font-medium">{chef.role} • {chef.experience}</p>
              <p className="text-sm opacity-75 mt-1">{chef.specialty}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
