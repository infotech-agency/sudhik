// // 'use client';

// // import { useEffect, useState } from 'react';
// // import { useRouter } from 'next/navigation';
// // import { motion, AnimatePresence } from 'framer-motion';

// // import {
// //   Share2,
// //   Minus,
// //   Plus,
// //   Check,
// //   Truck,
// //   ShieldCheck,
// //   Sparkles,
// //   Droplet,
// //   Leaf,
// //   FlaskConical,
// //   Ban,
// //   Flame,
// //   Wind,
// // } from 'lucide-react';

// // // import Button from '@/components/ui/Button';
// // // import { useBuyNow } from '@/lib/buynow-context';

// // import Stars from '@/components/ui/Stars';
// // import type { Product, Variant } from '@/lib/types';
// // import AddToCartButton from '@/components/cart/AddToCartButton';
// // import { api } from '@/lib/api';

// // interface PurchaseCardProps {
// //   product: Product;
// //   rating: number;
// //   reviewCount: number;
// // }

// // const getHighlightIcon = (text: string) => {
// //   const t = text.toLowerCase();

// //   if (/dhoop|diya|soot|incense/.test(t)) return Flame;
// //   if (/residue|oil mark|stain/.test(t)) return Droplet;
// //   if (/gentle|marble|granite|surface/.test(t)) return ShieldCheck;
// //   if (/ph[- ]?balanced|formula/.test(t)) return FlaskConical;
// //   if (/non-?toxic|cruelty-?free|chemical.?free/.test(t)) return Ban;
// //   if (/chandan|sandalwood|fragrance|scent|aroma/.test(t)) return Wind;
// //   if (/natural|organic|herbal/.test(t)) return Leaf;

// //   return Sparkles;
// // };

// // export default function PurchaseCard({
// //   product,
// //   rating,
// //   reviewCount,
// // }: PurchaseCardProps) {
// //   const router = useRouter();

// //   const fetchCoupon = async()=>{
// //     try{
// //       const coupon = await api.get("/api/coupons");
// //       console.log("coupons", coupon)
// //     }catch(err){
// //       console.log("Error in Fetching Coupons", err)
// //     }
// //   }

// //   useEffect(()=>{
// //     fetchCoupon()
// //   },[])


// //   // const { open } = useBuyNow();

// //   const hasVariants = (product.variants?.length ?? 0) > 0;

// //   const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
// //   const [qty, setQty] = useState(1);
// //   const [shared, setShared] = useState(false);

// //   const activePrice = selectedVariant
// //     ? selectedVariant.discountPrice || selectedVariant.price
// //     : product.price;

// //   const activeStock = selectedVariant
// //     ? selectedVariant.stock
// //     : product.stock;

// //   const inStock = activeStock > 0;

// //   const handleSelectVariant = (variant: Variant | null) => {
// //     setSelectedVariant(variant);
// //     setQty(1);
// //   };

// //   const handleShare = async () => {
// //     const shareData = {
// //       title: product.title,
// //       text: `Check out this product: ${product.title}`,
// //       url: window.location.href,
// //     };

// //     try {
// //       if (navigator.share) {
// //         await navigator.share(shareData);
// //       } else {
// //         await navigator.clipboard.writeText(window.location.href);
// //         alert('Link copied to clipboard!');
// //       }

// //       setShared(true);
// //       setTimeout(() => setShared(false), 2000);
// //     } catch (error) {
// //       console.log('Share cancelled', error);
// //     }
// //   };

// //   const handleAddedToCart = () => {
// //     router.push('/cart');
// //   };

// //   return (
// //     <div className="lg:sticky lg:top-24 self-start">
// //       <motion.div
// //         initial={{ opacity: 0, y: 30 }}
// //         whileInView={{ opacity: 1, y: 0 }}
// //         viewport={{ once: true }}
// //         transition={{ duration: 0.7 }}
// //         className="relative p-7 sm:p-8 rounded-3xl bg-white border border-gold-400/20 shadow-premium"
// //       >
// //         {/* Title */}
// //         <h1 className="font-display text-4xl sm:text-5xl text-ink mt-5 leading-tight">
// //           {product.title}
// //         </h1>

// //         {/* Rating */}
// //         <div className="flex items-center gap-3 mt-4">
// //           <Stars rating={rating} size={16} />

// //           <span className="font-serif text-base font-medium text-ink/80">
// //             {rating} · {reviewCount.toLocaleString('en-IN')} reviews
// //           </span>
// //         </div>

// //         {/* Price */}
// //         <div className="flex items-baseline gap-3 mt-6">
// //           <span className="font-display text-4xl text-ink">
// //             ₹{activePrice}
// //           </span>

