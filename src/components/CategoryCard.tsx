import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { Category } from '@/types';
import Placeholder from './Placeholder';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={`/shop?gender=${encodeURIComponent(category.slug)}`}
      className="group relative flex flex-col overflow-hidden border border-ivory-200 bg-ivory-50 transition-all duration-500 hover:border-gold-300 hover:shadow-xl"
    >
      <div className="relative overflow-hidden">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <Placeholder
            aspectRatio="aspect-[4/5]"
            className="transition-transform duration-700 group-hover:scale-105"
            iconClassName="h-16 w-16"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/20 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 text-center">
        <h3 className="font-display text-lg font-bold text-ivory-50 sm:text-xl">
          {category.name}
        </h3>
        {category.description && (
          <p className="mt-1.5 text-xs text-ivory-200/80">
            {category.description}
          </p>
        )}
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-gold-300 transition-all duration-300 group-hover:gap-3">
          تصفح الفئة
          <ArrowLeft size={14} strokeWidth={1.5} />
        </span>
      </div>
    </Link>
  );
}
