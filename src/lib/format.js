// Narx formatlash — bir joyda, shunda valyutani o'zgartirish oson bo'ladi
export function formatPrice(value) {
  const n = Number(value) || 0;
  return `$${n.toFixed(2)}`;
}

// { uz, en, ru } ko'rinishidagi maydondan joriy tildagi matnni olish
export function pick(field, lang) {
  if (!field) return "";
  if (typeof field === "string") return field;
  return field[lang] ?? field.uz ?? "";
}

export function todayISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

// Telefon: faqat raqam va + qoldiriladi, kamida 9 ta raqam bo'lishi kerak
export function isValidPhone(value) {
  const digits = String(value).replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}
