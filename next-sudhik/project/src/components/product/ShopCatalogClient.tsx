'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AlertCircle, Package, RefreshCw } from 'lucide-react';
import type { Category, Product } from '@/lib/types';
import {
  fetchAllProducts,
  fetchCategories,
  resolveCategoryParam,
} from '@/lib/catalog';
import ProductCard from '@/components/product/ProductCard';

interface ShopCatalogClientProps {
  initialCategories: Category[];
  initialProducts: Product[];
  initialCategorySlug: string | null;
  initialUnknownCategory?: boolean;
  initialError?: boolean;
}

function ShopGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-gold-400/15 bg-white p-3"
        >
          <div className="aspect-square w-full animate-pulse rounded-xl bg-sand/50" />
          <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-sand/60" />
          <div className="mt-2 h-5 w-1/3 animate-pulse rounded bg-sand/60" />
          <div className="mt-3 h-10 w-full animate-pulse rounded-full bg-sand/50" />
        </div>
      ))}
    </div>
  );
}

export default function ShopCatalogClient({
  initialCategories,
  initialProducts,
  initialCategorySlug,
  initialUnknownCategory = false,
  initialError = false,
}: ShopCatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCategoryParam = searchParams?.get('category') ?? '';

  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialCategorySlug);
  const [unknownCategory, setUnknownCategory] = useState(initialUnknownCategory);
  const [loading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(initialError);

  const loadForCategory = useCallback(
    async (slugOrNull: string | null, currentCats: Category[]) => {
      setLoading(true);
      setHasError(false);
      setUnknownCategory(false);

      try {
        const cats = currentCats.length > 0 ? currentCats : await fetchCategories();
        if (currentCats.length === 0) setCategories(cats);

        if (!slugOrNull) {
          const all = await fetchAllProducts();
          setProducts(all);
          setSelectedSlug(null);
        } else {
          const matched = resolveCategoryParam(slugOrNull, cats);
          if (!matched) {
            setProducts([]);
            setSelectedSlug(slugOrNull);
            setUnknownCategory(true);
          } else {
            const filtered = await fetchAllProducts({ categoryId: matched._id });
            setProducts(filtered);
            setSelectedSlug(matched.slug);
          }
        }
      } catch {
        setHasError(true);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Keep state synced when URL changes via Header links or browser Back/Forward
  useEffect(() => {
    const normalizedUrl = urlCategoryParam.trim() || null;
    const currentNormalized = selectedSlug ?? null;
    if (
      (normalizedUrl?.toLowerCase() ?? null) !==
      (currentNormalized?.toLowerCase() ?? null)
    ) {
      loadForCategory(normalizedUrl, categories);
    }
  }, [urlCategoryParam, selectedSlug, categories, loadForCategory]);

  const handleSelectCategory = (slug: string | null) => {
    const targetUrl = slug
      ? `/products?category=${encodeURIComponent(slug)}`
      : '/products';
    router.push(targetUrl, { scroll: false });
    loadForCategory(slug, categories);
  };

  const handleRetry = () => {
    loadForCategory(selectedSlug, []);
  };

  const activeCategory = selectedSlug
    ? resolveCategoryParam(selectedSlug, categories)
    : null;

  return (
    <div className="min-h-screen bg-ivory pt-20 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
        {/* Compact Shop Header */}
        <div className="mb-6 sm:mb-8">
          <span className="font-royal text-[10px] sm:text-[11px] tracking-royal uppercase text-saffron-600">
            Shuddhik Store
          </span>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-display text-3xl sm:text-4xl text-ink">
              {activeCategory ? activeCategory.name : 'All Products'}
            </h1>
            {!loading && !hasError && (
              <span className="font-sans text-xs sm:text-sm text-ink/55">
                {products.length} {products.length === 1 ? 'product' : 'products'}
              </span>
            )}
          </div>
          {activeCategory?.description && (
            <p className="mt-1.5 max-w-2xl font-sans text-sm text-ink/65">
              {activeCategory.description}
            </p>
          )}
        </div>

        {/* Category Filter Pills (horizontally scrollable on mobile) */}
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="no-scrollbar -mx-4 mb-6 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:flex-wrap sm:px-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!selectedSlug}
            onClick={() => handleSelectCategory(null)}
            className={`shrink-0 rounded-full border px-4 py-2 font-sans text-xs sm:text-sm font-semibold transition-colors ${
              !selectedSlug
                ? 'border-saffron-500 bg-saffron-500 text-ivory shadow-sm'
                : 'border-gold-400/30 bg-white text-ink/80 hover:border-saffron-500/50 hover:text-saffron-600'
            }`}
          >
            All Products
          </button>

          {categories.map((cat) => {
            const isSelected =
              selectedSlug?.toLowerCase() === cat.slug.toLowerCase() ||
              selectedSlug?.toLowerCase() === cat._id.toLowerCase();
            return (
              <button
                key={cat._id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCategory(cat.slug)}
                className={`shrink-0 rounded-full border px-4 py-2 font-sans text-xs sm:text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border-saffron-500 bg-saffron-500 text-ivory shadow-sm'
                    : 'border-gold-400/30 bg-white text-ink/80 hover:border-saffron-500/50 hover:text-saffron-600'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Content States */}
        {loading ? (
          <ShopGridSkeleton />
        ) : hasError ? (
          <div className="mx-auto max-w-md rounded-3xl border border-gold-400/30 bg-white p-8 text-center shadow-sm">
            <AlertCircle size={34} className="mx-auto mb-3 text-maroon-500" />
            <h2 className="font-display text-2xl text-ink">
              Could not load products
            </h2>
            <p className="mt-2 font-sans text-sm text-ink/65">
              Something went wrong while fetching the catalog. Please try again.
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-saffron-500 px-6 py-2.5 font-sans text-sm font-semibold text-ivory transition-colors hover:bg-maroon-500"
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-3xl border border-gold-400/20 bg-white px-6 py-16 text-center shadow-sm">
            <Package size={38} className="mx-auto mb-4 text-gold-400/60" />
            <h2 className="font-display text-2xl text-ink">
              {unknownCategory
                ? 'Category not found'
                : activeCategory
                  ? `No products in ${activeCategory.name} yet`
                  : 'Products are on their way'}
            </h2>
            <p className="mx-auto mt-2 max-w-md font-sans text-sm text-ink/60">
              {selectedSlug
                ? 'Explore our full collection to discover all available Shuddhik essentials.'
                : 'Our sacred collection is being prepared. Please check back soon.'}
            </p>
            {selectedSlug && (
              <button
                type="button"
                onClick={() => handleSelectCategory(null)}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-full bg-saffron-500 px-6 py-2.5 font-sans text-sm font-semibold text-ivory transition-colors hover:bg-maroon-500"
              >
                View All Products
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
