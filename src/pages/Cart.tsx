import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/formatting';
import { buildWhatsAppUrl, buildOrderMessage, hasWhatsApp } from '@/utils/whatsapp';
import CartItem from '@/components/CartItem';
import EmptyState from '@/components/EmptyState';

export default function Cart() {
  const { items, increaseQuantity, decreaseQuantity, removeFromCart, totals } = useCart();

  const whatsappUrl = hasWhatsApp()
    ? buildWhatsAppUrl(buildOrderMessage(items, totals))
    : '';

  if (items.length === 0) {
    return (
      <div className="container-lux py-10 sm:py-14">
        <div className="mb-8 text-center">
          <h1 className="section-title">سلة التسوق</h1>
          <div className="luxury-divider" />
        </div>
        <EmptyState
          icon={<ShoppingBag size={32} strokeWidth={1.5} />}
          title="سلة التسوق فارغة"
          description="لم تقم بإضافة أي عطور إلى سلة التسوق بعد. تصفح تشكيلتنا واختر ما يناسبك."
          action={
            <Link to="/shop" className="btn-primary">
              ابدأ التسوق
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-lux py-10 sm:py-14">
      <div className="mb-8 text-center">
        <h1 className="section-title">سلة التسوق</h1>
        <div className="luxury-divider" />
        <p className="section-subtitle">لديك {items.length} منتج في السلة</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="border border-ivory-200 bg-ivory-50 px-5 sm:px-6">
            {items.map((item) => (
              <CartItem
                key={item.product.id}
                item={item}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 border border-ivory-200 bg-ivory-50 p-6">
            <h3 className="mb-5 font-display text-lg font-bold text-ink-900">
              ملخص الطلب
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-ink-600">
                <span>المجموع الفرعي</span>
                <span className="font-medium text-ink-900">
                  {formatCurrency(totals.subtotal) || '—'}
                </span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-bronze-500">
                  <span>الخصم</span>
                  <span className="font-medium">
                    -{formatCurrency(totals.discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-ink-600">
                <span>الشحن</span>
                <span className="font-medium text-ink-900">
                  {totals.shipping > 0 ? formatCurrency(totals.shipping) : 'مجاني'}
                </span>
              </div>

              <div className="my-3 h-px bg-ivory-200" />

              <div className="flex justify-between text-base">
                <span className="font-display font-bold text-ink-900">الإجمالي</span>
                <span className="font-display font-bold text-gold-600">
                  {formatCurrency(totals.total) || '—'}
                </span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {whatsappUrl ? (
                <>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-bronze-500 py-3.5 text-sm font-medium text-ivory-50 transition-all duration-300 hover:bg-bronze-600"
                  >
                    <MessageCircle size={18} strokeWidth={1.5} />
                    إرسال الطلب عبر واتساب
                  </a>
                  <button
                    className="btn-primary w-full"
                    disabled
                    title="سيتم تفعيل الدفع الإلكتروني قريبًا"
                  >
                    إتمام الطلب
                  </button>
                </>
              ) : (
                <button
                  className="btn-primary w-full"
                  disabled
                  title="سيتم تفعيل الدفع قريبًا"
                >
                  إتمام الطلب
                </button>
              )}

              <Link
                to="/shop"
                className="flex w-full items-center justify-center gap-2 border border-ivory-300 py-3.5 text-sm font-medium text-ink-700 transition-all hover:bg-ivory-100"
              >
                <ArrowLeft size={16} strokeWidth={1.5} />
                متابعة التسوق
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
