import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import type { CartItem as CartItemType } from '@/types';
import { formatCurrency } from '@/utils/formatting';
import Placeholder from './Placeholder';

interface CartItemProps {
  item: CartItemType;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  const { product, quantity } = item;
  const hasPrice = product.price > 0;

  return (
    <div className="flex gap-4 border-b border-ivory-200 py-5">
      <Link to={`/product/${product.id}`} className="shrink-0">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-28 w-22 object-cover"
            style={{ width: '5.5rem' }}
            loading="lazy"
          />
        ) : (
          <Placeholder aspectRatio="" className="h-28 w-22" iconClassName="h-6 w-6" />
        )}
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div>
            {product.brand && (
              <p className="text-[11px] font-medium text-gold-500">{product.brand}</p>
            )}
            <Link to={`/product/${product.id}`}>
              <h4 className="font-display text-sm font-bold text-ink-900 hover:text-gold-600">
                {product.name || 'اسم العطر'}
              </h4>
            </Link>
            <div className="mt-1 flex gap-2 text-[11px] text-ink-500">
              {product.size && <span>{product.size}</span>}
              {product.gender && <span>• {product.gender}</span>}
            </div>
          </div>
          <button
            onClick={() => onRemove(product.id)}
            className="flex h-8 w-8 items-center justify-center text-ink-400 transition-colors hover:text-bronze-500"
            aria-label="حذف المنتج"
          >
            <Trash2 size={17} strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          {/* Quantity */}
          <div className="inline-flex items-center border border-ivory-300">
            <button
              onClick={() => onDecrease(product.id)}
              className="flex h-8 w-8 items-center justify-center text-ink-700 hover:bg-ivory-200"
              aria-label="إنقاص الكمية"
            >
              <Minus size={14} strokeWidth={2} />
            </button>
            <span className="min-w-[2rem] text-center text-sm font-semibold text-ink-900">
              {quantity}
            </span>
            <button
              onClick={() => onIncrease(product.id)}
              className="flex h-8 w-8 items-center justify-center text-ink-700 hover:bg-ivory-200"
              aria-label="زيادة الكمية"
            >
              <Plus size={14} strokeWidth={2} />
            </button>
          </div>

          {/* Price */}
          <div className="text-left">
            {hasPrice ? (
              <span className="font-display text-base font-bold text-ink-900">
                {formatCurrency(product.price * quantity)}
              </span>
            ) : (
              <span className="text-xs text-ink-400">السعر غير متوفر</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
