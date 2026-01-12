export function formatPrice(value) {
  const n = Number(value || 0);
  if (!Number.isFinite(n)) return "0";
  return new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 2 }).format(n);
}
