import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
  showNumber?: boolean;
  count?: number;
}

export default function StarRating({
  rating,
  size = 14,
  showNumber = false,
  count,
}: StarRatingProps) {
  if (rating <= 0) {
    return showNumber ? (
      <span className="text-xs text-ink-400">لا يوجد تقييم</span>
    ) : null;
  }

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center" dir="ltr">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.round(rating);
          return (
            <Star
              key={star}
              size={size}
              className={
                filled
                  ? 'fill-gold-400 text-gold-400'
                  : 'fill-ivory-200 text-ivory-300'
              }
              strokeWidth={1.5}
            />
          );
        })}
      </div>
      {showNumber && (
        <span className="text-xs font-medium text-ink-600">
          {rating.toFixed(1)}
          {count !== undefined && count > 0 && ` (${count})`}
        </span>
      )}
    </div>
  );
}
