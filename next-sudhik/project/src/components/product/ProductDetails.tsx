

// 'use client';

// import { motion } from 'framer-motion';
// import SectionHeading from '@/components/ui/SectionHeading';
// import Divider from '@/components/ui/Divider';
// import ProductGallery from './ProductGallery';
// import PurchaseCard from './PurchaseCard';
// import ProductInfoTabs from './ProductInfoTabs';

// import type { Product } from '@/lib/types';
// import RelatedProducts from '../RelatedProducts';

// interface ProductDetailsProps {
//   product: Product;
//   rating: number;
//   reviewCount: number;
//   allProducts: Product[];
// }

// export default function ProductDetails({
//   product,
//   rating,
//   reviewCount,
//   allProducts,
// }: ProductDetailsProps) {
//   return (
//     <section id="product" className="relative py-24 sm:py-32 bg-ivory overflow-x-hidden">
//       <div className="absolute inset-0 bg-lotus-fade opacity-60 pointer-events-none" />

//       <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
//         <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mt-0">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//             className="relative z-20 min-w-0"
//           >
//             <ProductGallery product={product} />
//           </motion.div>
//           <div className="min-w-0">
//             <PurchaseCard product={product} rating={rating} reviewCount={reviewCount} />
//           </div>
//         </div>

//         <div className="mt-24 max-w-5xl mx-auto">
//           <SectionHeading
//             eyebrow="Product Information"
//             hindiTitle="उत्पाद जानकारी"
//             title="The Complete Picture"
//           />
//           <ProductInfoTabs product={product} />
//         </div>

//         <RelatedProducts currentProduct={product} allProducts={allProducts} />

//         <Divider className="mt-28" />
//       </div>
//     </section>
//   );
// }

'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import Divider from '@/components/ui/Divider';
import ProductGallery from './ProductGallery';
import PurchaseCard from './PurchaseCard';
import ProductInfoTabs from './ProductInfoTabs';

import type { Product } from '@/lib/types';
import RelatedProducts from '../RelatedProducts';

interface ProductDetailsProps {
  product: Product;
  rating: number;
  reviewCount: number;
  allProducts: Product[];
}

export default function ProductDetails({
  product,
  rating,
  reviewCount,
  allProducts,
}: ProductDetailsProps) {
  return (
    // overflow-x-hidden hata kar overflow-x-clip: sticky ke liye zaroori
    <section id="product" className="relative py-16 sm:py-20 bg-ivory overflow-x-clip">
      <div className="absolute inset-0 bg-lotus-fade opacity-60 pointer-events-none" />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Image: sticky, details khatam hone tak ruka rahega */}
          <div className="relative z-20 min-w-0 lg:sticky lg:top-24 self-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <ProductGallery product={product} />
            </motion.div>
          </div>

          {/* Details: normal scroll */}
          <div className="min-w-0">
            <PurchaseCard product={product} rating={rating} reviewCount={reviewCount} />
          </div>
        </div>

        <div className="mt-16 max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Product Information"
            hindiTitle="उत्पाद जानकारी"
            title="The Complete Picture"
          />
          <ProductInfoTabs product={product} />
        </div>

        <RelatedProducts currentProduct={product} allProducts={allProducts} />

        <Divider className="mt-16" />
      </div>
    </section>
  );
}