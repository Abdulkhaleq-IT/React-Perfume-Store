import type { Product } from '@/types';
import ProductCard from './ProductCard';
import EmptyState from './EmptyState';
import { PackageOpen } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  emptyDescription?: string;
  columns?: 2 | 3 | 4;
}

export default function ProductGrid({
  products,
  emptyMessage = 'سيتم إضافة العطور قريبًا.',
  emptyDescription = 'نحن نختار بعناية أرقى العطور لتقديم تجربة استثنائية. ترقبوا وصولنا قريبًا.',
  columns = 4,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={<PackageOpen size={32} strokeWidth={1.5} />}
        title={emptyMessage}
        description={emptyDescription}
      />
    );
  }

  const colClasses = {
    2: 'grid-cols-2 lg:grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${colClasses[columns]} gap-4 sm:gap-6`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