// //           <span className="font-royal text-xs tracking-royal uppercase text-ink/60">
// //             MRP · incl. all taxes
// //           </span>
// //         </div>

// //         {/* Shipping */}
// //         <div className="flex items-center gap-2 mt-4 text-ink/80">
// //           <Truck size={16} className="text-saffron-500" />

// //           <span className="font-serif text-base font-medium">
// //             Delivered in 3–6 days · Free shipping
// //           </span>
// //         </div>

// //         {/* Variant selector */}
// //         {hasVariants && (
// //           <div className="mt-7">
// //             <p className="font-royal text-xs tracking-royal uppercase text-ink/60 mb-3">
// //               Choose Pack
// //             </p>

// //             <div className="flex flex-wrap gap-2.5">
// //               <button
// //                 type="button"
// //                 disabled={product.stock <= 0}
// //                 onClick={() => handleSelectVariant(null)}
// //                 className={`px-4 py-3 rounded-xl border text-left transition-all min-w-[110px]
// //                   ${
// //                     !selectedVariant
// //                       ? 'border-saffron-500 bg-saffron-50 ring-1 ring-saffron-500'
// //                       : 'border-gold-400/25 bg-ivory hover:border-gold-400/60'
// //                   }
// //                   ${
// //                     product.stock <= 0
// //                       ? 'opacity-40 cursor-not-allowed'
// //                       : 'cursor-pointer'
// //                   }
// //                 `}
// //               >
// //                 <p className="text-lg font-semibold text-marron">
// //                   Single Pack
// //                 </p>
// //               </button>

// //               {product.variants?.map((variant) => {
// //                 const isSelected =
// //                   selectedVariant?.label === variant.label;

// //                 const variantOutOfStock = variant.stock <= 0;

// //                 return (
// //                   <button
// //                     key={variant.label}
// //                     type="button"
// //                     disabled={variantOutOfStock}
// //                     onClick={() => handleSelectVariant(variant)}
// //                     className={`px-4 py-3 rounded-xl border text-left transition-all min-w-[110px]
// //                       ${
// //                         isSelected
// //                           ? 'border-saffron-500 bg-saffron-50 ring-1 ring-saffron-500'
// //                           : 'border-gold-400/25 bg-ivory hover:border-gold-400/60'
// //                       }
// //                       ${
// //                         variantOutOfStock
// //                           ? 'opacity-40 cursor-not-allowed'
// //                           : 'cursor-pointer'
// //                       }
// //                     `}
// //                   >
// //                     <p className="text-lg font-semibold text-marron">
// //                       {variant.label}
// //                     </p>

// //                     {variantOutOfStock && (
// //                       <p className="font-sans text-[11px] text-maroon-500 mt-0.5">
// //                         Out of stock
// //                       </p>
// //                     )}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         )}

// //         {/* Highlights */}
// //         {product.benefits && (
// //           <div className="mt-6">
// //             <p className="font-royal text-xs tracking-royal uppercase text-ink/60 mb-3">
// //               Highlights
// //             </p>

// //             <div className="flex flex-wrap gap-2">
// //               {product.benefits
// //                 .split(/\n|,/)
// //                 .map((text) => text.trim())
// //                 .filter(Boolean)
// //                 .slice(0, 6)
// //                 .map((highlight) => {
// //                   const Icon = getHighlightIcon(highlight);

// //                   return (
// //                     <span
// //                       key={highlight}
// //                       className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-50 border border-gold-400/25 font-sans text-sm font-medium text-ink/80"
// //                     >
// //                       <Icon
// //                         size={13}
// //                         className="text-gold-500 shrink-0"
// //                         strokeWidth={2}
// //                       />

// //                       {highlight}
// //                     </span>
// //                   );
// //                 })}
// //             </div>
// //           </div>
// //         )}

// //         {/* Quantity */}
// //         <div className="mt-7">
// //           <p className="font-royal text-xs tracking-royal uppercase text-ink/60 mb-3">
// //             Quantity
// //           </p>

// //           <div className="inline-flex items-center rounded-full border border-gold-400/30 bg-ivory">
// //             <button
// //               type="button"
// //               onClick={() => setQty((current) => Math.max(1, current - 1))}
// //               disabled={qty <= 1}
// //               aria-label="Decrease quantity"
// //               className="w-11 h-11 flex items-center justify-center text-ink hover:text-saffron-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
// //             >
// //               <Minus size={16} />
// //             </button>

// //             <span className="w-12 text-center font-display text-xl text-ink">
// //               {qty}
// //             </span>

// //             <button
// //               type="button"
// //               onClick={() =>
// //                 setQty((current) => Math.min(activeStock, current + 1))
// //               }
// //               disabled={!inStock || qty >= activeStock}
// //               aria-label="Increase quantity"
// //               className="w-11 h-11 flex items-center justify-center text-ink hover:text-saffron-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
// //             >
// //               <Plus size={16} />
// //             </button>
// //           </div>
// //         </div>

