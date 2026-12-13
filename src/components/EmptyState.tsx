import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center sm:py-24">
      {icon && (
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-ivory-200 bg-ivory-100 text-gold-400">
          {icon}
        </div>
      )}
      <h3 className="font-display text-xl font-bold text-ink-800 sm:text-2xl">
        {title}
      </h3>
      {description && (
        <p className="mt-3 max-w-md text-sm text-ink-600 sm:text-base">
          {description}
        </p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
