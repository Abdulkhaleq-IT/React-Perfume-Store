import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Heart, ShoppingBag, Search } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { storeInfo } from '@/data/storeInfo';
import SearchBar from './SearchBar';

const navLinks = [
  { to: '/', label: 'الرئيسية' },
  { to: '/shop', label: 'العطور' },
  { to: '/collections', label: 'المجموعات' },
  { to: '/offers', label: 'العروض' },
  { to: '/about', label: 'من نحن' },
  { to: '/contact', label: 'تواصل معنا' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount: cartCount } = useCart();
  const { itemCount: wishlistCount } = useWishlist();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-red-950 py-2 text-center">
        <p className="text-[11px] tracking-wider text-gold-300">
          {storeInfo.tagline}
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-ivory-50/95 shadow-md backdrop-blur-sm'
            : 'bg-ivory-50'
        }`}
      >
        <div className="container-lux">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-ink-800 transition-colors hover:text-gold-500 lg:hidden"
              aria-label="فتح القائمة"
              aria-expanded={mobileOpen}
            >
              <Menu size={24} strokeWidth={1.5} />
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 transition-transform hover:scale-[1.02]"
            >
              <span className="font-display text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">
                {storeInfo.name}
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-7 lg:flex" aria-label="التنقل الرئيسي">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative text-sm font-medium transition-colors duration-200 after:absolute after:bottom-[-4px] after:right-0 after:h-px after:bg-gold-400 after:transition-all after:duration-300 ${
                      isActive
                        ? 'text-gold-600 after:w-full'
                        : 'text-ink-700 hover:text-gold-500 after:w-0 hover:after:w-full'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setSearchOpen((s) => !s)}
                className="flex h-10 w-10 items-center justify-center text-ink-800 transition-colors hover:text-gold-500"
                aria-label="بحث"
                aria-expanded={searchOpen}
              >
                <Search size={20} strokeWidth={1.5} />
              </button>

              <Link
                to="/wishlist"
                className="relative flex h-10 w-10 items-center justify-center text-ink-800 transition-colors hover:text-gold-500"
                aria-label="المفضلة"
              >
                <Heart size={20} strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -left-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-bold text-ink-900">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative flex h-10 w-10 items-center justify-center text-ink-800 transition-colors hover:text-gold-500"
                aria-label="سلة التسوق"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -left-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold-400 px-1 text-[10px] font-bold text-ink-900">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Desktop search dropdown */}
          {searchOpen && (
            <div className="hidden animate-fade-in border-t border-ivory-200 py-4 lg:block">
              <SearchBar variant="full" onClose={() => setSearchOpen(false)} />
            </div>
          )}
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-[300px] max-w-[85%] animate-slide-in-right bg-ivory-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-ivory-200 px-5 py-4">
              <span className="font-display text-lg font-bold text-ink-900">
                {storeInfo.name}
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center text-ink-700 transition-colors hover:text-gold-500"
                aria-label="إغلاق القائمة"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            <div className="border-b border-ivory-200 p-5">
              <SearchBar variant="full" onClose={() => setMobileOpen(false)} />
            </div>

            <nav className="flex flex-col p-5" aria-label="التنقل">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `border-b border-ivory-100 py-3.5 text-base font-medium transition-colors ${
                      isActive ? 'text-gold-600' : 'text-ink-800 hover:text-gold-500'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto p-5">
              <Link
                to="/shop"
                className="btn-gold w-full"
              >
                تسوق الآن
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