// //         {/* Buy Now temporarily disabled
// //         <div className="grid grid-cols-1 gap-3 mt-7">
// //           <Button
// //             variant="primary"
// //             size="lg"
// //             fullWidth
// //             disabled={!inStock}
// //             onClick={handleBuyNow}
// //           >
// //             Buy Now
// //           </Button>
// //         </div>
// //         */}

// //         {/* Add to cart */}
// //         <div className="grid grid-cols-1 gap-3 mt-7">
// //           <AddToCartButton
// //             productId={product._id}
// //             hasVariants={false}
// //             variantLabel={selectedVariant?.label ?? null}
// //             quantity={qty}
// //             outOfStock={!inStock}
// //             onAdded={handleAddedToCart}
// //           />
// //         </div>

// //         {/* Share */}
// //         <div className="flex items-center gap-3 mt-4">
// //           <button
// //             type="button"
// //             onClick={handleShare}
// //             className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full border border-gold-400/30 text-ink/70 hover:bg-gold-50 transition-all"
// //           >
// //             <AnimatePresence mode="wait">
// //               {shared ? (
// //                 <motion.span
// //                   key="ok"
// //                   initial={{ scale: 0 }}
// //                   animate={{ scale: 1 }}
// //                   exit={{ scale: 0 }}
// //                   className="flex items-center gap-2 text-saffron-500"
// //                 >
// //                   <Check size={16} />

// //                   <span className="font-sans text-sm font-medium tracking-royal-sm uppercase">
// //                     Shared
// //                   </span>
// //                 </motion.span>
// //               ) : (
// //                 <motion.span
// //                   key="share"
// //                   initial={{ opacity: 0 }}
// //                   animate={{ opacity: 1 }}
// //                   exit={{ opacity: 0 }}
// //                   className="flex items-center gap-2"
// //                 >
// //                   <Share2 size={16} />

// //                   <span className="font-sans text-sm font-medium tracking-royal-sm uppercase">
// //                     Share
// //                   </span>
// //                 </motion.span>
// //               )}
// //             </AnimatePresence>
// //           </button>
// //         </div>

// //         {/* Footer features */}
// //         <div className="mt-7 pt-6 border-t border-gold-400/15 grid grid-cols-3 gap-2 text-center">
// //           {[
// //             { icon: ShieldCheck, label: 'Trusted Formula' },
// //             { icon: Truck, label: 'Free Shipping' },
// //             { icon: Check, label: 'Made in India' },
// //           ].map(({ icon: Icon, label }) => (
// //             <div key={label} className="flex flex-col items-center gap-1.5">
// //               <Icon
// //                 size={18}
// //                 className="text-saffron-500"
// //                 strokeWidth={1.5}
// //               />

// //               <span className="font-sans text-sm font-medium text-ink/70 leading-tight">
// //                 {label}
// //               </span>
// //             </div>
// //           ))}
// //         </div>
// //       </motion.div>
// //     </div>
// //   );
// // }

// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { motion, AnimatePresence } from 'framer-motion';

// import {
//   Share2,
//   Minus,
//   Plus,
//   Check,
//   Truck,
//   ShieldCheck,
//   Sparkles,
//   Droplet,
//   Leaf,
//   FlaskConical,
//   Ban,
//   Flame,
//   Wind,
//   Tag,
//   Copy,
// } from 'lucide-react';

// // import Button from '@/components/ui/Button';
// // import { useBuyNow } from '@/lib/buynow-context';

// import Stars from '@/components/ui/Stars';
// import type { Product, Variant } from '@/lib/types';
// import AddToCartButton from '@/components/cart/AddToCartButton';
// import { api } from '@/lib/api';

// interface PurchaseCardProps {
//   product: Product;
//   rating: number;
//   reviewCount: number;
// }

// interface Coupon {
//   _id?: string;
//   code: string;
//   description?: string;
//   discountType?: 'percentage' | 'flat';
//   discountValue?: number;
//   minOrderValue?: number;
//   isActive?: boolean;
//   expiresAt?: string;
// }

// const getHighlightIcon = (text: string) => {
//   const t = text.toLowerCase();

//   if (/dhoop|diya|soot|incense/.test(t)) return Flame;
//   if (/residue|oil mark|stain/.test(t)) return Droplet;
//   if (/gentle|marble|granite|surface/.test(t)) return ShieldCheck;
//   if (/ph[- ]?balanced|formula/.test(t)) return FlaskConical;
//   if (/non-?toxic|cruelty-?free|chemical.?free/.test(t)) return Ban;
//   if (/chandan|sandalwood|fragrance|scent|aroma/.test(t)) return Wind;
//   if (/natural|organic|herbal/.test(t)) return Leaf;

