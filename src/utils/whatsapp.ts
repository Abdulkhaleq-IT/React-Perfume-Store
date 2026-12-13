import { storeInfo } from '@/data/storeInfo';
import type { CartItem } from '@/types';
import { formatCurrency } from './formatting';

export function getWhatsAppNumber(): string {
  return storeInfo.whatsapp.replace(/[^0-9]/g, '');
}

export function hasWhatsApp(): boolean {
  return getWhatsAppNumber().length > 0;
}

export function buildWhatsAppUrl(message: string): string {
  const number = getWhatsAppNumber();
  if (!number) return '';
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(items: CartItem[], totals: {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}): string {
  let message = `طلب جديد من ${storeInfo.name}\n\n`;

  if (items.length === 0) {
    message += 'لا توجد منتجات في الطلب.\n';
    return message;
  }

  message += 'المنتجات:\n';
  message += '————————————\n';

  items.forEach((item, index) => {
    message += `${index + 1}. ${item.product.name}\n`;
    if (item.product.brand) message += `   العلامة: ${item.product.brand}\n`;
    if (item.product.size) message += `   الحجم: ${item.product.size}\n`;
    message += `   الكمية: ${item.quantity}\n`;
    if (item.product.price) {
      message += `   السعر: ${formatCurrency(item.product.price)}\n`;
      message += `   المجموع: ${formatCurrency(item.product.price * item.quantity)}\n`;
    }
    message += '\n';
  });

  message += '————————————\n';
  message += `المجموع الفرعي: ${formatCurrency(totals.subtotal)}\n`;
  if (totals.discount > 0) message += `الخصم: ${formatCurrency(totals.discount)}\n`;
  if (totals.shipping > 0) message += `الشحن: ${formatCurrency(totals.shipping)}\n`;
  message += `الإجمالي: ${formatCurrency(totals.total)}\n`;

  return message;
}

export function buildProductInquiryMessage(productName: string): string {
  return `مرحبًا، أود الاستفسار عن العطر: ${productName}`;
}
