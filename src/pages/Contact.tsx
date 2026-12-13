import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Instagram,
  Facebook,
  Send,
} from 'lucide-react';
import { storeInfo } from '@/data/storeInfo';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const hasPhone = storeInfo.phone.trim() !== '';
  const hasWhatsapp = storeInfo.whatsapp.trim() !== '';
  const hasEmail = storeInfo.email.trim() !== '';
  const hasLocation = storeInfo.location.trim() !== '';
  const hasHours = storeInfo.workingHours.trim() !== '';
  const hasInstagram = storeInfo.instagram.trim() !== '';
  const hasFacebook = storeInfo.facebook.trim() !== '';
  const hasMap = storeInfo.googleMapsUrl.trim() !== '';

  const contactItems = [
    hasLocation && { icon: MapPin, label: 'الموقع', value: storeInfo.location },
    hasPhone && { icon: Phone, label: 'الهاتف', value: storeInfo.phone, href: `tel:${storeInfo.phone}`, ltr: true },
    hasWhatsapp && { icon: MessageCircle, label: 'واتساب', value: storeInfo.whatsapp, href: `https://wa.me/${storeInfo.whatsapp.replace(/[^0-9]/g, '')}`, ltr: true },
    hasEmail && { icon: Mail, label: 'البريد الإلكتروني', value: storeInfo.email, href: `mailto:${storeInfo.email}`, ltr: true },
    hasHours && { icon: Clock, label: 'ساعات العمل', value: storeInfo.workingHours },
  ].filter(Boolean);

  return (
    <div className="container-lux py-10 sm:py-14">
      <div className="mb-8 text-center">
        <h1 className="section-title">تواصل معنا</h1>
        <div className="luxury-divider" />
        <p className="section-subtitle">نسعد بخدمتكم والإجابة على استفساراتكم</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Contact info */}
        <div>
          <h2 className="mb-6 font-display text-xl font-bold text-ink-900">
            معلومات التواصل
          </h2>

          {contactItems.length > 0 ? (
            <div className="space-y-5">
              {contactItems.map((item, i) => {
                if (!item) return null;
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-300/50 bg-gold-50 text-gold-500">
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs text-ink-500">{item.label}</p>
                      <p className="mt-0.5 text-sm font-medium text-ink-900" dir={item.ltr ? 'ltr' : undefined}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
                return (
                  <div key={i}>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block transition-opacity hover:opacity-80">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="border border-ivory-200 bg-ivory-100 p-8 text-center">
              <p className="text-sm text-ink-500">
                سيتم إضافة معلومات التواصل قريبًا.
              </p>
            </div>
          )}

          {/* Map */}
          {hasMap && (
            <div className="mt-6">
              <a
                href={storeInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ivory-300 bg-ivory-50 px-5 py-2.5 text-sm font-medium text-ink-800 transition-colors hover:border-gold-400 hover:text-gold-500"
              >
                <MapPin size={16} strokeWidth={1.5} />
                عرض الموقع على الخريطة
              </a>
            </div>
          )}

          {/* Social */}
          {(hasInstagram || hasFacebook) && (
            <div className="mt-8">
              <h3 className="mb-4 font-display text-sm font-bold text-ink-900">
                تابعنا على
              </h3>
              <div className="flex gap-3">
                {hasInstagram && (
                  <a
                    href={storeInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center border border-ivory-300 text-ink-700 transition-all hover:border-gold-400 hover:text-gold-500"
                    aria-label="انستغرام"
                  >
                    <Instagram size={20} strokeWidth={1.5} />
                  </a>
                )}
                {hasFacebook && (
                  <a
                    href={storeInfo.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center border border-ivory-300 text-ink-700 transition-all hover:border-gold-400 hover:text-gold-500"
                    aria-label="فيسبوك"
                  >
                    <Facebook size={20} strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Contact form */}
        <div>
          <h2 className="mb-6 font-display text-xl font-bold text-ink-900">
            أرسل لنا رسالة
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink-700">
                الاسم
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-lux"
                placeholder="أدخل اسمك"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink-700">
                البريد الإلكتروني
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-lux"
                placeholder="أدخل بريدك الإلكتروني"
                dir="ltr"
                style={{ textAlign: 'right' }}
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink-700">
                الرسالة
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-lux resize-none"
                placeholder="اكتب رسالتك هنا..."
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              {sent ? (
                <>تم الإرسال بنجاح</>
              ) : (
                <>
                  <Send size={16} strokeWidth={1.5} />
                  إرسال الرسالة
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