//   return Sparkles;
// };

// export default function PurchaseCard({
//   product,
//   rating,
//   reviewCount,
// }: PurchaseCardProps) {
//   const router = useRouter();

//   // const { open } = useBuyNow();

//   const hasVariants = (product.variants?.length ?? 0) > 0;

//   const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
//   const [qty, setQty] = useState(1);
//   const [shared, setShared] = useState(false);
//   const [coupons, setCoupons] = useState<Coupon[]>([]);
//   const [copiedCode, setCopiedCode] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchCoupons = async () => {
//       try {
//         const res: any = await api.get('/api/coupons');
//         const payload = res?.data ?? res;
//         const list: Coupon[] = Array.isArray(payload)
//           ? payload
//           : payload?.coupons ?? payload?.data ?? [];

//         const now = Date.now();
//         const valid = list.filter(
//           (c) =>
//             c.isActive !== false &&
//             (!c.expiresAt || new Date(c.expiresAt).getTime() > now)
//         );

//         setCoupons(valid);
//       } catch (err) {
//         console.log('Error in Fetching Coupons', err);
//         setCoupons([]);
//       }
//     };

//     fetchCoupons();
//   }, []);

//   const activePrice = selectedVariant
//     ? selectedVariant.discountPrice || selectedVariant.price
//     : product.price;

//   const activeStock = selectedVariant
//     ? selectedVariant.stock
//     : product.stock;

//   const inStock = activeStock > 0;

//   const handleSelectVariant = (variant: Variant | null) => {
//     setSelectedVariant(variant);
//     setQty(1);
//   };

//   const handleShare = async () => {
//     const shareData = {
//       title: product.title,
//       text: `Check out this product: ${product.title}`,
//       url: window.location.href,
//     };

//     try {
//       if (navigator.share) {
//         await navigator.share(shareData);
//       } else {
//         await navigator.clipboard.writeText(window.location.href);
//         alert('Link copied to clipboard!');
//       }

//       setShared(true);
//       setTimeout(() => setShared(false), 2000);
//     } catch (error) {
//       console.log('Share cancelled', error);
//     }
//   };

//   const handleCopyCoupon = async (code: string) => {
//     try {
//       await navigator.clipboard.writeText(code);
//       setCopiedCode(code);
//       setTimeout(() => setCopiedCode(null), 2000);
//     } catch (err) {
//       console.log('Copy failed', err);
//     }
//   };

//   const getCouponLabel = (c: Coupon) => {
//     if (c.description) return c.description;
//     if (c.discountValue == null) return 'Special offer';
//     return c.discountType === 'percentage'
//       ? `${c.discountValue}% off`
//       : `₹${c.discountValue} off`;
//   };

//   const handleAddedToCart = () => {
//     router.push('/cart');
//   };

//   return (
//     <div className="lg:sticky lg:top-24 self-start">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7 }}
//         className="relative p-7 sm:p-8 rounded-3xl bg-white border border-gold-400/20 shadow-premium"
//       >
//         {/* Title */}
//         <h1 className="font-display text-4xl sm:text-5xl text-ink mt-5 leading-tight">
//           {product.title}
//         </h1>

//         {/* Rating */}
//         <div className="flex items-center gap-3 mt-4">
//           <Stars rating={rating} size={16} />

//           <span className="font-serif text-base font-medium text-ink/80">
//             {rating} · {reviewCount.toLocaleString('en-IN')} reviews
//           </span>
//         </div>

//         {/* Price */}
//         <div className="flex items-baseline gap-3 mt-6">
//           <span className="font-display text-4xl text-ink">
//             ₹{activePrice}
//           </span>

//           <span className="font-royal text-xs tracking-royal uppercase text-ink/60">
//             MRP · incl. all taxes
//           </span>
//         </div>

//         {/* Shipping */}
//         <div className="flex items-center gap-2 mt-4 text-ink/80">
//           <Truck size={16} className="text-saffron-500" />

//           <span className="font-serif text-base font-medium">
//             Delivered in 3–6 days · Free shipping
//           </span>
//         </div>

//         {/* Coupons */}
//         {coupons.length > 0 && (
//           <div className="mt-6">
//             <p className="font-royal text-xs tracking-royal uppercase text-ink/60 mb-3">
//               Available Offers
//             </p>

//             <div className="flex flex-col gap-2.5">
//               {coupons.map((coupon) => (
//                 <div
//                   key={coupon._id ?? coupon.code}
//                   className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-saffron-500/60 bg-saffron-50"
//                 >
//                   <div className="flex items-start gap-2.5 min-w-0">
//                     <Tag
//                       size={16}
//                       className="text-saffron-500 mt-0.5 shrink-0"
//                     />

