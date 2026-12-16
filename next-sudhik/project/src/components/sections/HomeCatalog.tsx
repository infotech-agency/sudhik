// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { ArrowRight, RefreshCw, AlertCircle, Package, Sparkles } from 'lucide-react';
// import type { StorefrontCatalog } from '@/lib/catalog';
// import { fetchStorefrontCatalog } from '@/lib/catalog';
// import ProductCard from '@/components/product/ProductCard';

// const HOMEPAGE_CATEGORY_PREVIEW = 4;

// interface HomeCatalogProps {
//   initialCatalog: StorefrontCatalog | null;
//   initialError?: boolean;
// }

// function CatalogSkeleton() {
//   return (
//     <div className="space-y-12 py-10">
//       <div>
//         <div className="mb-4 h-7 w-48 animate-pulse rounded-lg bg-sand/70" />
//         <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
//           {[1, 2, 3, 4].map((i) => (
//             <div key={i} className="h-20 animate-pulse rounded-2xl bg-sand/50" />
//           ))}
//         </div>
//       </div>
//       <div>
//         <div className="mb-5 h-7 w-40 animate-pulse rounded-lg bg-sand/70" />
//         <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
//           {[1, 2, 3, 4].map((i) => (
//             <div key={i} className="overflow-hidden rounded-2xl border border-gold-400/15 bg-white p-3">
//               <div className="aspect-square w-full animate-pulse rounded-xl bg-sand/50" />
//               <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-sand/60" />
//               <div className="mt-2 h-5 w-1/3 animate-pulse rounded bg-sand/60" />
//               <div className="mt-3 h-10 w-full animate-pulse rounded-full bg-sand/50" />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function HomeCatalog({
//   initialCatalog,
//   initialError = false,
// }: HomeCatalogProps) {
//   const [catalog, setCatalog] = useState<StorefrontCatalog | null>(initialCatalog);
//   const [hasError, setHasError] = useState(initialError);
//   const [loading, setLoading] = useState(false);

//   const handleRetry = async () => {
//     setLoading(true);
//     setHasError(false);
//     try {
//       const fresh = await fetchStorefrontCatalog();
//       setCatalog(fresh);
//     } catch {
//       setHasError(true);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section
//       id="shop-catalog"
//       className="relative bg-ivory py-10 sm:py-14"
//       aria-label="Shop Shuddhik Catalog"
//     >
//       <div className="mx-auto max-w-7xl px-4 sm:px-8">
//         {loading ? (
//           <CatalogSkeleton />
//         ) : hasError || !catalog ? (
//           <div className="mx-auto max-w-lg rounded-3xl border border-gold-400/30 bg-white p-8 text-center shadow-sm">
//             <AlertCircle size={32} className="mx-auto mb-3 text-maroon-500" />
//             <h2 className="font-display text-2xl text-ink">
//               Unable to load products right now
//             </h2>
//             <p className="mt-2 font-sans text-sm text-ink/65">
//               Please check your connection and try again.
//             </p>
//             <button
//               type="button"
//               onClick={handleRetry}
//               className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-saffron-500 px-6 py-2.5 font-sans text-sm font-semibold text-ivory transition-colors hover:bg-maroon-500"
//             >
//               <RefreshCw size={15} />
//               Retry
//             </button>
//           </div>
//         ) : (
//           <div className="space-y-12 sm:space-y-16">
//             {/* Shop by Category */}
//             {catalog.categories.length > 0 && (
//               <div>
//                 <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
//                   <div>
//                     <span className="font-royal text-[10px] sm:text-[11px] tracking-royal uppercase text-saffron-600">
//                       Browse Collection
//                     </span>
//                     <h2 className="mt-1 font-display text-2xl sm:text-3xl text-ink">
//                       Shop by Category
//                     </h2>
//                   </div>
//                   <Link
//                     href="/products"
//                     className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-semibold text-saffron-600 transition-colors hover:text-maroon-500 shrink-0"
//                   >
//                     All Products <ArrowRight size={14} />
//                   </Link>
//                 </div>

