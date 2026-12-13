import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SearchBarProps {
  variant?: 'full' | 'icon';
  className?: string;
  onClose?: () => void;
}

export default function SearchBar({ variant = 'full', className = '', onClose }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (variant === 'full') {
      inputRef.current?.focus();
    }
  }, [variant]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
      setQuery('');
      onClose?.();
    }
  };

  if (variant === 'icon') {
    return (
      <form onSubmit={handleSubmit} className={`relative flex items-center ${className}`}>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن عطرك..."
          className="w-32 border-b border-ivory-300 bg-transparent py-1.5 text-sm text-ink-900 placeholder:text-ink-400 transition-all duration-300 focus:w-44 focus:border-gold-400 focus:outline-none sm:w-40 sm:focus:w-52"
          aria-label="بحث"
        />
        <button
          type="submit"
          className="ml-2 text-ink-700 transition-colors hover:text-gold-500"
          aria-label="بحث"
        >
          <Search size={18} strokeWidth={1.5} />
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <div className="flex items-center border border-ivory-300 bg-ivory-50 transition-colors focus-within:border-gold-400">
        <Search
          size={20}
          strokeWidth={1.5}
          className="mr-3 text-ink-500"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن عطر، علامة تجارية، أو فئة..."
          className="flex-1 bg-transparent py-3 pl-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
          aria-label="بحث"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="px-3 text-ink-500 transition-colors hover:text-ink-800"
            aria-label="مسح"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        )}
        <button
          type="submit"
          className="bg-ink-900 px-6 py-3 text-sm font-medium text-ivory-50 transition-colors hover:bg-ink-800"
        >
          بحث
        </button>
      </div>
    </form>
  );
}
