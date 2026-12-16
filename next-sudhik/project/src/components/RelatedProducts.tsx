// 'use client';

// import { useMemo } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { motion } from 'framer-motion';
// import SectionHeading from '@/components/ui/SectionHeading';
// import type { Product } from '@/lib/types';

// interface RelatedProductsProps {
//   currentProduct: Product;
//   allProducts: Product[];
//   limit?: number;
// }

// // category string ho ya object, dono handle karega
// function getCategoryId(category: any): string {
//   if (!category) return '';
//   if (typeof category === 'string') return category;
//   return category._id ?? category.slug ?? category.name ?? '';
// }

// function getCategoryName(category: any): string {
//   if (!category) return '';
//   if (typeof category === 'string') return category;
//   return category.name ?? '';
// }

// export default function RelatedProducts({
//   currentProduct,
//   allProducts,
//   limit = 4,
// }: RelatedProductsProps) {
//   const currentCatId = getCategoryId(currentProduct.category);
//   const currentCatName = getCategoryName(currentProduct.category);

//   const related = useMemo(() => {
//     const sameCategory = allProducts.filter(
//       (p) =>
//         p._id !== currentProduct._id &&
//         getCategoryId(p.category) === currentCatId
//     );

//     if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

//     const others = allProducts.filter(
//       (p) =>
//         p._id !== currentProduct._id &&
//         getCategoryId(p.category) !== currentCatId
//     );
//     return [...sameCategory, ...others].slice(0, limit);
//   }, [currentProduct._id, currentCatId, allProducts, limit]);

//   if (related.length === 0) return null;

//   return (
//     <div className="mt-24">
//       <SectionHeading
//         eyebrow="You May Also Like"
//         hindiTitle="आपको यह भी पसंद आ सकता है"
//         title={currentCatName ? `More ${currentCatName}` : 'More Products'}
//       />

//       <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
//         {related.map((product, i) => (
//           <motion.div
//             key={product._id}
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: i * 0.1 }}
//           >
//             <Link
//               href={`/products/${product.slug ?? product._id}`}
//               className="group block overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-shadow duration-300"
//             >
//               <div className="relative aspect-square overflow-hidden bg-ivory">
//                 <Image
//                   src={product.images?.[0] ?? '/placeholder.png'}
//                   alt={product.title}
//                   fill
//                   sizes="(max-width: 1024px) 50vw, 25vw"
//                   className="object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//               </div>

//               <div className="p-3 sm:p-4">
//                 <p className="text-[10px] sm:text-xs uppercase tracking-widest text-neutral-500">
//                   {getCategoryName(product.category)}
//                 </p>
//                 <h3 className="mt-1 text-sm sm:text-base font-medium text-neutral-900 line-clamp-1">
//                   {product.title}
//                 </h3>
//                 <p className="mt-1 text-sm sm:text-base font-semibold text-neutral-800">
//                   ₹{product.price}
//                 </p>
//               </div>
//             </Link>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }

'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import type { Product } from '@/lib/types';

interface RelatedProductsProps {
  currentProduct: Product;
  allProducts: Product[];
  limit?: number;
}

function getCategoryId(category: any): string {
  if (!category) return '';
  if (typeof category === 'string') return category;
  return category._id ?? category.slug ?? category.name ?? '';
}

function getCategoryName(category: any): string {
  if (!category) return '';
  if (typeof category === 'string') return category;
  return category.name ?? '';
}

export default function RelatedProducts({
  currentProduct,
  allProducts,
  limit = 4,
}: RelatedProductsProps) {
  const currentCatId = getCategoryId(currentProduct.category);
  const currentCatName = getCategoryName(currentProduct.category);

  const related = useMemo(() => {
    const sameCategory = allProducts.filter(
      (p) =>
        p._id !== currentProduct._id &&
        getCategoryId(p.category) === currentCatId
    );

    if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

    const others = allProducts.filter(
      (p) =>
        p._id !== currentProduct._id &&
        getCategoryId(p.category) !== currentCatId
    );
    return [...sameCategory, ...others].slice(0, limit);
  }, [currentProduct._id, currentCatId, allProducts, limit]);

  if (related.length === 0) return null;

  return (
    <div className="mt-24">
      <SectionHeading
        eyebrow="You May Also Like"
        hindiTitle="आपको यह भी पसंद आ सकता है"
        title={currentCatName ? `More ${currentCatName}` : 'More Products'}
      />

      <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {related.map((product, i) => (
          <motion.div
            key={product._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="h-full"
          >
            <Link
              href={`/products/${product.slug ?? product._id}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-400/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image: poori image dikhegi, crop nahi hogi */}
              <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-white to-ivory">
                <Image
                  src={product.images?.[0] ?? '/placeholder.png'}
                  alt={product.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-3 sm:p-5 transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col border-t border-gold-400/10 p-3 sm:p-4">
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-neutral-500 line-clamp-1">
                  {getCategoryName(product.category)}
                </p>
                <h3 className="mt-1 min-h-[2.5rem] text-sm sm:text-base font-medium leading-snug text-neutral-900 line-clamp-2">
                  {product.title}
                </h3>
                <p className="mt-auto pt-2 text-sm sm:text-base font-semibold text-neutral-800">
                  ₹{product.price}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}