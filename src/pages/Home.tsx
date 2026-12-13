import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  ArrowLeft,
  Sparkles,
  Gift,
  Tag,
  Search as SearchIcon,
  Wind,
  Flower2,
  Trees,
  Citrus,
  Droplet,
  Moon,
} from 'lucide-react';
import Hero from '@/components/Hero';
import SectionHeading from '@/components/SectionHeading';
import CategoryCard from '@/components/CategoryCard';
import CollectionCard from '@/components/CollectionCard';
import ProductGrid from '@/components/ProductGrid';
import EmptyState from '@/components/EmptyState';
import { categories } from '@/data/categories';
import { collections } from '@/data/collections';
import { products } from '@/data/products';
import { storeInfo } from '@/data/storeInfo';

const occasions = ['يومي', 'رسمي', 'مناسبات', 'سهرة', 'هدايا'];
const scentOptions = [
  { label: 'شرقي', icon: Moon },
  { label: 'خشبي', icon: Trees },
  { label: 'زهري', icon: Flower2 },
  { label: 'حمضي', icon: Citrus },
  { label: 'حلو', icon: Droplet },
  { label: 'منعش', icon: Wind },
  { label: 'مسك', icon: Sparkles },
  { label: 'عود', icon: Trees },
];

export default function Home() {
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState('');
  const [selectedScent, setSelectedScent] = useState('');

  const bestSellers = products.filter((p) => p.isBestSeller);
  const newArrivals = products.filter((p) => p.isNewArrival);
  const onOffer = products.filter((p) => p.isOnOffer);

  return (
    <div>
      <Hero />

      {/* Categories */}
      <section className="container-lux py-16 sm:py-20">
        <SectionHeading
          title="اكتشف عالم العطور"
          subtitle="تصفح مجموعاتنا المختارة بعناية من أرقى العطور العالمية"
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-ivory-100 py-16 sm:py-20">
        <div className="container-lux">
          <SectionHeading
            title="الأكثر مبيعًا"
            subtitle="العطور التي نالت إعجاب عملائنا الأوفياء"
          />
          <div className="mt-10">
            <ProductGrid
              products={bestSellers}
              emptyMessage="سيتم إضافة العطور قريبًا."
              emptyDescription="نحرص على انتقاء أفضل العطور لتقدم لكم تجربة استثنائية."
            />
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container-lux py-16 sm:py-20">
        <SectionHeading
          title="وصل حديثًا"
          subtitle="أحدث ما وصل إلى بوتيك الضاوي للعطورات"
        />
        <div className="mt-10">
          <ProductGrid
            products={newArrivals}
            emptyMessage="سيتم إضافة العطور الجديدة قريبًا."
            emptyDescription="ترقبوا أحدث وصولاتنا من العطور الفاخرة."
          />
        </div>
      </section>

      {/* Discover Your Perfume */}
      <section className="bg-ink-950 py-16 text-ivory-50 sm:py-20">
        <div className="container-lux">
          <SectionHeading
            title="اكتشف عطرك"
            subtitle="اختر مميزات العطر الذي تبحث عنه ودعنا نساعدك في العثور عليه"
          />
          <div className="mx-auto mt-10 max-w-4xl space-y-8">
            {/* Gender */}
            <div>
              <h4 className="mb-4 font-display text-sm font-bold text-gold-300">الجنس</h4>
              <div className="flex flex-wrap gap-3">
                {['رجالي', 'نسائي', 'للجنسين'].map((g) => (
                  <button
                    key={g}
                    onClick={() => setSelectedGender(selectedGender === g ? '' : g)}
                    className={`px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                      selectedGender === g
                        ? 'bg-gold-400 text-ink-900'
                        : 'border border-ivory-200/20 text-ivory-200/70 hover:border-gold-400 hover:text-gold-300'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <h4 className="mb-4 font-display text-sm font-bold text-gold-300">المناسبة</h4>
              <div className="flex flex-wrap gap-3">
                {occasions.map((o) => (
                  <button
                    key={o}
                    onClick={() => setSelectedOccasion(selectedOccasion === o ? '' : o)}
                    className={`px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                      selectedOccasion === o
                        ? 'bg-gold-400 text-ink-900'
                        : 'border border-ivory-200/20 text-ivory-200/70 hover:border-gold-400 hover:text-gold-300'
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>

            {/* Scent Family */}
            <div>
              <h4 className="mb-4 font-display text-sm font-bold text-gold-300">عائلة العطر</h4>
              <div className="flex flex-wrap gap-3">
                {scentOptions.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.label}
                      onClick={() => setSelectedScent(selectedScent === s.label ? '' : s.label)}
                      className={`flex items-center gap-2 px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                        selectedScent === s.label
                          ? 'bg-gold-400 text-ink-900'
                          : 'border border-ivory-200/20 text-ivory-200/70 hover:border-gold-400 hover:text-gold-300'
                      }`}
                    >
                      <Icon size={15} strokeWidth={1.5} />
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 text-center">
              <Link
                to={`/shop?gender=${encodeURIComponent(selectedGender)}&scent=${encodeURIComponent(selectedScent)}`}
                className="inline-flex items-center gap-2 bg-gold-400 px-8 py-3.5 text-sm font-medium text-ink-900 transition-all duration-300 hover:bg-gold-300"
              >
                <SearchIcon size={16} strokeWidth={1.5} />
                ابحث عن عطري
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="container-lux py-16 sm:py-20">
        <SectionHeading
          title="عروضنا"
          subtitle="استفد من عروضنا الحصرية على نخبة من العطور"
        />
        {onOffer.length > 0 ? (
          <div className="mt-10">
            <ProductGrid products={onOffer} />
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-ivory-200 bg-ivory-100 py-16 text-center">
            <Tag size={40} strokeWidth={1} className="mb-4 text-gold-300/60" />
            <p className="font-display text-lg font-bold text-ink-800">
              سيتم إضافة العروض قريبًا
            </p>
            <p className="mt-2 text-sm text-ink-500">
              تابعنا للحصول على أفضل العروض والخصومات
            </p>
            <Link
              to="/offers"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-600 hover:text-gold-500"
            >
              تصفح كل العروض
              <ArrowLeft size={15} strokeWidth={1.5} />
            </Link>
          </div>
        )}
      </section>

      {/* Gifts */}
      <section className="bg-ivory-100 py-16 sm:py-20">
        <div className="container-lux">
          <SectionHeading
            title="هدايا تليق بمن تحب"
            subtitle="مجموعات هدايا فاخرة تناسب كل المناسبات"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {['هدايا رجالية', 'هدايا نسائية', 'هدايا للجنسين', 'مجموعات هدايا'].map((gift, i) => (
              <div
                key={i}
                className="group relative flex flex-col items-center justify-center overflow-hidden border border-ivory-200 bg-ivory-50 p-8 text-center transition-all duration-300 hover:border-gold-300 hover:shadow-lg"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/50 text-gold-400 transition-all duration-300 group-hover:scale-110">
                  <Gift size={26} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-base font-bold text-ink-900">
                  {gift}
                </h3>
                <p className="mt-2 text-xs text-ink-500">
                  سيتم إضافة المنتجات قريبًا
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections preview */}
      <section className="container-lux py-16 sm:py-20">
        <SectionHeading
          title="مجموعاتنا"
          subtitle="اكتشف مجموعاتنا المنسقة بعناية لكل ذوق ومناسبة"
        />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {collections.slice(0, 6).map((col) => (
            <CollectionCard key={col.id} collection={col} />
          ))}
        </div>
      </section>

      {/* Brand statement */}
      <section className="bg-ink-950 py-16 text-center sm:py-24">
        <div className="container-lux">
          <Sparkles size={32} strokeWidth={1} className="mx-auto mb-4 text-gold-400" />
          <p className="mx-auto max-w-2xl font-display text-2xl font-bold leading-relaxed text-ivory-50 sm:text-3xl">
            {storeInfo.tagline}
          </p>
          <p className="mt-4 text-sm text-ivory-200/60">
            {storeInfo.name}
          </p>
        </div>
      </section>
    </div>
  );
}