//                     <div className="min-w-0">
//                       <p className="font-sans text-sm font-semibold text-ink">
//                         {getCouponLabel(coupon)}
//                       </p>

//                       <p className="font-sans text-xs text-ink/60 mt-0.5">
//                         Use code{' '}
//                         <span className="font-semibold tracking-wide text-marron">
//                           {coupon.code}
//                         </span>
//                         {coupon.minOrderValue
//                           ? ` · Min order ₹${coupon.minOrderValue}`
//                           : ''}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => handleCopyCoupon(coupon.code)}
//                     className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-saffron-500 text-saffron-500 text-xs font-medium hover:bg-saffron-500 hover:text-white transition-colors"
//                   >
//                     {copiedCode === coupon.code ? (
//                       <>
//                         <Check size={13} /> Copied
//                       </>
//                     ) : (
//                       <>
//                         <Copy size={13} /> Copy
//                       </>
//                     )}
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Variant selector */}
//         {hasVariants && (
//           <div className="mt-7">
//             <p className="font-royal text-xs tracking-royal uppercase text-ink/60 mb-3">
//               Choose Pack
//             </p>

//             <div className="flex flex-wrap gap-2.5">
//               <button
//                 type="button"
//                 disabled={product.stock <= 0}
//                 onClick={() => handleSelectVariant(null)}
//                 className={`px-4 py-3 rounded-xl border text-left transition-all min-w-[110px]
//                   ${
//                     !selectedVariant
//                       ? 'border-saffron-500 bg-saffron-50 ring-1 ring-saffron-500'
//                       : 'border-gold-400/25 bg-ivory hover:border-gold-400/60'
//                   }
//                   ${
//                     product.stock <= 0
//                       ? 'opacity-40 cursor-not-allowed'
//                       : 'cursor-pointer'
//                   }
//                 `}
//               >
//                 <p className="text-lg font-semibold text-marron">
//                   Single Pack
//                 </p>
//               </button>

//               {product.variants?.map((variant) => {
//                 const isSelected =
//                   selectedVariant?.label === variant.label;

//                 const variantOutOfStock = variant.stock <= 0;

//                 return (
//                   <button
//                     key={variant.label}
//                     type="button"
//                     disabled={variantOutOfStock}
//                     onClick={() => handleSelectVariant(variant)}
//                     className={`px-4 py-3 rounded-xl border text-left transition-all min-w-[110px]
//                       ${
//                         isSelected
//                           ? 'border-saffron-500 bg-saffron-50 ring-1 ring-saffron-500'
//                           : 'border-gold-400/25 bg-ivory hover:border-gold-400/60'
//                       }
//                       ${
//                         variantOutOfStock
//                           ? 'opacity-40 cursor-not-allowed'
//                           : 'cursor-pointer'
//                       }
//                     `}
//                   >
//                     <p className="text-lg font-semibold text-marron">
//                       {variant.label}
//                     </p>

//                     {variantOutOfStock && (
//                       <p className="font-sans text-[11px] text-maroon-500 mt-0.5">
//                         Out of stock
//                       </p>
//                     )}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         {/* Highlights */}
//         {product.benefits && (
//           <div className="mt-6">
//             <p className="font-royal text-xs tracking-royal uppercase text-ink/60 mb-3">
//               Highlights
//             </p>

//             <div className="flex flex-wrap gap-2">
//               {product.benefits
//                 .split(/\n|,/)
//                 .map((text) => text.trim())
//                 .filter(Boolean)
//                 .slice(0, 6)
//                 .map((highlight) => {
//                   const Icon = getHighlightIcon(highlight);

//                   return (
//                     <span
//                       key={highlight}
//                       className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-50 border border-gold-400/25 font-sans text-sm font-medium text-ink/80"
//                     >
//                       <Icon
//                         size={13}
//                         className="text-gold-500 shrink-0"
//                         strokeWidth={2}
//                       />

//                       {highlight}
//                     </span>
//                   );
//                 })}
//             </div>
//           </div>
//         )}

//         {/* Quantity */}
//         <div className="mt-7">
//           <p className="font-royal text-xs tracking-royal uppercase text-ink/60 mb-3">
//             Quantity
//           </p>

//           <div className="inline-flex items-center rounded-full border border-gold-400/30 bg-ivory">
//             <button
//               type="button"
//               onClick={() => setQty((current) => Math.max(1, current - 1))}
//               disabled={qty <= 1}
//               aria-label="Decrease quantity"
//               className="w-11 h-11 flex items-center justify-center text-ink hover:text-saffron-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
//             >
//               <Minus size={16} />
//             </button>

