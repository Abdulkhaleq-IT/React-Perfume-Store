import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import type { Product } from '@/types';

interface WishlistButtonProps {
  product: Product;
  variant?: 'icon' | 'full';
  className?: string;
}

export default function WishlistButton({
  product,
  variant = 'icon',
  className = '',
}: WishlistButtonProps) {
  const { isInWishlist, toggle } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  if (variant === 'full') {
    return (
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggle(product);
        }}
        className={`inline-flex items-center justify-center gap-2 border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
          inWishlist
            ? 'border-gold-400 bg-gold-50 text-gold-600'
            : 'border-ivory-300 bg-transparent text-ink-700 hover:border-gold-400 hover:text-gold-500'
        } ${className}`}
        aria-label={inWishlist ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
        aria-pressed={inWishlist}
      >
        <Heart
          size={16}
          className={inWishlist ? 'fill-gold-400' : ''}
          strokeWidth={1.5}
        />
        <span>{inWishlist ? 'في المفضلة' : 'أضف للمفضلة'}</span>
      </button>
    );
  }

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(product);
      }}
      className={`flex h-9 w-9 items-center justify-center bg-ivory-50/90 backdrop-blur-sm transition-all duration-300 hover:bg-ivory-100 ${
        inWishlist ? 'text-gold-500' : 'text-ink-600'
      } ${className}`}
      aria-label={inWishlist ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
      aria-pressed={inWishlist}
    >
      <Heart
        size={18}
        className={inWishlist ? 'fill-gold-400' : ''}
        strokeWidth={1.5}
      />
    </button>
  );
}