//                 <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
//                   {catalog.categories.map((cat) => {
//                     const catImage = cat.image || cat.imageUrl;
//                     const count =
//                       catalog.groups.find((g) => g.category._id === cat._id)?.products
//                         .length ?? 0;

//                     return (
//                       <Link
//                         key={cat._id}
//                         href={`/products?category=${encodeURIComponent(cat.slug)}`}
//                         className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-gold-400/25 bg-white p-3.5 sm:p-4 shadow-sm transition-all duration-300 hover:border-saffron-500/50 hover:bg-saffron-50/40 hover:shadow-md"
//                       >
//                         {catImage ? (
//                           <div className="flex items-center gap-3 min-w-0">
//                             <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-xl bg-ivory p-1.5 border border-gold-400/20">
//                               {/* eslint-disable-next-line @next/next/no-img-element */}
//                               <img
//                                 src={catImage}
//                                 alt={cat.name}
//                                 className="h-full w-full object-contain"
//                               />
//                             </div>
//                             <div className="min-w-0">
//                               <h3 className="truncate font-display text-base sm:text-lg text-ink group-hover:text-saffron-600 transition-colors">
//                                 {cat.name}
//                               </h3>
//                               <p className="font-sans text-xs text-ink/55">
//                                 {count} {count === 1 ? 'item' : 'items'}
//                               </p>
//                             </div>
//                           </div>
//                         ) : (
//                           <div className="min-w-0">
//                             <span className="inline-flex items-center gap-1 font-royal text-[9px] tracking-wider uppercase text-saffron-600/80">
//                               <Sparkles size={10} /> Category
//                             </span>
//                             <h3 className="mt-0.5 truncate font-display text-base sm:text-xl text-ink group-hover:text-saffron-600 transition-colors">
//                               {cat.name}
//                             </h3>
//                             <p className="mt-0.5 font-sans text-xs text-ink/55">
//                               {count} {count === 1 ? 'product' : 'products'}
//                             </p>
//                           </div>
//                         )}
//                         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ivory text-saffron-600 border border-gold-400/25 transition-transform group-hover:translate-x-0.5 group-hover:bg-saffron-500 group-hover:text-ivory">
//                           <ArrowRight size={14} />
//                         </span>
//                       </Link>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             {/* Category-wise product rows */}
//             {catalog.groups.length === 0 && catalog.uncategorized.length === 0 ? (
//               <div className="rounded-3xl border border-gold-400/20 bg-white py-16 text-center">
//                 <Package size={36} className="mx-auto mb-3 text-gold-400/60" />
//                 <h3 className="font-display text-2xl text-ink">
//                   Products are on their way
//                 </h3>
//                 <p className="mt-1.5 font-sans text-sm text-ink/60">
//                   Our sacred collection is being prepared. Please check back soon.
//                 </p>
//               </div>
//             ) : (
//               <>
//                 {catalog.groups.map(({ category, products }) => {
//                   const hasMore = products.length > HOMEPAGE_CATEGORY_PREVIEW;
//                   const visibleProducts = products.slice(0, HOMEPAGE_CATEGORY_PREVIEW);

//                   return (
//                     <div key={category._id}>
//                       <div className="mb-4 flex items-end justify-between gap-4 border-b border-gold-400/20 pb-3 sm:mb-6">
//                         <div className="min-w-0">
//                           <h2 className="font-display text-2xl sm:text-3xl text-ink">
//                             {category.name}
//                           </h2>
//                           {category.description && (
//                             <p className="mt-1 line-clamp-1 font-sans text-xs sm:text-sm text-ink/60">
//                               {category.description}
//                             </p>
//                           )}
//                         </div>
//                         {hasMore && (
//                           <Link
//                             href={`/products?category=${encodeURIComponent(category.slug)}`}
//                             className="inline-flex shrink-0 items-center gap-1 rounded-full border border-saffron-500/35 bg-white px-3.5 py-1.5 font-sans text-xs sm:text-sm font-semibold text-saffron-600 transition-colors hover:bg-saffron-500 hover:text-ivory"
//                           >
//                             View All <ArrowRight size={13} />
//                           </Link>
//                         )}
//                       </div>

