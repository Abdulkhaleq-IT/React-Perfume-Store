import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, Eye } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/formatting';
import Placeholder from '@/components/Placeholder';
import EmptyState from '@/components/EmptyState';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-lux py-10 sm:py-14">
        <div className="mb-8 text-center">
          <h1 className="section-title">المفضلة</h1>
          <div className="luxury-divider" />
        </div>
        <EmptyState
          icon={<Heart size={32} strokeWidth={1.5} />}
          title="لم تتم إضافة أي عطور إلى المفضلة بعد."
          description="تصفح تشكيلتنا واحفظ العطور التي تنال إعجابك للرجوع إليها لاحقًا."
          action={
            <Link to="/shop" className="btn-primary">
              تصفح العطور
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-lux py-10 sm:py-14">
      <div className="mb-8 text-center">
        <h1 className="section-title">المفضلة</h1>
        <div className="luxury-divider" />
        <p className="section-subtitle">لديك {items.length} عطر في المفضلة</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {items.map((product) => {
          const hasPrice = product.price > 0;
          return (
            <div
              key={product.id}
              className="group flex flex-col border border-ivory-200 bg-ivory-50 p-4 transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative mb-4 overflow-hidden">
                <Link to={`/product/${product.id}`}>
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <Placeholder aspectRatio="aspect-[3/4]" iconClassName="h-12 w-12" />
                  )}
                </Link>
              </div>

              {product.brand && (
                <p className="text-[11px] font-medium text-gold-500">{product.brand}</p>
              )}
              <Link to={`/product/${product.id}`}>
                <h3 className="font-display text-base font-bold text-ink-900 hover:text-gold-600">
                  {product.name || 'اسم العطر'}
                </h3>
              </Link>

              <div className="mt-2">
                {hasPrice ? (
                  <span className="font-display text-lg font-bold text-ink-900">
                    {formatCurrency(product.price)}
                  </span>
                ) : (
                  <span className="text-sm text-ink-400">السعر غير متوفر</span>
                )}
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => addToCart(product)}
                  disabled={!hasPrice}
                  className="flex flex-1 items-center justify-center gap-1.5 bg-ink-900 py-2.5 text-xs font-medium text-ivory-50 transition-colors hover:bg-ink-800 disabled:opacity-40"
                >
                  <ShoppingBag size={14} strokeWidth={1.5} />
                  أضف للسلة
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="flex h-9 w-9 items-center justify-center border border-ivory-300 text-ink-700 transition-colors hover:border-gold-400 hover:text-gold-500"
                  aria-label="عرض التفاصيل"
                >
                  <Eye size={16} strokeWidth={1.5} />
                </Link>
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="flex h-9 w-9 items-center justify-center border border-ivory-300 text-ink-400 transition-colors hover:border-bronze-500 hover:text-bronze-500"
                  aria-label="إزالة من المفضلة"
                >
                  <Trash2 size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
