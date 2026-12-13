import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { products, sortOptions } from '@/data/products';
import type { FilterState } from '@/types';
import ProductGrid from '@/components/ProductGrid';
import ProductFilters from '@/components/ProductFilters';

const defaultFilters: FilterState = {
  search: '',
  category: '',
  gender: '',
  brand: '',
  scentFamily: '',
  concentration: '',
  size: '',
  minPrice: 0,
  maxPrice: 0,
  minRating: 0,
  sort: 'newest',
};

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const gender = searchParams.get('gender') || '';
    const search = searchParams.get('search') || '';
    const scent = searchParams.get('scent') || '';
    setFilters((prev) => ({
      ...prev,
      gender: gender !== prev.gender ? gender : prev.gender,
      search: search !== prev.search ? search : prev.search,
      scentFamily: scent !== prev.scentFamily ? scent : prev.scentFamily,
    }));
  }, [searchParams]);

  const handleFilterChange = (partial: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const handleReset = () => setFilters(defaultFilters);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.gender.toLowerCase().includes(q) ||
          p.scentFamily.toLowerCase().includes(q),
      );
    }
    if (filters.category) result = result.filter((p) => p.category === filters.category);
    if (filters.gender) result = result.filter((p) => p.gender === filters.gender);
    if (filters.brand) result = result.filter((p) => p.brand === filters.brand);
    if (filters.scentFamily) result = result.filter((p) => p.scentFamily === filters.scentFamily);
    if (filters.concentration) result = result.filter((p) => p.concentration === filters.concentration);
    if (filters.size) result = result.filter((p) => p.size === filters.size);
    if (filters.minRating > 0) result = result.filter((p) => p.rating >= filters.minRating);
    if (filters.minPrice > 0) result = result.filter((p) => p.price >= filters.minPrice);
    if (filters.maxPrice > 0) result = result.filter((p) => p.price <= filters.maxPrice);

    switch (filters.sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'best-selling':
        result.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
        break;
      default:
        break;
    }

    return result;
  }, [filters]);

  const activeFilterCount = [
    filters.category,
    filters.gender,
    filters.brand,
    filters.scentFamily,
    filters.concentration,
    filters.size,
    filters.minPrice > 0 ? 'price' : '',
    filters.maxPrice > 0 ? 'price' : '',
    filters.minRating > 0 ? 'rating' : '',
  ].filter(Boolean).length;

  return (
    <div className="container-lux py-10 sm:py-14">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="section-title">العطور</h1>
        <div className="luxury-divider" />
        <p className="section-subtitle">تصفح تشكيلتنا الكاملة من العطور الفاخرة</p>
      </div>

      {/* Mobile filter toggle */}
      <div className="mb-6 flex items-center justify-between lg:hidden">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="inline-flex items-center gap-2 border border-ivory-300 bg-ivory-50 px-4 py-2.5 text-sm font-medium text-ink-800"
        >
          <SlidersHorizontal size={16} strokeWidth={1.5} />
          تصفية
          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-bold text-ink-900">
              {activeFilterCount}
            </span>
          )}
        </button>

        <select
          value={filters.sort}
          onChange={(e) => handleFilterChange({ sort: e.target.value })}
          className="input-lux w-auto"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-8">
        <ProductFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
          mobileOpen={mobileFiltersOpen}
          onMobileClose={() => setMobileFiltersOpen(false)}
        />

        <div className="flex-1">
          {products.length > 0 && (
            <div className="mb-4 text-sm text-ink-500">
              عرض {filteredProducts.length} منتج
            </div>
          )}
          <ProductGrid
            products={filteredProducts}
            emptyMessage="سيتم إضافة العطور قريبًا."
            emptyDescription="نحن نختار بعناية أرقى العطور لتقديم تجربة استثنائية. ترقبوا وصولنا قريبًا."
          />
        </div>
      </div>
    </div>
  );
}