//                       <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
//                         {visibleProducts.map((product) => (
//                           <ProductCard key={product._id} product={product} />
//                         ))}
//                       </div>
//                     </div>
//                   );
//                 })}

//                 {catalog.uncategorized.length > 0 && (
//                   <div>
//                     <div className="mb-4 flex items-end justify-between gap-4 border-b border-gold-400/20 pb-3 sm:mb-6">
//                       <h2 className="font-display text-2xl sm:text-3xl text-ink">
//                         More Essentials
//                       </h2>
//                       {catalog.uncategorized.length > HOMEPAGE_CATEGORY_PREVIEW && (
//                         <Link
//                           href="/products"
//                           className="inline-flex shrink-0 items-center gap-1 rounded-full border border-saffron-500/35 bg-white px-3.5 py-1.5 font-sans text-xs sm:text-sm font-semibold text-saffron-600 transition-colors hover:bg-saffron-500 hover:text-ivory"
//                         >
//                           View All <ArrowRight size={13} />
//                         </Link>
//                       )}
//                     </div>

//                     <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
//                       {catalog.uncategorized
//                         .slice(0, HOMEPAGE_CATEGORY_PREVIEW)
//                         .map((product) => (
//                           <ProductCard key={product._id} product={product} />
//                         ))}
//                     </div>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }


'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, RefreshCw, AlertCircle, Package, Sparkles } from 'lucide-react';
import type { StorefrontCatalog } from '@/lib/catalog';
import { fetchStorefrontCatalog } from '@/lib/catalog';
import ProductCard from '@/components/product/ProductCard';

const HOMEPAGE_CATEGORY_PREVIEW = 4;

// In keywords wali categories sabse neeche dikhengi
const BOTTOM_KEYWORDS = ['offer', 'bundle'];

const isBottomCategory = (cat: { name?: string; slug?: string }) => {
  const text = `${cat.name ?? ''} ${cat.slug ?? ''}`.toLowerCase();
  return BOTTOM_KEYWORDS.some((k) => text.includes(k));
};

interface HomeCatalogProps {
  initialCatalog: StorefrontCatalog | null;
  initialError?: boolean;
}

