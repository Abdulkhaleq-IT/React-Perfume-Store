import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { storeInfo } from '@/data/storeInfo';

export default function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-ink-950">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 20%, rgba(196, 162, 92, 0.3) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(160, 123, 90, 0.15) 0%, transparent 50%)`,
          }}
        />
        {/* Decorative circles */}
        <div className="absolute left-1/4 top-1/4 h-64 w-64 animate-pulse rounded-full bg-gold-400/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-80 w-80 animate-pulse rounded-full bg-bronze-500/5 blur-3xl" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="container-lux relative z-10 px-4 text-center">
        <div className="animate-fade-in-down">
          <p className="mb-6 text-sm font-medium tracking-[0.3em] text-gold-300">
            بوتيك العطور الفاخرة
          </p>
        </div>

        <h1 className="animate-fade-in-up font-display text-4xl font-bold leading-tight text-ivory-50 sm:text-6xl lg:text-7xl" style={{ animationDelay: '0.1s' }}>
          {storeInfo.name}
        </h1>

        <div className="mx-auto mt-6 h-px w-32 animate-scale-in bg-gradient-to-l from-transparent via-gold-400 to-transparent" style={{ animationDelay: '0.3s' }} />

        <p className="animate-fade-in-up mx-auto mt-6 max-w-xl text-lg text-ivory-200/80 sm:text-xl" style={{ animationDelay: '0.2s' }}>
          {storeInfo.tagline}
        </p>

        <div className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: '0.4s' }}>
          <Link
            to="/shop"
            className="group inline-flex items-center justify-center gap-2 bg-gold-400 px-8 py-3.5 text-sm font-medium text-ink-900 transition-all duration-300 hover:bg-gold-300 hover:shadow-xl hover:shadow-gold-400/20"
          >
            اكتشف العطور
            <ArrowLeft size={16} strokeWidth={2} className="transition-transform group-hover:-translate-x-1" />
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 border border-ivory-200/30 px-8 py-3.5 text-sm font-medium text-ivory-50 transition-all duration-300 hover:border-gold-400 hover:text-gold-300"
          >
            تسوق الآن
          </Link>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink-950 to-transparent" />
    </section>
  );
}
