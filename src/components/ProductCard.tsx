import { Link } from 'react-router-dom';
import { Eye, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types';
import { formatCurrency, calculateDiscount } from '@/utils/formatting';
import { useCart } from '@/context/CartContext';
import Placeholder from './Placeholder';
import StarRating from './StarRating';
import WishlistButton from './WishlistButton';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = calculateDiscount(product.price, product.oldPrice);
  const hasPrice = product.price > 0;

  return (
    <article className="group card-lux relative flex flex-col overflow-hidden">
      {/* Image area */}
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`} className="block">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <Placeholder
              aspectRatio="aspect-[3/4]"
              className="transition-transform duration-700 group-hover:scale-105"
              iconClassName="h-14 w-14"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          {product.isNewArrival && (
            <span className="bg-ink-900 px-3 py-1 text-[10px] font-medium tracking-wider text-ivory-50">
              جديد
            </span>
          )}
          {discount > 0 && (
            <span className="bg-gold-400 px-3 py-1 text-[10px] font-medium tracking-wider text-ink-900">
              {discount}%-
            </span>
          )}
          {!product.inStock && hasPrice && (
            <span className="bg-bronze-500 px-3 py-1 text-[10px] font-medium tracking-wider text-ivory-50">
              نفد
            </span>
          )}
        </div>

        {/* Wishlist */}
        <div className="absolute left-3 top-3">
          <WishlistButton product={product} />
        </div>

        {/* Quick view */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink-900/85 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Link
            to={`/product/${product.id}`}
            className="flex items-center justify-center gap-2 py-3 text-xs font-medium text-ivory-50 transition-colors hover:text-gold-300"
          >
            <Eye size={15} strokeWidth={1.5} />
            عرض التفاصيل
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {product.brand && (
          <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-gold-500">
            {product.brand}
          </p>
        )}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-display text-base font-bold leading-snug text-ink-900 transition-colors group-hover:text-gold-600">
            {product.name || 'اسم العطر'}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-3 text-[11px] text-ink-500">
          {product.gender && <span>{product.gender}</span>}
          {product.concentration && (
            <>
              <span className="text-ivory-300">|</span>
              <span>{product.concentration}</span>
            </>
          )}
          {product.size && (
            <>
              <span className="text-ivory-300">|</span>
              <span>{product.size}</span>
            </>
          )}
        </div>

        <div className="mt-2">
          <StarRating rating={product.rating} showNumber count={product.reviewsCount} />
        </div>

        {/* Price + actions */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            {hasPrice ? (
              <>
                <span className="font-display text-lg font-bold text-ink-900">
                  {formatCurrency(product.price)}
                </span>
                {product.oldPrice > 0 && product.oldPrice > product.price && (
                  <span className="text-xs text-ink-400 line-through">
                    {formatCurrency(product.oldPrice)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-sm text-ink-400">السعر غير متوفر</span>
            )}
          </div>

          <button
            onClick={() => addToCart(product)}
            disabled={!hasPrice}
            className="mt-3 flex w-full items-center justify-center gap-2 border border-ink-300 bg-transparent py-2.5 text-xs font-medium text-ink-800 transition-all duration-300 hover:border-ink-900 hover:bg-ink-900 hover:text-ivory-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink-800"
            aria-label={`إضافة ${product.name || 'المنتج'} إلى السلة`}
          >
            <ShoppingBag size={15} strokeWidth={1.5} />
            أضف إلى السلة
          </button>
        </div>
      </div>
    </article>
  );
}
