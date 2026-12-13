interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  link?: { to: string; label: string };
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  link,
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      <h2 className="section-title">{title}</h2>
      <div className={centered ? 'luxury-divider' : 'my-4 h-px w-24 bg-gradient-to-l from-transparent via-gold-400 to-transparent'} />
      {subtitle && (
        <p className={`section-subtitle ${centered ? 'mx-auto max-w-2xl' : ''}`}>
          {subtitle}
        </p>
      )}
      {link && (
        <a
          href={link.to}
          className="mt-6 inline-block text-sm font-medium text-gold-600 transition-colors hover:text-gold-500"
        >
          {link.label}
        </a>
      )}
    </div>
  );
}
