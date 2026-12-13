import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Collection } from '@/types';
import Placeholder from './Placeholder';

interface CollectionCardProps {
  collection: Collection;
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Link
      to={`/collections`}
      className="group relative flex flex-col overflow-hidden border border-ivory-200 bg-ivory-50 transition-all duration-500 hover:border-gold-300 hover:shadow-xl"
    >
      <div className="relative overflow-hidden">
        {collection.image ? (
          <img
            src={collection.image}
            alt={collection.name}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <Placeholder
            aspectRatio="aspect-[16/10]"
            className="transition-transform duration-700 group-hover:scale-105"
            iconClassName="h-14 w-14"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-lg font-bold text-ivory-50">
          {collection.name}
        </h3>
        {collection.description && (
          <p className="mt-1.5 text-xs text-ivory-200/80">
            {collection.description}
          </p>
        )}
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-gold-300 transition-all duration-300 group-hover:gap-3">
          استكشف المجموعة
          <ArrowLeft size={14} strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}