//             <span className="w-12 text-center font-display text-xl text-ink">
//               {qty}
//             </span>

//             <button
//               type="button"
//               onClick={() =>
//                 setQty((current) => Math.min(activeStock, current + 1))
//               }
//               disabled={!inStock || qty >= activeStock}
//               aria-label="Increase quantity"
//               className="w-11 h-11 flex items-center justify-center text-ink hover:text-saffron-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
//             >
//               <Plus size={16} />
//             </button>
//           </div>
//         </div>

//         {/* Buy Now temporarily disabled
//         <div className="grid grid-cols-1 gap-3 mt-7">
//           <Button
//             variant="primary"
//             size="lg"
//             fullWidth
//             disabled={!inStock}
//             onClick={handleBuyNow}
//           >
//             Buy Now
//           </Button>
//         </div>
//         */}

//         {/* Add to cart */}
//         <div className="grid grid-cols-1 gap-3 mt-7">
//           <AddToCartButton
//             productId={product._id}
//             hasVariants={false}
//             variantLabel={selectedVariant?.label ?? null}
//             quantity={qty}
//             outOfStock={!inStock}
//             onAdded={handleAddedToCart}
//           />
//         </div>

//         {/* Share */}
//         <div className="flex items-center gap-3 mt-4">
//           <button
//             type="button"
//             onClick={handleShare}
//             className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-full border border-gold-400/30 text-ink/70 hover:bg-gold-50 transition-all"
//           >
//             <AnimatePresence mode="wait">
//               {shared ? (
//                 <motion.span
//                   key="ok"
//                   initial={{ scale: 0 }}
//                   animate={{ scale: 1 }}
//                   exit={{ scale: 0 }}
//                   className="flex items-center gap-2 text-saffron-500"
//                 >
//                   <Check size={16} />

//                   <span className="font-sans text-sm font-medium tracking-royal-sm uppercase">
//                     Shared
//                   </span>
//                 </motion.span>
//               ) : (
//                 <motion.span
//                   key="share"
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   exit={{ opacity: 0 }}
//                   className="flex items-center gap-2"
//                 >
//                   <Share2 size={16} />

//                   <span className="font-sans text-sm font-medium tracking-royal-sm uppercase">
//                     Share
//                   </span>
//                 </motion.span>
//               )}
//             </AnimatePresence>
//           </button>
//         </div>

//         {/* Footer features */}
//         <div className="mt-7 pt-6 border-t border-gold-400/15 grid grid-cols-3 gap-2 text-center">
//           {[
//             { icon: ShieldCheck, label: 'Trusted Formula' },
//             { icon: Truck, label: 'Free Shipping' },
//             { icon: Check, label: 'Made in India' },
//           ].map(({ icon: Icon, label }) => (
//             <div key={label} className="flex flex-col items-center gap-1.5">
//               <Icon
//                 size={18}
//                 className="text-saffron-500"
//                 strokeWidth={1.5}
//               />

//               <span className="font-sans text-sm font-medium text-ink/70 leading-tight">
//                 {label}
//               </span>
//             </div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

import {
  Share2,
  Minus,
  Plus,
  Check,
  Truck,
  ShieldCheck,
  Sparkles,
  Droplet,
  Leaf,
  FlaskConical,
  Ban,
  Flame,
  Wind,
  Tag,
  Copy,
} from 'lucide-react';

import Stars from '@/components/ui/Stars';
import type { Product, Variant } from '@/lib/types';
import AddToCartButton from '@/components/cart/AddToCartButton';
import { api } from '@/lib/api';

interface PurchaseCardProps {
  product: Product;
  rating: number;
  reviewCount: number;
}

interface Coupon {
  _id?: string;
  code: string;
  discountType: 'PERCENTAGE' | 'FLAT' | string;
  amount: number;
  minOrderAmount?: number;
  expiryDate?: string | null;
}

const getHighlightIcon = (text: string) => {
  const t = text.toLowerCase();

  if (/dhoop|diya|soot|incense/.test(t)) return Flame;
  if (/residue|oil mark|stain/.test(t)) return Droplet;
  if (/gentle|marble|granite|surface/.test(t)) return ShieldCheck;
  if (/ph[- ]?balanced|formula/.test(t)) return FlaskConical;
  if (/non-?toxic|cruelty-?free|chemical.?free/.test(t)) return Ban;
  if (/chandan|sandalwood|fragrance|scent|aroma/.test(t)) return Wind;
  if (/natural|organic|herbal/.test(t)) return Leaf;

  return Sparkles;
};

