import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { storeInfo } from '@/data/storeInfo';

const navLinks = [
  { to: '/', label: 'الرئيسية' },
  { to: '/shop', label: 'العطور' },
  { to: '/collections', label: 'المجموعات' },
  { to: '/offers', label: 'العروض' },
];

const serviceLinks = [
  { to: '/about', label: 'من نحن' },
  { to: '/contact', label: 'تواصل معنا' },
  { to: '/brands', label: 'العلامات التجارية' },
  { to: '/wishlist', label: 'المفضلة' },
];

export default function Footer() {
  const hasPhone = storeInfo.phone.trim() !== '';
  const hasWhatsapp = storeInfo.whatsapp.trim() !== '';
  const hasEmail = storeInfo.email.trim() !== '';
  const hasLocation = storeInfo.location.trim() !== '';
  const hasHours = storeInfo.workingHours.trim() !== '';
  const hasInstagram = storeInfo.instagram.trim() !== '';
  const hasFacebook = storeInfo.facebook.trim() !== '';

  return (
    <footer className="mt-20 bg-ink-950 text-ivory-200">
      {/* Main */}
      <div className="container-lux py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-display text-xl font-bold text-ivory-50">
              {storeInfo.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ivory-200/70">
              {storeInfo.description}
            </p>
            <p className="mt-4 text-sm text-gold-300">
              {storeInfo.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">
              التصفح
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ivory-200/70 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">
              خدمة العملاء
            </h4>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ivory-200/70 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gold-300">
              تواصل معنا
            </h4>
            <ul className="mt-4 space-y-3">
              {hasLocation && (
                <li className="flex items-start gap-2.5 text-sm text-ivory-200/70">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" strokeWidth={1.5} />
                  <span>{storeInfo.location}</span>
                </li>
              )}
              {hasPhone && (
                <li className="flex items-center gap-2.5 text-sm text-ivory-200/70">
                  <Phone size={16} className="shrink-0 text-gold-400" strokeWidth={1.5} />
                  <a href={`tel:${storeInfo.phone}`} className="transition-colors hover:text-gold-300" dir="ltr">
                    {storeInfo.phone}
                  </a>
                </li>
              )}
              {hasWhatsapp && (
                <li className="flex items-center gap-2.5 text-sm text-ivory-200/70">
                  <MessageCircle size={16} className="shrink-0 text-gold-400" strokeWidth={1.5} />
                  <a
                    href={`https://wa.me/${storeInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold-300"
                    dir="ltr"
                  >
                    {storeInfo.whatsapp}
                  </a>
                </li>
              )}
              {hasEmail && (
                <li className="flex items-center gap-2.5 text-sm text-ivory-200/70">
                  <Mail size={16} className="shrink-0 text-gold-400" strokeWidth={1.5} />
                  <a href={`mailto:${storeInfo.email}`} className="transition-colors hover:text-gold-300" dir="ltr">
                    {storeInfo.email}
                  </a>
                </li>
              )}
              {hasHours && (
                <li className="flex items-start gap-2.5 text-sm text-ivory-200/70">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold-400" strokeWidth={1.5} />
                  <span>{storeInfo.workingHours}</span>
                </li>
              )}
            </ul>

            {/* Social */}
            {(hasInstagram || hasFacebook) && (
              <div className="mt-5 flex gap-3">
                {hasInstagram && (
                  <a
                    href={storeInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center border border-ivory-200/20 text-ivory-200/70 transition-all hover:border-gold-400 hover:text-gold-300"
                    aria-label="انستغرام"
                  >
                    <Instagram size={17} strokeWidth={1.5} />
                  </a>
                )}
                {hasFacebook && (
                  <a
                    href={storeInfo.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center border border-ivory-200/20 text-ivory-200/70 transition-all hover:border-gold-400 hover:text-gold-300"
                    aria-label="فيسبوك"
                  >
                    <Facebook size={17} strokeWidth={1.5} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-ivory-200/10 py-5">
        <div className="container-lux text-center">
          <p className="text-xs text-ivory-200/50">
            © {new Date().getFullYear()} {storeInfo.name}. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
