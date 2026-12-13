import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  className?: string;
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  className = '',
}: QuantitySelectorProps) {
  return (
    <div
      className={`inline-flex items-center border border-ivory-300 bg-ivory-50 ${className}`}
      role="group"
      aria-label="تحديد الكمية"
    >
      <button
        onClick={onDecrease}
        disabled={quantity <= min}
        className="flex h-10 w-10 items-center justify-center text-ink-700 transition-colors hover:bg-ivory-200 disabled:opacity-40 disabled:hover:bg-transparent"
        aria-label="إنقاص الكمية"
      >
        <Minus size={16} strokeWidth={2} />
      </button>
      <span
        className="min-w-[2.5rem] text-center text-sm font-semibold text-ink-900"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className="flex h-10 w-10 items-center justify-center text-ink-700 transition-colors hover:bg-ivory-200"
        aria-label="زيادة الكمية"
      >
        <Plus size={16} strokeWidth={2} />
      </button>
    </div>
  );
}
