import { Link } from 'react-router-dom';
import { Tag } from 'lucide-react';
import { products } from '@/data/products';
import ProductGrid from '@/components/ProductGrid';
import EmptyState from '@/components/EmptyState';

export default function Offers() {
  const onOffer = products.filter((p) => p.isOnOffer);

  return (
    <div className="container-lux py-10 sm:py-14">
      <div className="mb-8 text-center">
        <h1 className="section-title">عروضنا</h1>
        <div className="luxury-divider" />
        <p className="section-subtitle">استفد من عروضنا الحصرية على نخبة من العطور</p>
      </div>

      {onOffer.length > 0 ? (
        <ProductGrid products={onOffer} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-ivory-200 bg-ivory-100 py-20 text-center">
          <Tag size={40} strokeWidth={1} className="mb-4 text-gold-300/60" />
          <p className="font-display text-lg font-bold text-ink-800">
            سيتم إضافة العروض قريبًا
          </p>
          <p className="mt-2 text-sm text-ink-500">
            تابعنا للحصول على أفضل العروض والخصومات الحصرية
          </p>
          <Link to="/shop" className="mt-6 btn-outline">
            تصفح كل العطور
          </Link>
        </div>
      )}
    </div>
  );
}
