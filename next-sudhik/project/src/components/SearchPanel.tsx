'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

/* Backend ke fields alag ho sakte hain, isliye safe helpers use kiye hain */
type RawProduct = Record<string, any>;

const getName = (p: RawProduct): string => p.name || p.title || 'Product';
const getHref = (p: RawProduct): string => `/products/${p.slug || p._id}`;

const getImage = (p: RawProduct): string | null => {
  const first = Array.isArray(p.images) ? p.images[0] : p.image ?? p.thumbnail;
  if (!first) return null;
  return typeof first === 'string' ? first : first.url || first.src || null;
};

const getPrice = (p: RawProduct): number | null => {
  const v = p.price ?? p.salePrice ?? p.variants?.[0]?.price;
  return typeof v === 'number' ? v : v ? Number(v) || null : null;
};

const getMrp = (p: RawProduct): number | null => {
  const v = p.mrp ?? p.originalPrice ?? p.compareAtPrice;
  return typeof v === 'number' ? v : null;
};

const getSearchText = (p: RawProduct): string =>
  [
    getName(p),
    p.description,
    p.shortDescription,
    typeof p.category === 'string' ? p.category : p.category?.name,
    ...(Array.isArray(p.tags) ? p.tags : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

export default function SearchPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<RawProduct[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  // Products ek hi baar fetch hote hain (pehli baar panel khulne par)
  useEffect(() => {
    if (!open || products || loading) return;
    setLoading(true);
    setFailed(false);
    api
      .get('/api/products')
      .then((res: any) => {
        const list = Array.isArray(res) ? res : res?.products ?? res?.data ?? [];
        setProducts(Array.isArray(list) ? list : []);
      })
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, [open, products, loading]);

  // Open hote hi input focus, Esc se band, body scroll lock
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!products) return [];
    if (!q) return products.slice(0, 4); // search khali ho to kuch suggestions
    const words = q.split(/\s+/);
    return products
      .filter((p) => {
        const text = getSearchText(p);
        return words.every((w) => text.includes(w));
      })
      .slice(0, 8);
  }, [products, q]);

  const go = (p: RawProduct) => {
    onClose();
    router.push(getHref(p));
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-ink/45 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-x-3 top-3 z-[80] mx-auto max-w-2xl overflow-hidden rounded-3xl border border-gold-400/30 bg-ivory shadow-premium sm:top-6"
          >
            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (results[0]) go(results[0]);
              }}
              className="flex items-center gap-3 border-b border-gold-400/20 px-4 py-3 sm:px-5"
            >
              <Search size={18} className="shrink-0 text-saffron-600" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cleaner, attar, perfume..."
                aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent font-sans text-base text-ink placeholder:text-ink/40 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  className="text-xs font-medium text-ink/50 hover:text-ink"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full border border-gold-400/30 bg-white/70 p-1.5 transition-colors hover:bg-gold-400/15"
              >
                <X size={16} className="text-ink" />
              </button>
            </form>

            {/* Results */}
            <div className="max-h-[70vh] overflow-y-auto p-4 sm:p-5">
              <p className="mb-3 font-sans text-xs font-semibold text-saffron-600">
                {q ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Popular products'}
              </p>

              {loading && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse rounded-2xl bg-gold-400/10 p-2">
                      <div className="aspect-square rounded-xl bg-gold-400/20" />
                      <div className="mt-2 h-3 w-3/4 rounded bg-gold-400/20" />
                      <div className="mt-1.5 h-3 w-1/3 rounded bg-gold-400/20" />
                    </div>
                  ))}
                </div>
              )}

              {failed && !loading && (
                <p className="py-8 text-center font-sans text-sm text-ink/60">
                  Products load nahi ho paaye. Internet check karke dobara try karo.
                </p>
              )}

              {!loading && !failed && results.length === 0 && (
                <div className="py-8 text-center">
                  <p className="font-serif text-lg text-ink">Koi product nahi mila</p>
                  <p className="mt-1 font-sans text-sm text-ink/60">
                    Kuch aur naam try karo, ya saare products dekho.
                  </p>
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="mt-4 inline-flex rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 px-5 py-2 font-sans text-sm font-semibold text-ivory shadow-gold"
                  >
                    Browse all products
                  </Link>
                </div>
              )}

              {!loading && results.length > 0 && (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {results.map((p) => {
                    const img = getImage(p);
                    const price = getPrice(p);
                    const mrp = getMrp(p);
                    return (
                      <li key={p._id || p.slug}>
                        <Link
                          href={getHref(p)}
                          onClick={onClose}
                          className="group block rounded-2xl border border-gold-400/20 bg-white/70 p-2 transition-all hover:-translate-y-0.5 hover:border-saffron-500/50 hover:shadow-gold"
                        >
                          <div className="relative aspect-square overflow-hidden rounded-xl bg-gold-50">
                            {img ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={img}
                                alt={getName(p)}
                                loading="lazy"
                                className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center font-display text-2xl text-saffron-500/60">
                                S
                              </div>
                            )}
                          </div>
                          <p className="mt-2 line-clamp-2 min-h-[2.5rem] font-sans text-xs font-medium leading-snug text-ink sm:text-[13px]">
                            {getName(p)}
                          </p>
                          {price !== null && (
                            <p className="mt-1 flex items-baseline gap-1.5 font-sans">
                              <span className="text-sm font-semibold text-maroon-500">₹{price}</span>
                              {mrp && mrp > price && (
                                <span className="text-[11px] text-ink/40 line-through">₹{mrp}</span>
                              )}
                            </p>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}