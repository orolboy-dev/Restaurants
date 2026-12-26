export const IMAGES = {
  hero: "/images/hero.webp",
  interior: "/images/about-interior.png",
  aboutInterior: "/images/about-interior.png",
  pizza: "/images/pizza.webp",
  pizzaDiavola: "/images/pizza-diavola.webp",
  pizzaTruffle: "/images/pizza-truffle.webp",
  burgerEmber: "/images/burger-ember.png",
  burgerSmash: "/images/burger-smash.png",
  burgerChicken: "/images/burger-chicken.png",
  saladBurrata: "/images/salad-burrata.png",
  saladCaesar: "/images/salad-caesar.png",
  saladBeet: "/images/salad-beet.png",
  drinkHibiscus: "/images/drink-hibiscus.png",
  drinkOrange: "/images/drink-orange.png",
  drinkCoffee: "/images/coffee.png",
  chef1: "/images/hero.webp",
  chef2: "/images/hero.webp",
  chef3: "/images/hero.webp",
};

export const FALLBACK_GRADIENTS = {
  hero: "from-[#C85A32]/30 via-[#2C1E16]/25 to-[#1A1412]/40",
  food: "from-[#C85A32]/20 to-[#2C1E16]/15",
  interior: "from-[#2C1E16]/25 to-[#C85A32]/20",
  chef: "from-[#C85A32]/25 to-[#2C1E16]/20",
};

export function handleImageFallback(event, fallbackId = "food-fallback") {
  const img = event.currentTarget;
  img.style.display = "none";
  const fallback = img.parentElement?.querySelector(`[data-fallback="${fallbackId}"]`);
  if (fallback) {
    fallback.classList.remove("hidden");
  }
}