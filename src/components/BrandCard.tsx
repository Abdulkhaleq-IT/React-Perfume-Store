import type { Brand } from '@/types';
import Placeholder from './Placeholder';

interface BrandCardProps {
  brand: Brand;
}

export default function BrandCard({ brand }: BrandCardProps) {
  return (
    <div className="group flex flex-col items-center border border-ivory-200 bg-ivory-50 p-6 text-center transition-all duration-300 hover:border-gold-300 hover:shadow-lg">
      <div className="mb-4 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-ivory-200">
        {brand.logo ? (
          <img
            src={brand.logo}
            alt={brand.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <Placeholder
            aspectRatio=""
            className="h-full w-full rounded-full"
            iconClassName="h-8 w-8"
          />
        )}
      </div>
      <h3 className="font-display text-base font-bold text-ink-900">
        {brand.name}
      </h3>
      {brand.description && (
        <p className="mt-2 text-xs text-ink-600">{brand.description}</p>
      )}
    </div>
  );
}
