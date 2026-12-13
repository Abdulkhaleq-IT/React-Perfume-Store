import { Link } from 'react-router-dom';
import { Eye, Target, Gem, Award, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { storeInfo } from '@/data/storeInfo';

const values = [
  { icon: Gem, title: 'الجودة', text: 'نختار بعناية أرقى العطور من أفضل الدور العالمية.' },
  { icon: Award, title: 'الأصالة', text: 'نقدم عطورًا تجمع بين الأصالة الشرقية والحداثة العالمية.' },
  { icon: Sparkles, title: 'التميز', text: 'نسعى لتقديم تجربة استثنائية لكل عميل من خلال خدمة متميزة.' },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center overflow-hidden bg-ink-950">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(196, 162, 92, 0.2) 0%, transparent 60%)`,
          }}
        />
        <div className="container-lux relative z-10 text-center">
          <p className="mb-4 text-sm tracking-[0.3em] text-gold-300">من نحن</p>
          <h1 className="font-display text-4xl font-bold text-ivory-50 sm:text-5xl">
            {storeInfo.name}
          </h1>
          <p className="mt-4 text-lg text-ivory-200/70">{storeInfo.tagline}</p>
        </div>
      </section>

      {/* About */}
      <section className="container-lux py-16 sm:py-20">
        <SectionHeading title="نبذة عن الضاوي للعطورات" />
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-ink-600">
            {storeInfo.description} نحن في {storeInfo.name} نؤمن أن العطر ليس مجرد رائحة، 
            بل هو هوية وانطباع يدوم. نسعى لتقديم تشكيلة مختارة بعناية من أرقى العطور 
            العالمية لتلبية أذواقكم المختلفة في كل المناسبات.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-ivory-100 py-16 sm:py-20">
        <div className="container-lux">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Vision */}
            <div className="border border-ivory-200 bg-ivory-50 p-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/50 text-gold-500">
                <Eye size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl font-bold text-ink-900">رؤيتنا</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                أن نكون الوجهة الأولى لعあまり العطور الفاخرة، وأن نقدم تجربة تسوق 
                استثنائية تجمع بين الأناقة والجودة والخدمة المتميزة.
              </p>
            </div>

            {/* Mission */}
            <div className="border border-ivory-200 bg-ivory-50 p-8 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/50 text-gold-500">
                <Target size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl font-bold text-ink-900">رسالتنا</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-600">
                تقديم أرقى العطور العالمية مع خدمة عملاء استثنائية، وضمان تجربة تسوق 
                سلسة وممتعة لكل عميل يثق بنا.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-lux py-16 sm:py-20">
        <SectionHeading title="قيمنا" />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((value, i) => {
            const Icon = value.icon;
            return (
              <div
                key={i}
                className="group border border-ivory-200 bg-ivory-50 p-8 text-center transition-all duration-300 hover:border-gold-300 hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-ink-900 text-gold-400 transition-all duration-300 group-hover:scale-110">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg font-bold text-ink-900">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {value.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-ink-950 py-16 text-center sm:py-20">
        <div className="container-lux">
          <p className="mb-4 text-sm tracking-[0.3em] text-gold-300">لماذا نحن؟</p>
          <h2 className="font-display text-3xl font-bold text-ivory-50 sm:text-4xl">
            تجربة عطرية فاخرة
          </h2>
          <div className="mx-auto my-6 h-px w-24 bg-gradient-to-l from-transparent via-gold-400 to-transparent" />
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ivory-200/70">
            نقدم لكم تشكيلة مختارة من أرقى العطور، مع التزام بالأصالة والجودة، 
            وخدمة عملاء تضع رضاكم في المقام الأول. اخترنا بعناية كل عطر في مجموعتنا 
            ليكون عنوانًا لحضوركم.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 bg-red-400 px-8 py-3.5 text-sm font-medium text-red-900 transition-all duration-300 hover:bg-red-300"
          >
            اكتشف العطور
          </Link>
        </div>
      </section>
    </div>
  );
}
