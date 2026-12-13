import { Link } from 'react-router-dom';
import { Tag } from 'lucide-react';
import { brands } from '@/data/brands';
import BrandCard from '@/components/BrandCard';
import EmptyState from '@/components/EmptyState';

export default function Brands() {
  return (
    <div className="container-lux py-10 sm:py-14">
      <div className="mb-8 text-center">
        <h1 className="section-title">العلامات التجارية</h1>
        <div className="luxury-divider" />
        <p className="section-subtitle">اكتشف أرقى دور العطور العالمية</p>
      </div>

      {brands.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Tag size={32} strokeWidth={1.5} />}
          title="سيتم إضافة العلامات التجارية قريبًا."
          description="نحن نتعاون مع أرقى دور العطور العالمية لتقديم تشكيلة استثنائية."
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