export default function PurchaseCard({
  product,
  rating,
  reviewCount,
}: PurchaseCardProps) {
  const router = useRouter();

  const hasVariants = (product.variants?.length ?? 0) > 0;

  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [qty, setQty] = useState(1);
  const [shared, setShared] = useState(false);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // useEffect(() => {
  //   const fetchCoupons = async () => {
  //     try {
  //       const res: any = await api.get('/api/coupons/active');
  //       const payload = res?.data ?? res;
  //       const list: Coupon[] = Array.isArray(payload) ? payload : payload?.data ?? [];
  //       setCoupons(list);
  //     } catch (err) {
  //       console.log('Error in Fetching Coupons', err);
  //       setCoupons([]);
  //     }
  //   };

  //   fetchCoupons();
  // }, []);
useEffect(() => {
  const fetchCoupons = async () => {
    try {
      const res: any = await api.get('/api/coupons');
      const payload = res?.data ?? res;
      const list: Coupon[] = Array.isArray(payload) ? payload : payload?.data ?? [];

      const now = Date.now();
      const valid = list.filter(
        (c: any) =>
          c.isActive !== false &&
          (!c.expiryDate || new Date(c.expiryDate).getTime() > now) &&
          (c.usageLimit == null || c.usedCount < c.usageLimit)
      );

      setCoupons(valid);
    } catch (err) {
      console.log('Error in Fetching Coupons', err);
      setCoupons([]);
    }
  };

  fetchCoupons();
}, []);
  const activePrice = selectedVariant
    ? selectedVariant.discountPrice || selectedVariant.price
    : product.price;

  const activeStock = selectedVariant ? selectedVariant.stock : product.stock;

  const inStock = activeStock > 0;

  const handleSelectVariant = (variant: Variant | null) => {
    setSelectedVariant(variant);
    setQty(1);
  };

  const handleShare = async () => {
    const shareData = {
      title: product.title,
      text: `Check out this product: ${product.title}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      }

      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch (error) {
      console.log('Share cancelled', error);
    }
  };

  const handleCopyCoupon = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.log('Copy failed', err);
    }
  };

  const getCouponLabel = (c: Coupon) =>
    c.discountType === 'PERCENTAGE' ? `${c.amount}% off` : `₹${c.amount} off`;

  const handleAddedToCart = () => {
    router.push('/cart');
  };

  return (
    // sticky yahan se hata diya
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative p-5 sm:p-6 rounded-2xl bg-white border border-gold-400/20 shadow-premium"
      >
        {/* Title */}
        <h1 className="font-display text-2xl sm:text-3xl text-ink leading-tight">
          {product.title}
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <Stars rating={rating} size={14} />

          <span className="font-serif text-sm font-medium text-ink/80">
            {rating} · {reviewCount.toLocaleString('en-IN')} reviews
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-4">
          <span className="font-display text-2xl text-ink">₹{activePrice}</span>

          <span className="font-royal text-[10px] tracking-royal uppercase text-ink/60">
            MRP · incl. all taxes
          </span>
        </div>

        {/* Shipping */}
        <div className="flex items-center gap-2 mt-3 text-ink/80">
          <Truck size={14} className="text-saffron-500" />

          <span className="font-serif text-sm font-medium">
            Delivered in 3–6 days · Free shipping
          </span>
        </div>

        {/* Coupons */}
        {coupons.length > 0 && (
          <div className="mt-4">
            <p className="font-royal text-[10px] tracking-royal uppercase text-ink/60 mb-2">
              Available Offers
            </p>

            <div className="flex flex-col gap-2">
              {coupons.map((coupon) => (
                <div
                  key={coupon._id ?? coupon.code}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg border border-dashed border-saffron-500/60 bg-saffron-50"
                >
                  <div className="flex items-start gap-2 min-w-0">
                    <Tag size={14} className="text-saffron-500 mt-0.5 shrink-0" />

                    <div className="min-w-0">
                      <p className="font-sans text-xs font-semibold text-ink">
                        {getCouponLabel(coupon)}
                      </p>

                      <p className="font-sans text-[11px] text-ink/60 mt-0.5">
                        Use code{' '}
                        <span className="font-semibold tracking-wide text-marron">
                          {coupon.code}
                        </span>
                        {coupon.minOrderAmount
                          ? ` · Min order ₹${coupon.minOrderAmount}`
                          : ''}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyCoupon(coupon.code)}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-saffron-500 text-saffron-500 text-[11px] font-medium hover:bg-saffron-500 hover:text-white transition-colors"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Check size={12} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} /> Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Variant selector */}
        {hasVariants && (
          <div className="mt-5">
            <p className="font-royal text-[10px] tracking-royal uppercase text-ink/60 mb-2">
              Choose Pack
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => handleSelectVariant(null)}
                className={`px-3 py-2 rounded-lg border text-left transition-all min-w-[90px]
                  ${
                    !selectedVariant
                      ? 'border-saffron-500 bg-saffron-50 ring-1 ring-saffron-500'
                      : 'border-gold-400/25 bg-ivory hover:border-gold-400/60'
                  }
                  ${
                    product.stock <= 0
                      ? 'opacity-40 cursor-not-allowed'
                      : 'cursor-pointer'
                  }
                `}
              >
                <p className="text-sm font-semibold text-marron">Single Pack</p>
              </button>

              {product.variants?.map((variant) => {
                const isSelected = selectedVariant?.label === variant.label;
                const variantOutOfStock = variant.stock <= 0;

                return (
                  <button
                    key={variant.label}
                    type="button"
                    disabled={variantOutOfStock}
                    onClick={() => handleSelectVariant(variant)}
                    className={`px-3 py-2 rounded-lg border text-left transition-all min-w-[90px]
                      ${
                        isSelected
                          ? 'border-saffron-500 bg-saffron-50 ring-1 ring-saffron-500'
                          : 'border-gold-400/25 bg-ivory hover:border-gold-400/60'
                      }
                      ${
                        variantOutOfStock
                          ? 'opacity-40 cursor-not-allowed'
                          : 'cursor-pointer'
                      }
                    `}
                  >
                    <p className="text-sm font-semibold text-marron">
                      {variant.label}
                    </p>

                    {variantOutOfStock && (
                      <p className="font-sans text-[10px] text-maroon-500 mt-0.5">
                        Out of stock
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Highlights */}
        {product.benefits && (
          <div className="mt-5">
            <p className="font-royal text-[10px] tracking-royal uppercase text-ink/60 mb-2">
              Highlights
            </p>

            <div className="flex flex-wrap gap-1.5">
              {product.benefits
                .split(/\n|,/)
                .map((text) => text.trim())
                .filter(Boolean)
                .slice(0, 6)
                .map((highlight) => {
                  const Icon = getHighlightIcon(highlight);

                  return (
                    <span
                      key={highlight}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-50 border border-gold-400/25 font-sans text-xs font-medium text-ink/80"
                    >
                      <Icon
                        size={11}
                        className="text-gold-500 shrink-0"
                        strokeWidth={2}
                      />
                      {highlight}
                    </span>
                  );
                })}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div className="mt-5">
          <p className="font-royal text-[10px] tracking-royal uppercase text-ink/60 mb-2">
            Quantity
          </p>

          <div className="inline-flex items-center rounded-full border border-gold-400/30 bg-ivory">
            <button
              type="button"
              onClick={() => setQty((current) => Math.max(1, current - 1))}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
              className="w-9 h-9 flex items-center justify-center text-ink hover:text-saffron-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Minus size={14} />
            </button>

            <span className="w-10 text-center font-display text-base text-ink">
              {qty}
            </span>

            <button
              type="button"
              onClick={() => setQty((current) => Math.min(activeStock, current + 1))}
              disabled={!inStock || qty >= activeStock}
              aria-label="Increase quantity"
              className="w-9 h-9 flex items-center justify-center text-ink hover:text-saffron-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Add to cart */}
        <div className="grid grid-cols-1 gap-3 mt-5">
          <AddToCartButton
            productId={product._id}
            hasVariants={false}
            variantLabel={selectedVariant?.label ?? null}
            quantity={qty}
            outOfStock={!inStock}
            onAdded={handleAddedToCart}
          />
        </div>

        {/* Share */}
        <div className="flex items-center gap-3 mt-3">
          <button
            type="button"
            onClick={handleShare}
            className="flex-1 inline-flex items-center justify-center gap-2 py-2 rounded-full border border-gold-400/30 text-ink/70 hover:bg-gold-50 transition-all"
          >
            <AnimatePresence mode="wait">
              {shared ? (
                <motion.span
                  key="ok"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-2 text-saffron-500"
                >
                  <Check size={14} />
                  <span className="font-sans text-xs font-medium tracking-royal-sm uppercase">
                    Shared
                  </span>
                </motion.span>
              ) : (
                <motion.span
                  key="share"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Share2 size={14} />
                  <span className="font-sans text-xs font-medium tracking-royal-sm uppercase">
                    Share
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Footer features */}
        <div className="mt-5 pt-4 border-t border-gold-400/15 grid grid-cols-3 gap-2 text-center">
          {[
            { icon: ShieldCheck, label: 'Trusted Formula' },
            { icon: Truck, label: 'Free Shipping' },
            { icon: Check, label: 'Made in India' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon size={16} className="text-saffron-500" strokeWidth={1.5} />
              <span className="font-sans text-xs font-medium text-ink/70 leading-tight">
                {label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}