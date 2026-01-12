export function validateProductForm({ name, price, image, description }) {
  const errors = {};

  const n = (name || "").trim();
  if (n.length < 2) errors.name = "الاسم قصير بزاف";
  if (n.length > 80) errors.name = "الاسم طويل بزاف";

  const p = Number(price);
  if (!Number.isFinite(p)) errors.price = "الثمن غير صالح";
  if (p <= 0) errors.price = "الثمن خاصو يكون أكبر من 0";
  if (p > 100000) errors.price = "الثمن كبير بزاف";

  const img = (image || "").trim();
  if (!img) errors.image = "رابط الصورة مطلوب";
  else if (!/^https?:\/\/.+/i.test(img)) errors.image = "رابط الصورة خاصو يبدا بـ http أو https";

  const d = (description || "").trim();
  if (d.length > 500) errors.description = "الوصف طويل بزاف";

  return errors;
}
