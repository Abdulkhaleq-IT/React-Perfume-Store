export function formatPrice(price: number): string {
  if (price === 0 || !price) return '';
  return new Intl.NumberFormat('ar-EG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatCurrency(price: number): string {
  const formatted = formatPrice(price);
  if (!formatted) return '';
  return `${formatted} ر.س`;
}

export function calculateDiscount(price: number, oldPrice: number): number {
  if (!oldPrice || oldPrice <= 0 || price <= 0) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
