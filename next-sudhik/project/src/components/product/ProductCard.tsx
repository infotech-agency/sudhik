'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';
import type { Product } from '@/lib/types';
import { productImageUrls } from '@/lib/product-utils';
import ProductImage from '@/components/ui/ProductImage';
import AddToCartButton from '@/components/cart/AddToCartButton';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const urls = productImageUrls(product);
  const href = `/products/${product.slug || product._id}`;
  const discountPrice =
    typeof product.discountPrice === 'number' ? product.discountPrice : 0;
  const hasDiscount = discountPrice > 0 && discountPrice < product.price;
  const sellingPrice = hasDiscount ? discountPrice : product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.price - sellingPrice) / product.price) * 100)
    : 0;
  const outOfStock = product.stock <= 0;
  const hasRating =
    typeof product.averageRating === 'number' && product.averageRating > 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gold-400/25 bg-white shadow-sm transition-all duration-300 hover:border-gold-400/50 hover:shadow-premium">
      {/* Image area: even aspect ratio, full bottle/pack visible without cropping */}
      <Link
        href={href}
        className="relative block aspect-square w-full overflow-hidden bg-gradient-to-br from-ivory via-sand/35 to-beige/30 p-3 sm:p-4"
      >
        {urls[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={urls[0]}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <ProductImage className="h-full w-full opacity-45" />
          </div>
        )}

        {outOfStock && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-maroon-500 px-2.5 py-0.5 font-royal text-[9px] sm:text-[10px] tracking-wider uppercase text-ivory shadow-sm">
            Out of Stock
          </span>
        )}

        {!outOfStock && hasDiscount && discountPct > 0 && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-saffron-500 px-2.5 py-0.5 font-sans text-[10px] sm:text-xs font-semibold text-ivory shadow-sm">
            {discountPct}% OFF
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Rating row (fixed height slot for consistent alignment) */}
        <div className="mb-1.5 flex min-h-[18px] items-center gap-1 text-xs text-ink/65">
          {hasRating ? (
            <>
              <Star size={12} className="fill-gold-400 text-gold-400 shrink-0" />
              <span className="font-sans font-semibold text-ink">
                {product.averageRating!.toFixed(1)}
              </span>
              {typeof product.reviewCount === 'number' && product.reviewCount > 0 && (
                <span className="font-sans text-[11px] text-ink/50">
                  ({product.reviewCount})
                </span>
              )}
            </>
          ) : (
            <span className="font-royal text-[10px] tracking-wider uppercase text-saffron-600/80">
              Shuddhik Pure
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={href} className="block">
          <h3 className="line-clamp-2 min-h-[2.5rem] sm:min-h-[2.75rem] font-display text-sm sm:text-base font-medium leading-snug text-ink transition-colors group-hover:text-saffron-600">
            {product.title}
          </h3>
        </Link>

        {/* Price hierarchy */}
        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-sans text-base sm:text-lg font-bold text-ink">
            ₹{sellingPrice.toLocaleString('en-IN')}
          </span>
          {hasDiscount && (
            <span className="font-sans text-xs sm:text-sm text-ink/45 line-through">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Action */}
        <div className="mt-auto pt-3">
          <AddToCartButton
            productId={product._id}
            hasVariants={false}
            variantLabel={null}
            quantity={1}
            outOfStock={outOfStock}
            className="!min-h-[40px] !px-3 !py-2 !text-xs sm:!text-sm !font-semibold !bg-saffron-500 !text-ivory !border-saffron-500 hover:!bg-maroon-500 hover:!border-maroon-500 disabled:!bg-ink/10 disabled:!text-ink/45 disabled:!border-ink/10"
          />
        </div>
      </div>
    </article>
  );
}
