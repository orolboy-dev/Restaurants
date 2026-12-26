import { useCart } from "../context/CartContext";

export default function FoodCard({ dish }) {
  const { addItem } = useCart();

  return (
    <div className="rounded-2xl bg-white dark:bg-[#261D1A] border border-[#2C1E16]/10 dark:border-[#F5EFEA]/10 overflow-hidden flex flex-col">
      <div className="h-44 bg-[#C85A32]/15 relative flex items-center justify-center">
        <img
          src={dish.image}
          alt={dish.name}
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="w-full h-full object-cover"
        />
        <span className="text-4xl pointer-events-none">🍲</span>
        <span className="absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full bg-[#FAF6F0]/90 dark:bg-[#1A1412]/90 font-medium">
          {dish.category}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-bold text-lg">{dish.name}</h3>
            <span className="font-bold text-[#C85A32]">${dish.price.toFixed(2)}</span>
          </div>
          <p className="text-sm opacity-75 mb-4">{dish.description}</p>
        </div>

        <button
          onClick={() => addItem(dish)}
          className="w-full py-2.5 rounded-xl bg-[#C85A32] text-white text-sm font-medium hover:bg-[#b04b27] transition cursor-pointer"
        >
          + Savatga qo‘shish
        </button>
      </div>
    </div>
  );
}