function CatalogSkeleton() {
  return (
    <div className="space-y-12 py-10">
      <div>
        <div className="mb-4 h-7 w-48 animate-pulse rounded-lg bg-sand/70" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 animate-pulse rounded-2xl bg-sand/50" />
          ))}
        </div>
      </div>
      <div>
        <div className="mb-5 h-7 w-40 animate-pulse rounded-lg bg-sand/70" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-gold-400/15 bg-white p-3">
              <div className="aspect-square w-full animate-pulse rounded-xl bg-sand/50" />
              <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-sand/60" />
              <div className="mt-2 h-5 w-1/3 animate-pulse rounded bg-sand/60" />
              <div className="mt-3 h-10 w-full animate-pulse rounded-full bg-sand/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomeCatalog({
  initialCatalog,
  initialError = false,
}: HomeCatalogProps) {
  const [catalog, setCatalog] = useState<StorefrontCatalog | null>(initialCatalog);
  const [hasError, setHasError] = useState(initialError);
  const [loading, setLoading] = useState(false);

  const { sortedCategories, mainGroups, bottomGroups } = useMemo(() => {
    const cats = catalog?.categories ?? [];
    const groups = catalog?.groups ?? [];

    return {
      sortedCategories: [
        ...cats.filter((c) => !isBottomCategory(c)),
        ...cats.filter((c) => isBottomCategory(c)),
      ],
      mainGroups: groups.filter((g) => !isBottomCategory(g.category)),
      bottomGroups: groups.filter((g) => isBottomCategory(g.category)),
    };
  }, [catalog]);

  const handleRetry = async () => {
    setLoading(true);
    setHasError(false);
    try {
      const fresh = await fetchStorefrontCatalog();
      setCatalog(fresh);
    } catch {
      setHasError(true);
    } finally {
      setLoading(false);
    }
  };

  const renderGroup = ({
    category,
    products,
  }: StorefrontCatalog['groups'][number]) => {
    const hasMore = products.length > HOMEPAGE_CATEGORY_PREVIEW;
    const visibleProducts = products.slice(0, HOMEPAGE_CATEGORY_PREVIEW);

    return (
      <div key={category._id}>
        <div className="mb-4 flex items-end justify-between gap-4 border-b border-gold-400/20 pb-3 sm:mb-6">
          <div className="min-w-0">
            <h2 className="font-display text-2xl sm:text-3xl text-ink">
              {category.name}
            </h2>
            {category.description && (
              <p className="mt-1 line-clamp-1 font-sans text-xs sm:text-sm text-ink/60">
                {category.description}
              </p>
            )}
          </div>
          {hasMore && (
            <Link
              href={`/products?category=${encodeURIComponent(category.slug)}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-saffron-500/35 bg-white px-3.5 py-1.5 font-sans text-xs sm:text-sm font-semibold text-saffron-600 transition-colors hover:bg-saffron-500 hover:text-ivory"
            >
              View All <ArrowRight size={13} />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {visibleProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="shop-catalog"
      className="relative bg-ivory py-10 sm:py-14"
      aria-label="Shop Shuddhik Catalog"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {loading ? (
          <CatalogSkeleton />
        ) : hasError || !catalog ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-gold-400/30 bg-white p-8 text-center shadow-sm">
            <AlertCircle size={32} className="mx-auto mb-3 text-maroon-500" />
            <h2 className="font-display text-2xl text-ink">
              Unable to load products right now
            </h2>
            <p className="mt-2 font-sans text-sm text-ink/65">
              Please check your connection and try again.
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
        ) : (
          // <div className="space-y-12 sm:space-y-16">
          //   {/* Shop by Category */}
          //   {sortedCategories.length > 0 && (
          //     <div>
          //       <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
          //         <div>
          //           <span className="font-royal text-[10px] sm:text-[11px] tracking-royal uppercase text-saffron-600">
          //             Browse Collection
          //           </span>
          //           <h2 className="mt-1 font-display text-2xl sm:text-3xl text-ink">
          //             Shop by Category
          //           </h2>
          //         </div>
          //         <Link
          //           href="/products"
          //           className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-semibold text-saffron-600 transition-colors hover:text-maroon-500 shrink-0"
          //         >
          //           All Products <ArrowRight size={14} />
          //         </Link>
          //       </div>

          //       <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
          //         {sortedCategories.map((cat) => {
          //           const catImage = cat.image || cat.imageUrl;
          //           const count =
          //             catalog.groups.find((g) => g.category._id === cat._id)?.products
          //               .length ?? 0;

          //           return (
          //             <Link
          //               key={cat._id}
          //               href={`/products?category=${encodeURIComponent(cat.slug)}`}
          //               className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-gold-400/25 bg-white p-3.5 sm:p-4 shadow-sm transition-all duration-300 hover:border-saffron-500/50 hover:bg-saffron-50/40 hover:shadow-md"
          //             >
          //               {catImage ? (
          //                 <div className="flex items-center gap-3 min-w-0">
          //                   <div className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-xl bg-ivory p-1.5 border border-gold-400/20">
          //                     {/* eslint-disable-next-line @next/next/no-img-element */}
          //                     <img
          //                       src={catImage}
          //                       alt={cat.name}
          //                       className="h-full w-full object-contain"
          //                     />
          //                   </div>
          //                   <div className="min-w-0">
          //                     <h3 className="truncate font-display text-base sm:text-lg text-ink group-hover:text-saffron-600 transition-colors">
          //                       {cat.name}
          //                     </h3>
          //                     <p className="font-sans text-xs text-ink/55">
          //                       {count} {count === 1 ? 'item' : 'items'}
          //                     </p>
          //                   </div>
          //                 </div>
          //               ) : (
          //                 <div className="min-w-0">
          //                   <span className="inline-flex items-center gap-1 font-royal text-[9px] tracking-wider uppercase text-saffron-600/80">
          //                     <Sparkles size={10} /> Category
          //                   </span>
          //                   <h3 className="mt-0.5 truncate font-display text-base sm:text-xl text-ink group-hover:text-saffron-600 transition-colors">
          //                     {cat.name}
          //                   </h3>
          //                   <p className="mt-0.5 font-sans text-xs text-ink/55">
          //                     {count} {count === 1 ? 'product' : 'products'}
          //                   </p>
          //                 </div>
          //               )}
          //               <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ivory text-saffron-600 border border-gold-400/25 transition-transform group-hover:translate-x-0.5 group-hover:bg-saffron-500 group-hover:text-ivory">
          //                 <ArrowRight size={14} />
          //               </span>
          //             </Link>
          //           );
          //         })}
          //       </div>
          //     </div>
          //   )}

          //   {/* Category-wise product rows */}
          //   {catalog.groups.length === 0 && catalog.uncategorized.length === 0 ? (
          //     <div className="rounded-3xl border border-gold-400/20 bg-white py-16 text-center">
          //       <Package size={36} className="mx-auto mb-3 text-gold-400/60" />
          //       <h3 className="font-display text-2xl text-ink">
          //         Products are on their way
          //       </h3>
          //       <p className="mt-1.5 font-sans text-sm text-ink/60">
          //         Our sacred collection is being prepared. Please check back soon.
          //       </p>
          //     </div>
          //   ) : (
          //     <>
          //       {/* Normal categories pehle */}
          //       {mainGroups.map(renderGroup)}

          //       {catalog.uncategorized.length > 0 && (
          //         <div>
          //           <div className="mb-4 flex items-end justify-between gap-4 border-b border-gold-400/20 pb-3 sm:mb-6">
          //             <h2 className="font-display text-2xl sm:text-3xl text-ink">
          //               More Essentials
          //             </h2>
          //             {catalog.uncategorized.length > HOMEPAGE_CATEGORY_PREVIEW && (
          //               <Link
          //                 href="/products"
          //                 className="inline-flex shrink-0 items-center gap-1 rounded-full border border-saffron-500/35 bg-white px-3.5 py-1.5 font-sans text-xs sm:text-sm font-semibold text-saffron-600 transition-colors hover:bg-saffron-500 hover:text-ivory"
          //               >
          //                 View All <ArrowRight size={13} />
          //               </Link>
          //             )}
          //           </div>

          //           <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          //             {catalog.uncategorized
          //               .slice(0, HOMEPAGE_CATEGORY_PREVIEW)
          //               .map((product) => (
          //                 <ProductCard key={product._id} product={product} />
          //               ))}
          //           </div>
          //         </div>
          //       )}

          //       {/* Offers & Bundles sabse neeche */}
          //       {bottomGroups.map(renderGroup)}
          //     </>
          //   )}
          // </div>
          <div className="space-y-16 sm:space-y-24">
  {/* ───────── Shop by Category ───────── */}
  {sortedCategories.length > 0 && (
    <section>
      {/* Centered heading with gold ornament */}
      <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
        <div className="mb-4 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-400 sm:w-16" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-400 sm:w-16" />
        </div>
        <h2 className="font-display text-3xl tracking-tight text-ink sm:text-5xl">
          Shop by Category
        </h2>
        <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-ink/60 sm:text-base">
          Pavitra samagri, chuni hui aur shuddh, har puja ke liye.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {sortedCategories.map((cat) => {
          const catImage = cat.image || cat.imageUrl;
          const count =
            catalog.groups.find((g) => g.category._id === cat._id)?.products.length ?? 0;

          return (
            <Link
              key={cat._id}
              href={`/products?category=${encodeURIComponent(cat.slug)}`}
              className="group relative flex flex-col items-center overflow-hidden rounded-[1.75rem] border border-gold-400/30 bg-gradient-to-b from-white to-ivory px-3 pb-5 pt-6 text-center shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_10px_30px_-18px_rgba(90,40,10,0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-gold-400/70 hover:shadow-[0_18px_40px_-16px_rgba(120,60,10,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 sm:px-5 sm:pb-6 sm:pt-8"
            >
              {/* inner hairline frame */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-[1.4rem] border border-gold-400/20"
              />

              {/* Arch (temple-window) image frame */}
              <div className="relative mb-4 flex h-24 w-20 items-center justify-center overflow-hidden rounded-t-full rounded-b-xl border border-gold-400/50 bg-gradient-to-b from-ivory to-white p-3 shadow-inner transition-transform duration-500 group-hover:scale-[1.04] sm:h-32 sm:w-28 sm:p-4">
                {catImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={catImage}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-contain drop-shadow-[0_6px_8px_rgba(90,40,10,0.18)]"
                  />
                ) : (
                  <Sparkles size={26} className="text-gold-400" />
                )}
              </div>

              <h3 className="line-clamp-2 min-h-[2.5rem] font-display text-base leading-tight text-ink transition-colors group-hover:text-maroon-500 sm:min-h-[3rem] sm:text-xl">
                {cat.name}
              </h3>

              <p className="mt-1 font-sans text-xs text-ink/50">
                {count} {count === 1 ? "item" : "items"}
              </p>

              {/* Gold underline that grows on hover */}
              <span
                aria-hidden="true"
                className="mt-3 h-px w-8 bg-gold-400 transition-all duration-500 group-hover:w-16"
              />
            </Link>
          );
        })}
      </div>

      <div className="mt-8 text-center sm:mt-10">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-gold-400/60 bg-white px-6 py-2.5 font-sans text-sm font-semibold text-maroon-500 shadow-sm transition-all duration-300 hover:bg-maroon-500 hover:text-ivory hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500"
        >
          View all products <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )}
  {/* {improved} */}

  {/* ───────── Category-wise product rows ───────── */}
  {catalog.groups.length === 0 && catalog.uncategorized.length === 0 ? (
    <div className="relative overflow-hidden rounded-[2rem] border border-gold-400/30 bg-gradient-to-b from-white to-ivory px-6 py-20 text-center">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-gold-400/20"
      />
      <Package size={38} className="mx-auto mb-4 text-gold-400" />
      <h3 className="font-display text-2xl text-ink sm:text-3xl">
        Products are on their way
      </h3>
      <p className="mx-auto mt-2 max-w-sm font-sans text-sm leading-relaxed text-ink/60">
        Our sacred collection is being prepared. Please check back soon.
      </p>
    </div>
  ) : (
    <>
      {/* Normal categories pehle */}
      {mainGroups.map(renderGroup)}

      {catalog.uncategorized.length > 0 && (
        <section>
          <div className="mb-6 flex items-end justify-between gap-4 sm:mb-10">
            <div>
              <div className="mb-3 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-10 bg-gradient-to-r from-gold-400 to-transparent" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
              </div>
              <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
                More Essentials
              </h2>
            </div>

            {catalog.uncategorized.length > HOMEPAGE_CATEGORY_PREVIEW && (
              <Link
                href="/products"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-400/60 bg-white px-4 py-2 font-sans text-xs font-semibold text-maroon-500 transition-all duration-300 hover:bg-maroon-500 hover:text-ivory sm:text-sm"
              >
                View all <ArrowRight size={13} />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {catalog.uncategorized
              .slice(0, HOMEPAGE_CATEGORY_PREVIEW)
              .map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
          </div>
        </section>
      )}

      {/* Offers & Bundles sabse neeche */}
      {bottomGroups.map(renderGroup)}
    </>
  )}
</div>
        )}
      </div>
    </section>
  );
}