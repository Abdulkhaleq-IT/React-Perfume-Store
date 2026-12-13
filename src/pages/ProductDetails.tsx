import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ChevronLeft,
  Check,
  Clock,
  Calendar,
  Users,
  FlaskConical,
} from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatCurrency, calculateDiscount } from '@/utils/formatting';
import { buildWhatsAppUrl, buildProductInquiryMessage, hasWhatsApp } from '@/utils/whatsapp';
import Placeholder from '@/components/Placeholder';
import StarRating from '@/components/StarRating';
import EmptyState from '@/components/EmptyState';
import { PackageOpen } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { toggle, isInWishlist } = useWishlist();

  if (!product) {
    return (
      <div className="container-lux py-20">
        <EmptyState
          icon={<PackageOpen size={32} strokeWidth={1.5} />}
          title="المنتج غير موجود"
          description="عذرًا، لم نتمكن من العثور على هذا العطر. قد يكون غير متوفر حاليًا."
          action={
            <Link to="/shop" className="btn-primary">
              العودة إلى العطور
            </Link>
          }
        />
      </div>
    );
  }

  const discount = calculateDiscount(product.price, product.oldPrice);
  const hasPrice = product.price > 0;
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const inWishlist = isInWishlist(product.id);
  const whatsappUrl = hasWhatsApp()
    ? buildWhatsAppUrl(buildProductInquiryMessage(product.name))
    : '';

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const infoItems = [
    { label: 'الجنس', value: product.gender, icon: Users },
    { label: 'التركيز', value: product.concentration, icon: FlaskConical },
    { label: 'الحجم', value: product.size, icon: FlaskConical },
    { label: 'الموسم', value: product.season, icon: Calendar },
    { label: 'المناسبة', value: product.occasion, icon: Clock },
    { label: 'الثبات', value: product.longevity, icon: Clock },
  ].filter((item) => item.value);

  return (
    <div className="container-lux py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-ink-500">
        <Link to="/" className="hover:text-gold-500">الرئيسية</Link>
        <ChevronLeft size={14} />
        <Link to="/shop" className="hover:text-gold-500">العطور</Link>
        <ChevronLeft size={14} />
        <span className="text-ink-800">{product.name || 'تفاصيل العطر'}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Gallery */}
        <div>
          <div className="mb-4 overflow-hidden border border-ivory-200 bg-ivory-50">
            {gallery[activeImage] ? (
              <img
                src={gallery[activeImage]}
                alt={product.name}
                className="aspect-square w-full object-cover"
              />
            ) : (
              <Placeholder aspectRatio="aspect-square" iconClassName="h-20 w-20" />
            )}
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-3">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-20 w-20 overflow-hidden border-2 transition-colors ${
                    activeImage === i ? 'border-gold-400' : 'border-ivory-200'
                  }`}
                >
                  {img ? (
                    <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
                  ) : (
                    <Placeholder aspectRatio="" className="h-full w-full" iconClassName="h-6 w-6" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {product.brand && (
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-gold-500">
              {product.brand}
            </p>
          )}
          <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            {product.name || 'اسم العطر'}
          </h1>

          <div className="mt-3 flex items-center gap-4">
            <StarRating rating={product.rating} size={18} showNumber count={product.reviewsCount} />
          </div>

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            {hasPrice ? (
              <>
                <span className="font-display text-3xl font-bold text-ink-900">
                  {formatCurrency(product.price)}
                </span>
                {product.oldPrice > 0 && product.oldPrice > product.price && (
                  <>
                    <span className="text-lg text-ink-400 line-through">
                      {formatCurrency(product.oldPrice)}
                    </span>
                    <span className="bg-gold-400 px-2 py-0.5 text-xs font-bold text-ink-900">
                      {discount}%-
                    </span>
                  </>
                )}
              </>
            ) : (
              <span className="text-lg text-ink-400">السعر غير متوفر</span>
            )}
          </div>

          {/* Description */}
          {product.description && (
            <p className="mt-6 text-sm leading-relaxed text-ink-600">
              {product.description}
            </p>
          )}

          {/* Info grid */}
          {infoItems.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-b border-ivory-200 py-5">
              {infoItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <Icon size={16} className="text-gold-500" strokeWidth={1.5} />
                    <span className="text-ink-500">{item.label}:</span>
                    <span className="font-medium text-ink-800">{item.value}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Fragrance notes */}
          {(product.notes.top.length > 0 || product.notes.heart.length > 0 || product.notes.base.length > 0) && (
            <div className="mt-6">
              <h3 className="mb-4 font-display text-base font-bold text-ink-900">مكونات العطر</h3>
              <div className="space-y-4">
                {product.notes.top.length > 0 && (
                  <div>
                    <h4 className="mb-2 text-sm font-medium text-gold-600">المقدمة</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.top.map((note, i) => (
                        <span key={i} className="border border-ivory-300 bg-ivory-50 px-3 py-1.5 text-xs text-ink-700">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {product.notes.heart.length > 0 && (
                  <div>
                    <h4 className="mb-2 text-sm font-medium text-gold-600">القلب</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.heart.map((note, i) => (
                        <span key={i} className="border border-ivory-300 bg-ivory-50 px-3 py-1.5 text-xs text-ink-700">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {product.notes.base.length > 0 && (
                  <div>
                    <h4 className="mb-2 text-sm font-medium text-gold-600">القاعدة</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.notes.base.map((note, i) => (
                        <span key={i} className="border border-ivory-300 bg-ivory-50 px-3 py-1.5 text-xs text-ink-700">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Quantity + Actions */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-ink-700">الكمية:</span>
              <div className="inline-flex items-center border border-ivory-300">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-11 items-center justify-center text-ink-700 hover:bg-ivory-200"
                  aria-label="إنقاص"
                >
                  <Minus size={16} strokeWidth={2} />
                </button>
                <span className="min-w-[3rem] text-center text-base font-semibold text-ink-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-11 w-11 items-center justify-center text-ink-700 hover:bg-ivory-200"
                  aria-label="زيادة"
                >
                  <Plus size={16} strokeWidth={2} />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleAddToCart}
                disabled={!hasPrice}
                className="btn-primary flex-1 disabled:opacity-40"
              >
                {added ? (
                  <>
                    <Check size={18} strokeWidth={2} />
                    تمت الإضافة
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} strokeWidth={1.5} />
                    أضف إلى السلة
                  </>
                )}
              </button>
              <button
                onClick={() => toggle(product)}
                className={`inline-flex items-center justify-center gap-2 border px-6 py-3 text-sm font-medium transition-all duration-300 ${
                  inWishlist
                    ? 'border-gold-400 bg-gold-50 text-gold-600'
                    : 'border-ivory-300 text-ink-700 hover:border-gold-400 hover:text-gold-500'
                }`}
              >
                <Heart size={18} strokeWidth={1.5} className={inWishlist ? 'fill-gold-400' : ''} />
                {inWishlist ? 'في المفضلة' : 'أضف للمفضلة'}
              </button>
            </div>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 border border-bronze-500 bg-bronze-500/10 py-3 text-sm font-medium text-bronze-600 transition-all duration-300 hover:bg-bronze-500 hover:text-ivory-50 sm:w-auto sm:inline-flex sm:px-6"
              >
                <MessageCircle size={18} strokeWidth={1.5} />
                اطلب عبر واتساب
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
