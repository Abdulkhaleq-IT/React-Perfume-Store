import { useEffect } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import type { FilterState } from '@/types';
import { genders, scentFamilies, concentrations, sizes, sortOptions } from '@/data/products';
import { brands } from '@/data/brands';
import { categories } from '@/data/categories';

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: Partial<FilterState>) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function ProductFilters({
  filters,
  onChange,
  onReset,
  mobileOpen,
  onMobileClose,
}: ProductFiltersProps) {
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const filterContent = (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">الفئة</h4>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
            <input
              type="radio"
              name="category"
              checked={filters.category === ''}
              onChange={() => onChange({ category: '' })}
              className="accent-gold-500"
            />
            الكل
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.name}
                onChange={() => onChange({ category: cat.name })}
                className="accent-gold-500"
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      {/* Gender */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">الجنس</h4>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
            <input
              type="radio"
              name="gender"
              checked={filters.gender === ''}
              onChange={() => onChange({ gender: '' })}
              className="accent-gold-500"
            />
            الكل
          </label>
          {genders.map((g) => (
            <label key={g} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="gender"
                checked={filters.gender === g}
                onChange={() => onChange({ gender: g })}
                className="accent-gold-500"
              />
              {g}
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      {brands.length > 0 && (
        <div>
          <h4 className="mb-3 font-display text-sm font-bold text-ink-900">العلامة التجارية</h4>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="brand"
                checked={filters.brand === ''}
                onChange={() => onChange({ brand: '' })}
                className="accent-gold-500"
              />
              الكل
            </label>
            {brands.map((b) => (
              <label key={b.id} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
                <input
                  type="radio"
                  name="brand"
                  checked={filters.brand === b.name}
                  onChange={() => onChange({ brand: b.name })}
                  className="accent-gold-500"
                />
                {b.name}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Scent Family */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">عائلة العطر</h4>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
            <input
              type="radio"
              name="scentFamily"
              checked={filters.scentFamily === ''}
              onChange={() => onChange({ scentFamily: '' })}
              className="accent-gold-500"
            />
            الكل
          </label>
          {scentFamilies.map((s) => (
            <label key={s} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="scentFamily"
                checked={filters.scentFamily === s}
                onChange={() => onChange({ scentFamily: s })}
                className="accent-gold-500"
              />
              {s}
            </label>
          ))}
        </div>
      </div>

      {/* Concentration */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">التركيز</h4>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
            <input
              type="radio"
              name="concentration"
              checked={filters.concentration === ''}
              onChange={() => onChange({ concentration: '' })}
              className="accent-gold-500"
            />
            الكل
          </label>
          {concentrations.map((c) => (
            <label key={c} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="concentration"
                checked={filters.concentration === c}
                onChange={() => onChange({ concentration: c })}
                className="accent-gold-500"
              />
              {c}
            </label>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">الحجم</h4>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
            <input
              type="radio"
              name="size"
              checked={filters.size === ''}
              onChange={() => onChange({ size: '' })}
              className="accent-gold-500"
            />
            الكل
          </label>
          {sizes.map((s) => (
            <label key={s} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="size"
                checked={filters.size === s}
                onChange={() => onChange({ size: s })}
                className="accent-gold-500"
              />
              {s}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">نطاق السعر</h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="من"
            value={filters.minPrice || ''}
            onChange={(e) => onChange({ minPrice: Number(e.target.value) || 0 })}
            className="input-lux w-full"
            min={0}
          />
          <span className="text-ink-400">—</span>
          <input
            type="number"
            placeholder="إلى"
            value={filters.maxPrice || ''}
            onChange={(e) => onChange({ maxPrice: Number(e.target.value) || 0 })}
            className="input-lux w-full"
            min={0}
          />
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">التقييم</h4>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
            <input
              type="radio"
              name="minRating"
              checked={filters.minRating === 0}
              onChange={() => onChange({ minRating: 0 })}
              className="accent-gold-500"
            />
            الكل
          </label>
          {[4, 3, 2].map((r) => (
            <label key={r} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="minRating"
                checked={filters.minRating === r}
                onChange={() => onChange({ minRating: r })}
                className="accent-gold-500"
              />
              {r} نجوم فأكثر
            </label>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h4 className="mb-3 font-display text-sm font-bold text-ink-900">الترتيب</h4>
        <select
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          className="input-lux"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={onReset}
        className="w-full border border-ivory-300 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-ivory-100"
      >
        إعادة تعيين الفلاتر
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-28">
          <div className="mb-5 flex items-center gap-2 border-b border-ivory-200 pb-3">
            <SlidersHorizontal size={18} className="text-gold-500" strokeWidth={1.5} />
            <h3 className="font-display text-base font-bold text-ink-900">تصفية النتائج</h3>
          </div>
          {filterContent}
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <div className="absolute left-0 top-0 h-full w-[300px] max-w-[85%] animate-slide-in-left overflow-y-auto bg-ivory-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-ivory-200 px-5 py-4">
              <h3 className="font-display text-base font-bold text-ink-900">تصفية النتائج</h3>
              <button
                onClick={onMobileClose}
                className="flex h-9 w-9 items-center justify-center text-ink-700"
                aria-label="إغلاق"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <div className="p-5">{filterContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
