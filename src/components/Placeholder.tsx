import { FlaskConical } from 'lucide-react';

interface PlaceholderProps {
  aspectRatio?: string;
  className?: string;
  iconClassName?: string;
}

export default function Placeholder({
  aspectRatio = 'aspect-[3/4]',
  className = '',
  iconClassName = 'h-12 w-12',
}: PlaceholderProps) {
  return (
    <div
      className={`flex ${aspectRatio} items-center justify-center bg-gradient-to-br from-ivory-100 to-ivory-200 ${className}`}
    >
      <FlaskConical className={`${iconClassName} text-gold-300/60`} strokeWidth={1} />
    </div>
  );
}
