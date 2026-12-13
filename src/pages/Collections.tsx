import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { collections } from '@/data/collections';
import { products } from '@/data/products';
import CollectionCard from '@/components/CollectionCard';
import EmptyState from '@/components/EmptyState';

export default function Collections() {
  return (
    <div className="container-lux py-10 sm:py-14">
      <div className="mb-8 text-center">
        <h1 className="section-title">المجموعات</h1>
        <div className="luxury-divider" />
        <p className="section-subtitle">مجموعات منسقة بعناية تناسب كل ذوق ومناسبة</p>
      </div>

      {collections.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {collections.map((col) => {
            const colProducts = products.filter((p) => p.collection === col.slug);
            return (
              <div key={col.id}>
                <CollectionCard collection={col} />
                {colProducts.length > 0 && (
                  <p className="mt-2 text-xs text-ink-500">
                    {colProducts.length} عطر في هذه المجموعة
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<Sparkles size={32} strokeWidth={1.5} />}
          title="سيتم إضافة المجموعات قريبًا."
          description="ترقبوا مجموعاتنا المنسقة بعناية من أرقى العطور."
          action={
            <Link to="/shop" className="btn-outline">
              تصفح العطور
            </Link>
          }
        />
      )}
    </div>
  );
}
