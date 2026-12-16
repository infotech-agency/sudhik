// // 'use client';

// // import { useState, useEffect, useRef } from 'react';
// // import { useRouter } from 'next/navigation';
// // import Link from 'next/link';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { X, Check, Lock, Truck, ShieldCheck, Loader2, AlertCircle, Tag } from 'lucide-react';
// // import Button from '@/components/ui/Button';
// // import { useBuyNow } from '@/lib/buynow-context';
// // import { useAuth } from '@/lib/auth-context';
// // import { useCart, getCartToken } from '@/lib/cart-context';
// // import { api, apiRequest, ApiError, setToken } from '@/lib/api';
// // import type { Order, OrderResponse, PaymentMethod, ShippingAddress } from '@/lib/types';

// // type Step = 'form' | 'placing' | 'redirecting-success' | 'online-redirect' | 'error';

// // // COD handling charge. Backend also adds this on its own (paymentMethod === 'COD'),
// // // so keep both values in sync.
// // const COD_CHARGE = 49;

// // const emptyForm: ShippingAddress = {
// //   name: '',
// //   phone: '',
// //   email: '',
// //   address: '',
// //   landmark: '',
// //   city: '',
// //   state: '',
// //   pincode: '',
// // };

// // export default function CheckoutPage() {
// //   const { items, source } = useBuyNow();
// //   const { refresh: refreshCart } = useCart();
// //   const { isAuthenticated, user } = useAuth();
// //   const router = useRouter();

// //   const [method, setMethod] = useState<PaymentMethod>('COD');
// //   const [form, setForm] = useState<ShippingAddress>(emptyForm);
// //   const [prefilled, setPrefilled] = useState(false);
// //   const [step, setStep] = useState<Step>('form');
// //   const [error, setError] = useState('');

// //   const [couponInput, setCouponInput] = useState('');
// //   const [couponStatus, setCouponStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
// //   const [couponMessage, setCouponMessage] = useState('');
// //   const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

// //   const placedRef = useRef(false); // order place hone ke baad redirect-to-products na ho
// //   const firedRef = useRef(false); // Meta InitiateCheckout sirf ek baar

// //   // Items nahi hain (direct URL / refresh) -> wapas products pe bhejo
// //   useEffect(() => {
// //     if (items.length === 0 && !placedRef.current) {
// //       router.replace('/products');
// //     }
// //   }, [items, router]);

// //   // Prefill user details + last order address
// //   useEffect(() => {
// //     if (prefilled) return;

// //     async function prefill() {
// //       if (user) {
// //         setForm((prev) => ({
// //           ...prev,
// //           name: user.name || prev.name,
// //           email: user.email || prev.email,
// //           phone: user.phone || prev.phone,
// //         }));
// //       }

// //       try {
// //         const orders = await api.get<Order[]>('/api/orders/me', undefined, true);
// //         const last = orders?.[0];
// //         if (last?.shippingAddress) {
// //           setForm((prev) => ({
// //             ...prev,
// //             name: last.shippingAddress.name || prev.name,
// //             email: last.shippingAddress.email || prev.email,
// //             phone: last.shippingAddress.phone || prev.phone,
// //             address: last.shippingAddress.address || prev.address,
// //             landmark: last.shippingAddress.landmark || prev.landmark,
// //             city: last.shippingAddress.city || prev.city,
// //             state: last.shippingAddress.state || prev.state,
// //             pincode: last.shippingAddress.pincode || prev.pincode,
// //           }));
// //         }
// //       } catch {
// //         // ignore
// //       } finally {
// //         setPrefilled(true);
// //       }
// //     }

// //     prefill();
// //   }, [user, prefilled]);

// //   // Meta Pixel: InitiateCheckout
// //   useEffect(() => {
// //     if (firedRef.current || items.length === 0) return;
// //     firedRef.current = true;
// //     const value = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
// //     (window as any).fbq?.('track', 'InitiateCheckout', {
// //       content_ids: items.map((it) => it.productId),
// //       content_type: 'product',
// //       value,
// //       currency: 'INR',
// //       num_items: items.reduce((s, it) => s + it.quantity, 0),
// //     });
// //   }, [items]);

// //   const subtotal = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
// //   const discount = appliedCoupon ? appliedCoupon.discount : 0;
// //   const codCharge = method === 'COD' ? COD_CHARGE : 0;
// //   const total = Math.max(subtotal - discount, 0) + codCharge;

// //   const handleApplyCoupon = async () => {
// //     const code = couponInput.trim().toUpperCase();
// //     if (!code) return;
// //     setCouponStatus('checking');
// //     setCouponMessage('');
// //     try {
// //       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/coupons/validate`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         // COD charge is NOT part of the coupon's min-order check
// //         body: JSON.stringify({ code, orderAmount: subtotal }),
// //       });
// //       const data = await res.json();
// //       if (data.success) {
// //         setAppliedCoupon({ code: data.data.code, discount: data.data.discount });
// //         setCouponStatus('valid');
// //         setCouponMessage(`Coupon applied — ₹${data.data.discount} off`);
// //       } else {
// //         setAppliedCoupon(null);
// //         setCouponStatus('invalid');
// //         setCouponMessage(data.message || 'Invalid coupon');
// //       }
// //     } catch {
// //       setAppliedCoupon(null);
// //       setCouponStatus('invalid');
// //       setCouponMessage('Something went wrong, try again');
// //     }
// //   };

// //   const removeCoupon = () => {
// //     setAppliedCoupon(null);
// //     setCouponInput('');
// //     setCouponStatus('idle');
// //     setCouponMessage('');
// //   };

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (items.length === 0) return;
// //     setStep('placing');
// //     setError('');

// //     try {
// //       const cartToken = getCartToken();

// //       // Cart checkout: server cart se items leta hai. Buy Now: sirf productId/variant/qty,
// //       // price server khud DB se nikalta hai.
// //       const res = await apiRequest<OrderResponse>('/api/orders', {
// //         method: 'POST',
// //         auth: source === 'cart' ? true : isAuthenticated,
// //         headers: cartToken ? { 'x-cart-token': cartToken } : {},
// //         body: {
// //           ...(source === 'cart'
// //             ? { source: 'cart' }
// //             : {
// //                 items: items.map((it) => ({
// //                   productId: it.productId,
// //                   quantity: it.quantity,
// //                   variantLabel: it.variantLabel,
// //                   variantSku: it.variantSku,
// //                 })),
// //               }),
// //           paymentMethod: method,
// //           shippingAddress: form,
// //           couponCode: appliedCoupon?.code,
// //           // COD charge is added by the backend based on paymentMethod
// //         },
// //       });

// //       if (res.authToken) {
// //         setToken(res.authToken);
// //       }

// //       placedRef.current = true;

// //       if (method === 'ONLINE' && res.paymentUrl) {
// //         setStep('online-redirect');
// //         if (res.merchantTransactionId) {
// //           sessionStorage.setItem('pending_merchant_txn', res.merchantTransactionId);
// //         }
// //         setTimeout(() => {
// //           window.location.href = res.paymentUrl!;
// //         }, 1500);
// //         return;
// //       }

// //       // COD: dedicated success page pe bhejo taaki Meta Pixel / GA4 / Google Ads
// //       // Purchase conversion real URL pe fire kar sake.
// //       const orderId =
// //         (res as any).order?._id ??
// //         (res as any).order?.id ??
// //         (res as any).id ??
// //         (res as any).orderId ??
// //         '';
// //       const params = new URLSearchParams({
// //         orderId: String(orderId),
// //         amount: String(total),
// //       });

// //       if (source === 'cart') refreshCart(); // cart navbar count update

// //       setStep('redirecting-success');
// //       router.push(`/order-success?${params.toString()}`);
// //     } catch (err) {
// //       placedRef.current = false;
// //       const msg = err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
// //       setError(msg);
// //       setStep('error');
// //     }
// //   };

// //   if (items.length === 0) return null;

// //   return (
// //     <div className="min-h-screen bg-ivory pt-24">
// //       <div className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12">
// //         <AnimatePresence mode="wait">
// //           {step === 'form' && (
// //             <motion.div
// //               key="form"
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               exit={{ opacity: 0 }}
// //               className="grid md:grid-cols-5 gap-8 md:gap-10"
// //             >
// //               {/* left side – form */}
// //               <form onSubmit={handleSubmit} className="md:col-span-3 space-y-6">
// //                 {/* Account section */}
// //                 <div>
// //                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
// //                     Account
// //                   </p>
// //                   {isAuthenticated ? (
// //                     <div className="flex items-center gap-2 p-3 rounded-xl bg-saffron-50 border border-saffron-500/20">
// //                       <Check size={16} className="text-saffron-500" />
// //                       <span className="font-serif text-md text-ink/90 font-medium">
// //                         Welcome back{user?.name ? `, ${user.name}` : ''} — your details are pre‑filled below.
// //                       </span>
// //                     </div>
// //                   ) : (
// //                     <div className="space-y-2">
// //                       <p className="text-center font-sans text-sm text-ink/80">
// //                         Already have an account?{' '}
// //                         <Link
// //                           href="/auth/login"
// //                           className="text-saffron-700 font-bold hover:text-saffron-800 hover:underline transition-all"
// //                         >
// //                           Sign in
// //                         </Link>
// //                         {' '}or{' '}
// //                         <Link
// //                           href="/auth/signup"
// //                           className="text-saffron-700 font-bold hover:text-saffron-800 hover:underline transition-all"
// //                         >
// //                           Create an account
// //                         </Link>
// //                         {' '}— optional.
// //                       </p>
// //                     </div>
// //                   )}
// //                 </div>

// //                 {/* Shipping Details */}
// //                 <div>
// //                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
// //                     Shipping Details
// //                   </p>
// //                   <div className="grid sm:grid-cols-2 gap-4">
// //                     <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
// //                     <Field
// //                       label="Phone"
// //                       value={form.phone}
// //                       onChange={(v) => setForm({ ...form, phone: v.replace(/\D/g, '').slice(0, 10) })}
// //                       required
// //                       maxLength={10}
// //                       inputMode="numeric"
// //                       pattern="[0-9]{10}"
// //                       title="Enter a valid 10-digit phone number"
// //                     />
// //                   </div>
// //                   <div className="mt-4">
// //                     <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
// //                   </div>
// //                   <div className="mt-4">
// //                     <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} required />
// //                     <Field label="Landmark (optional)" value={form.landmark || ''} onChange={(v) => setForm({ ...form, landmark: v })} />
// //                   </div>
// //                   <div className="grid sm:grid-cols-3 gap-4 mt-4">
// //                     <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} required />
// //                     <Field label="State" value={form.state} onChange={(v) => setForm({ ...form, state: v })} required />
// //                     <Field
// //                       label="Pincode"
// //                       value={form.pincode}
// //                       onChange={(v) => setForm({ ...form, pincode: v })}
// //                       required
// //                       maxLength={6}
// //                       inputMode="numeric"
// //                     />
// //                   </div>
// //                 </div>

// //                 {/* Coupon */}
// //                 <div>
// //                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
// //                     Have a coupon?
// //                   </p>
// //                   {appliedCoupon ? (
// //                     <div className="flex items-center justify-between px-4 py-3 rounded-full bg-saffron-50 border border-saffron-500/20">
// //                       <div className="flex items-center gap-2">
// //                         <Tag size={14} className="text-saffron-600" />
// //                         <span className="font-sans text-sm font-bold text-saffron-800">
// //                           {appliedCoupon.code} applied
// //                         </span>
// //                       </div>
// //                       <button type="button" onClick={removeCoupon} aria-label="Remove coupon" className="text-ink/40 hover:text-maroon-500 transition-colors">
// //                         <X size={14} />
// //                       </button>
// //                     </div>
// //                   ) : (
// //                     <div className="flex gap-2">
// //                       <input
// //                         type="text"
// //                         value={couponInput}
// //                         onChange={(e) => {
// //                           setCouponInput(e.target.value.toUpperCase());
// //                           if (couponStatus === 'invalid') {
// //                             setCouponStatus('idle');
// //                             setCouponMessage('');
// //                           }
// //                         }}
// //                         onKeyDown={(e) => {
// //                           if (e.key === 'Enter') {
// //                             e.preventDefault();
// //                             handleApplyCoupon();
// //                           }
// //                         }}
// //                         placeholder="Enter coupon code"
// //                         className="flex-1 min-w-0 px-4 py-3 rounded-full border border-gold-400/30 bg-white font-sans text-sm font-medium uppercase placeholder:normal-case placeholder:text-ink/35 focus:outline-none focus:border-saffron-500/40"
// //                       />
// //                       <button
// //                         type="button"
// //                         onClick={handleApplyCoupon}
// //                         disabled={couponStatus === 'checking' || !couponInput.trim()}
// //                         className="px-5 py-3 rounded-full bg-ink text-ivory font-sans text-xs font-bold tracking-royal-sm uppercase disabled:opacity-40 transition-opacity"
// //                       >
// //                         {couponStatus === 'checking' ? 'Checking…' : 'Apply'}
// //                       </button>
// //                     </div>
// //                   )}
// //                   {couponMessage && couponStatus === 'invalid' && (
// //                     <p className="font-sans text-sm font-medium text-maroon-500 mt-2">{couponMessage}</p>
// //                   )}
// //                 </div>

// //                 {/* Payment */}
// //                 <div>
// //                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
// //                     Payment Method
// //                   </p>
// //                   <div className="space-y-2">
// //                     {([
// //                       ['COD', `Cash on Delivery + ₹${COD_CHARGE} COD Charges`, 'Pay when it arrives'],
// //                       ['ONLINE', 'Online Payment', 'UPI / Cards via PhonePe'],
// //                     ] as const).map(([val, title, sub]) => (
// //                       <label
// //                         key={val}
// //                         className="flex items-center gap-3 p-4 rounded-xl border border-gold-400/20 bg-white cursor-pointer hover:border-gold-400/50 transition-all has-[:checked]:border-saffron-500 has-[:checked]:bg-saffron-50"
// //                       >
// //                         <input
// //                           type="radio"
// //                           name="pay"
// //                           value={val}
// //                           checked={method === val}
// //                           onChange={() => setMethod(val)}
// //                           className="accent-saffron-500"
// //                         />
// //                         <div>
// //                           <p className="font-serif font-semibold text-ink">{title}</p>
// //                           <p className="font-sans text-sm text-ink/70">{sub}</p>
// //                         </div>
// //                       </label>
// //                     ))}
// //                   </div>
// //                 </div>

// //                 <Button type="submit" variant="primary" size="lg" fullWidth>
// //                   {method === 'COD' ? `Place Order · ₹${total}` : `Pay ₹${total} Online`}
// //                 </Button>

// //                 <p className="flex items-center justify-center gap-2 font-sans text-sm font-medium text-ink/70">
// //                   <Lock size={12} /> Secure checkout · your details are protected
// //                 </p>
// //               </form>

// //               {/* right side – summary */}
// //               <div className="md:col-span-2">
// //                 <div className="md:sticky md:top-28 bg-sand/40 border border-gold-400/20 rounded-3xl p-6 sm:p-8">
// //                   <p className="font-royal font-bold text-base tracking-royal uppercase text-black mb-5">
// //                     Order Summary
// //                   </p>
// //                   <div className="space-y-4">
// //                     {items.map((it) => (
// //                       <div key={`${it.productId}:${it.variantLabel ?? ''}`} className="flex gap-3">
// //                         {it.image && (
// //                           // eslint-disable-next-line @next/next/no-img-element
// //                           <img src={it.image} alt={it.title} className="w-16 h-20 rounded-lg object-cover border border-gold-400/20" />
// //                         )}
// //                         <div>
// //                           <p className="font-display text-lg text-ink leading-tight font-semibold">{it.title}</p>
// //                           {it.variantLabel && (
// //                             <p className="font-sans text-sm font-semibold text-saffron-700 mt-0.5">{it.variantLabel}</p>
// //                           )}
// //                           <p className="font-sans text-sm font-medium text-ink/70">Qty {it.quantity}</p>
// //                           <p className="font-display text-lg text-ink mt-1 font-bold">₹{it.unitPrice * it.quantity}</p>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                   <div className="mt-6 pt-5 border-t border-gold-400/20 space-y-2">
// //                     <Row label="Subtotal" value={`₹${subtotal}`} />
// //                     {appliedCoupon && (
// //                       <div className="flex justify-between items-center">
// //                         <span className="flex items-center gap-1.5 font-serif text-sm font-semibold text-saffron-700">
// //                           <Tag size={13} /> {appliedCoupon.code}
// //                         </span>
// //                         <span className="font-serif text-sm font-semibold text-saffron-700">− ₹{discount}</span>
// //                       </div>
// //                     )}
// //                     <Row label="Shipping" value="Free" />
// //                     {method === 'COD' && <Row label="COD Charges" value={`₹${COD_CHARGE}`} />}
// //                     <div className="flex justify-between items-baseline pt-3 border-t border-gold-400/15 mt-3">
// //                       <span className="font-royal text-sm font-bold tracking-royal uppercase text-ink/90">Total</span>
// //                       <span className="font-display text-2xl text-ink font-bold">₹{total}</span>
// //                     </div>
// //                   </div>
// //                   <div className="mt-6 space-y-2.5">
// //                     <span className="flex items-center gap-2 font-sans text-sm font-medium text-ink/80">
// //                       <Truck size={14} className="text-saffron-500" /> Delivered in 3–6 days
// //                     </span>
// //                     <span className="flex items-center gap-2 font-sans text-sm font-medium text-ink/80">
// //                       <ShieldCheck size={14} className="text-saffron-500" /> Natural &amp; safe formula
// //                     </span>
// //                   </div>
// //                 </div>
// //               </div>
// //             </motion.div>
// //           )}

// //           {step === 'placing' && (
// //             <motion.div key="placing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
// //               <Loader2 size={40} className="text-saffron-500 animate-spin mx-auto mb-6" />
// //               <h3 className="font-display text-2xl text-ink font-bold">Placing your order…</h3>
// //               <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Please wait while we prepare your seva.</p>
// //             </motion.div>
// //           )}

// //           {step === 'redirecting-success' && (
// //             <motion.div key="redirecting-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
// //               <motion.div
// //                 initial={{ scale: 0 }}
// //                 animate={{ scale: 1 }}
// //                 transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
// //                 className="w-16 h-16 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 text-ivory flex items-center justify-center mx-auto mb-6 shadow-gold"
// //               >
// //                 <Check size={28} />
// //               </motion.div>
// //               <h3 className="font-display text-2xl text-ink font-bold">Order Placed with Devotion</h3>
// //               <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Taking you to your confirmation…</p>
// //             </motion.div>
// //           )}

// //           {step === 'online-redirect' && (
// //             <motion.div key="redirect" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
// //               <Loader2 size={40} className="text-saffron-500 animate-spin mx-auto mb-6" />
// //               <h3 className="font-display text-2xl text-ink font-bold">Redirecting to payment…</h3>
// //               <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Taking you to PhonePe securely.</p>
// //             </motion.div>
// //           )}

// //           {step === 'error' && (
// //             <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
// //               <div className="w-16 h-16 rounded-full bg-maroon-50 border border-maroon-500/30 text-maroon-500 flex items-center justify-center mx-auto mb-6">
// //                 <AlertCircle size={28} />
// //               </div>
// //               <h3 className="font-display text-2xl text-ink font-bold">Order could not be placed</h3>
// //               <p className="font-serif text-lg text-ink/80 mt-2 max-w-md mx-auto font-medium">{error}</p>
// //               <Button variant="outline" className="mt-6" onClick={() => setStep('form')}>Try Again</Button>
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </div>
// //     </div>
// //   );
// // }

// // // --- Helper components ---
// // function Field({
// //   label,
// //   value,
// //   onChange,
// //   placeholder,
// //   type = 'text',
// //   required,
// //   maxLength,
// //   inputMode,
// //   pattern,
// //   title,
// // }: {
// //   label: string;
// //   value: string;
// //   onChange: (v: string) => void;
// //   placeholder?: string;
// //   type?: string;
// //   required?: boolean;
// //   maxLength?: number;
// //   inputMode?: 'text' | 'numeric' | 'tel' | 'email' | 'none' | 'search' | 'url' | 'decimal';
// //   pattern?: string;
// //   title?: string;
// // }) {
// //   return (
// //     <label className="block">
// //       <span className="font-royal text-sm font-bold tracking-royal uppercase text-ink block mb-2">
// //         {label}
// //       </span>
// //       <input
// //         required={required}
// //         type={type}
// //         value={value}
// //         onChange={(e) => onChange(e.target.value)}
// //         placeholder={placeholder}
// //         maxLength={maxLength}
// //         inputMode={inputMode}
// //         pattern={pattern}
// //         title={title}
// //         className="w-full px-4 py-2.5 rounded-xl bg-white border border-gold-400/25 font-serif font-medium text-ink placeholder:text-ink/30 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
// //       />
// //     </label>
// //   );
// // }

// // function Row({ label, value }: { label: string; value: string }) {
// //   return (
// //     <div className="flex justify-between items-center">
// //       <span className="font-serif text-sm font-medium text-ink/90">{label}</span>
// //       <span className="font-serif text-sm font-semibold text-ink">{value}</span>
// //     </div>
// //   );
// // }

// 'use client';

// import { useState, useEffect, useRef } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { motion, AnimatePresence } from 'framer-motion';
// import { X, Check, Lock, Truck, ShieldCheck, Loader2, AlertCircle, Tag } from 'lucide-react';
// import Button from '@/components/ui/Button';
// import { useAuth } from '@/lib/auth-context';
// import { useCart, getCartToken } from '@/lib/cart-context';
// import { api, apiRequest, ApiError, setToken } from '@/lib/api';
// import type { Order, OrderResponse, PaymentMethod, ShippingAddress } from '@/lib/types';

// type Step = 'form' | 'placing' | 'redirecting-success' | 'online-redirect' | 'error';

// // COD handling charge. Backend also adds this on its own (paymentMethod === 'COD'),
// // so keep both values in sync.
// const COD_CHARGE = 49;

// const emptyForm: ShippingAddress = {
//   name: '',
//   phone: '',
//   email: '',
//   address: '',
//   landmark: '',
//   city: '',
//   state: '',
//   pincode: '',
// };

// export default function CheckoutPage() {
//   const { cart, loading: cartLoading, refresh: refreshCart } = useCart();
//   const { isAuthenticated, user } = useAuth();
//   const router = useRouter();

//   const items = cart.items;

//   const [method, setMethod] = useState<PaymentMethod>('COD');
//   const [form, setForm] = useState<ShippingAddress>(emptyForm);
//   const [prefilled, setPrefilled] = useState(false);
//   const [step, setStep] = useState<Step>('form');
//   const [error, setError] = useState('');

//   const [couponInput, setCouponInput] = useState('');
//   const [couponStatus, setCouponStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
//   const [couponMessage, setCouponMessage] = useState('');
//   const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

//   const placedRef = useRef(false); // order place hone ke baad redirect-to-products na ho
//   const firedRef = useRef(false); // Meta InitiateCheckout sirf ek baar

//   // Cart load hone ke baad bhi khali hai -> wapas products pe bhejo
//   useEffect(() => {
//     if (cartLoading) return;
//     if (items.length === 0 && !placedRef.current) {
//       router.replace('/products');
//     }
//   }, [items, cartLoading, router]);

//   // Prefill user details + last order address
//   useEffect(() => {
//     if (prefilled) return;

//     async function prefill() {
//       if (user) {
//         setForm((prev) => ({
//           ...prev,
//           name: user.name || prev.name,
//           email: user.email || prev.email,
//           phone: user.phone || prev.phone,
//         }));
//       }

//       try {
//         const orders = await api.get<Order[]>('/api/orders/me', undefined, true);
//         const last = orders?.[0];
//         if (last?.shippingAddress) {
//           setForm((prev) => ({
//             ...prev,
//             name: last.shippingAddress.name || prev.name,
//             email: last.shippingAddress.email || prev.email,
//             phone: last.shippingAddress.phone || prev.phone,
//             address: last.shippingAddress.address || prev.address,
//             landmark: last.shippingAddress.landmark || prev.landmark,
//             city: last.shippingAddress.city || prev.city,
//             state: last.shippingAddress.state || prev.state,
//             pincode: last.shippingAddress.pincode || prev.pincode,
//           }));
//         }
//       } catch {
//         // ignore
//       } finally {
//         setPrefilled(true);
//       }
//     }

//     prefill();
//   }, [user, prefilled]);

//   // Meta Pixel: InitiateCheckout
//   useEffect(() => {
//     if (firedRef.current || items.length === 0) return;
//     firedRef.current = true;
//     const value = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
//     (window as any).fbq?.('track', 'InitiateCheckout', {
//       content_ids: items.map((it) => it.productId),
//       content_type: 'product',
//       value,
//       currency: 'INR',
//       num_items: items.reduce((s, it) => s + it.quantity, 0),
//     });
//   }, [items]);

//   const subtotal = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
//   const discount = appliedCoupon ? appliedCoupon.discount : 0;
//   const codCharge = method === 'COD' ? COD_CHARGE : 0;
//   const total = Math.max(subtotal - discount, 0) + codCharge;

//   const handleApplyCoupon = async () => {
//     const code = couponInput.trim().toUpperCase();
//     if (!code) return;
//     setCouponStatus('checking');
//     setCouponMessage('');
//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/coupons/validate`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         // COD charge is NOT part of the coupon's min-order check
//         body: JSON.stringify({ code, orderAmount: subtotal }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         setAppliedCoupon({ code: data.data.code, discount: data.data.discount });
//         setCouponStatus('valid');
//         setCouponMessage(`Coupon applied — ₹${data.data.discount} off`);
//       } else {
//         setAppliedCoupon(null);
//         setCouponStatus('invalid');
//         setCouponMessage(data.message || 'Invalid coupon');
//       }
//     } catch {
//       setAppliedCoupon(null);
//       setCouponStatus('invalid');
//       setCouponMessage('Something went wrong, try again');
//     }
//   };

//   const removeCoupon = () => {
//     setAppliedCoupon(null);
//     setCouponInput('');
//     setCouponStatus('idle');
//     setCouponMessage('');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (items.length === 0) return;
//     setStep('placing');
//     setError('');

//     try {
//       const cartToken = getCartToken();

//       // Cart checkout: server apne cart se items leta hai, price DB se nikalta hai.
//       const res = await apiRequest<OrderResponse>('/api/orders', {
//         method: 'POST',
//         auth: true,
//         headers: cartToken ? { 'x-cart-token': cartToken } : {},
//         body: {
//           source: 'cart',
//           paymentMethod: method,
//           shippingAddress: form,
//           couponCode: appliedCoupon?.code,
//           // COD charge is added by the backend based on paymentMethod
//         },
//       });

//       if (res.authToken) {
//         setToken(res.authToken);
//       }

//       placedRef.current = true;

//       if (method === 'ONLINE' && res.paymentUrl) {
//         setStep('online-redirect');
//         if (res.merchantTransactionId) {
//           sessionStorage.setItem('pending_merchant_txn', res.merchantTransactionId);
//         }
//         setTimeout(() => {
//           window.location.href = res.paymentUrl!;
//         }, 1500);
//         return;
//       }

//       // COD: dedicated success page pe bhejo taaki Purchase conversion real URL pe fire ho.
//       const orderId =
//         (res as any).order?._id ??
//         (res as any).order?.id ??
//         (res as any).id ??
//         (res as any).orderId ??
//         '';
//       const params = new URLSearchParams({
//         orderId: String(orderId),
//         amount: String(total),
//       });

//       setStep('redirecting-success');
//       router.push(`/order-success?${params.toString()}`);
//       refreshCart(); // cart navbar count update
//     } catch (err) {
//       placedRef.current = false;
//       const msg = err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
//       setError(msg);
//       setStep('error');
//     }
//   };

//   if (cartLoading) return null;
//   if (items.length === 0 && !placedRef.current) return null;

//   return (
//     <div className="min-h-screen bg-ivory pt-24">
//       <div className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12">
//         <AnimatePresence mode="wait">
//           {step === 'form' && (
//             <motion.div
//               key="form"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0 }}
//               className="grid md:grid-cols-5 gap-8 md:gap-10"
//             >
//               {/* left side – form */}
//               <form onSubmit={handleSubmit} className="md:col-span-3 space-y-6">
//                 {/* Account section */}
//                 <div>
//                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
//                     Account
//                   </p>
//                   {isAuthenticated ? (
//                     <div className="flex items-center gap-2 p-3 rounded-xl bg-saffron-50 border border-saffron-500/20">
//                       <Check size={16} className="text-saffron-500" />
//                       <span className="font-serif text-md text-ink/90 font-medium">
//                         Welcome back{user?.name ? `, ${user.name}` : ''} — your details are pre‑filled below.
//                       </span>
//                     </div>
//                   ) : (
//                     <div className="space-y-2">
//                       <p className="text-center font-sans text-sm text-ink/80">
//                         Already have an account?{' '}
//                         <Link
//                           href="/auth/login"
//                           className="text-saffron-700 font-bold hover:text-saffron-800 hover:underline transition-all"
//                         >
//                           Sign in
//                         </Link>
//                         {' '}or{' '}
//                         <Link
//                           href="/auth/signup"
//                           className="text-saffron-700 font-bold hover:text-saffron-800 hover:underline transition-all"
//                         >
//                           Create an account
//                         </Link>
//                         {' '}— optional.
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 {/* Shipping Details */}
//                 <div>
//                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
//                     Shipping Details
//                   </p>
//                   <div className="grid sm:grid-cols-2 gap-4">
//                     <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
//                     <Field
//                       label="Phone"
//                       value={form.phone}
//                       onChange={(v) => setForm({ ...form, phone: v.replace(/\D/g, '').slice(0, 10) })}
//                       required
//                       maxLength={10}
//                       inputMode="numeric"
//                       pattern="[0-9]{10}"
//                       title="Enter a valid 10-digit phone number"
//                     />
//                   </div>
//                   <div className="mt-4">
//                     <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
//                   </div>
//                   <div className="mt-4">
//                     <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} required />
//                     <Field label="Landmark (optional)" value={form.landmark || ''} onChange={(v) => setForm({ ...form, landmark: v })} />
//                   </div>
//                   <div className="grid sm:grid-cols-3 gap-4 mt-4">
//                     <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} required />
//                     <Field label="State" value={form.state} onChange={(v) => setForm({ ...form, state: v })} required />
//                     <Field
//                       label="Pincode"
//                       value={form.pincode}
//                       onChange={(v) => setForm({ ...form, pincode: v })}
//                       required
//                       maxLength={6}
//                       inputMode="numeric"
//                     />
//                   </div>
//                 </div>

//                 {/* Coupon */}
//                 <div>
//                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
//                     Have a coupon?
//                   </p>
//                   {appliedCoupon ? (
//                     <div className="flex items-center justify-between px-4 py-3 rounded-full bg-saffron-50 border border-saffron-500/20">
//                       <div className="flex items-center gap-2">
//                         <Tag size={14} className="text-saffron-600" />
//                         <span className="font-sans text-sm font-bold text-saffron-800">
//                           {appliedCoupon.code} applied
//                         </span>
//                       </div>
//                       <button type="button" onClick={removeCoupon} aria-label="Remove coupon" className="text-ink/40 hover:text-maroon-500 transition-colors">
//                         <X size={14} />
//                       </button>
//                     </div>
//                   ) : (
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         value={couponInput}
//                         onChange={(e) => {
//                           setCouponInput(e.target.value.toUpperCase());
//                           if (couponStatus === 'invalid') {
//                             setCouponStatus('idle');
//                             setCouponMessage('');
//                           }
//                         }}
//                         onKeyDown={(e) => {
//                           if (e.key === 'Enter') {
//                             e.preventDefault();
//                             handleApplyCoupon();
//                           }
//                         }}
//                         placeholder="Enter coupon code"
//                         className="flex-1 min-w-0 px-4 py-3 rounded-full border border-gold-400/30 bg-white font-sans text-sm font-medium uppercase placeholder:normal-case placeholder:text-ink/35 focus:outline-none focus:border-saffron-500/40"
//                       />
//                       <button
//                         type="button"
//                         onClick={handleApplyCoupon}
//                         disabled={couponStatus === 'checking' || !couponInput.trim()}
//                         className="px-5 py-3 rounded-full bg-ink text-ivory font-sans text-xs font-bold tracking-royal-sm uppercase disabled:opacity-40 transition-opacity"
//                       >
//                         {couponStatus === 'checking' ? 'Checking…' : 'Apply'}
//                       </button>
//                     </div>
//                   )}
//                   {couponMessage && couponStatus === 'invalid' && (
//                     <p className="font-sans text-sm font-medium text-maroon-500 mt-2">{couponMessage}</p>
//                   )}
//                 </div>

//                 {/* Payment */}
//                 <div>
//                   <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
//                     Payment Method
//                   </p>
//                   <div className="space-y-2">
//                     {([
//                       ['COD', `Cash on Delivery + ₹${COD_CHARGE} COD Charges`, 'Pay when it arrives'],
//                       ['ONLINE', 'Online Payment', 'UPI / Cards via PhonePe'],
//                     ] as const).map(([val, title, sub]) => (
//                       <label
//                         key={val}
//                         className="flex items-center gap-3 p-4 rounded-xl border border-gold-400/20 bg-white cursor-pointer hover:border-gold-400/50 transition-all has-[:checked]:border-saffron-500 has-[:checked]:bg-saffron-50"
//                       >
//                         <input
//                           type="radio"
//                           name="pay"
//                           value={val}
//                           checked={method === val}
//                           onChange={() => setMethod(val)}
//                           className="accent-saffron-500"
//                         />
//                         <div>
//                           <p className="font-serif font-semibold text-ink">{title}</p>
//                           <p className="font-sans text-sm text-ink/70">{sub}</p>
//                         </div>
//                       </label>
//                     ))}
//                   </div>
//                 </div>

//                 <Button type="submit" variant="primary" size="lg" fullWidth>
//                   {method === 'COD' ? `Place Order · ₹${total}` : `Pay ₹${total} Online`}
//                 </Button>

//                 <p className="flex items-center justify-center gap-2 font-sans text-sm font-medium text-ink/70">
//                   <Lock size={12} /> Secure checkout · your details are protected
//                 </p>
//               </form>

//               {/* right side – summary */}
//               <div className="md:col-span-2">
//                 <div className="md:sticky md:top-28 bg-sand/40 border border-gold-400/20 rounded-3xl p-6 sm:p-8">
//                   <p className="font-royal font-bold text-base tracking-royal uppercase text-black mb-5">
//                     Order Summary
//                   </p>
//                   <div className="space-y-4">
//                     {items.map((it) => (
//                       <div key={`${it.productId}:${it.variantLabel ?? ''}`} className="flex gap-3">
//                         {it.image && (
//                           // eslint-disable-next-line @next/next/no-img-element
//                           <img src={it.image} alt={it.title} className="w-16 h-20 rounded-lg object-cover border border-gold-400/20" />
//                         )}
//                         <div>
//                           <p className="font-display text-lg text-ink leading-tight font-semibold">{it.title}</p>
//                           {it.variantLabel && (
//                             <p className="font-sans text-sm font-semibold text-saffron-700 mt-0.5">{it.variantLabel}</p>
//                           )}
//                           <p className="font-sans text-sm font-medium text-ink/70">Qty {it.quantity}</p>
//                           <p className="font-display text-lg text-ink mt-1 font-bold">₹{it.unitPrice * it.quantity}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="mt-6 pt-5 border-t border-gold-400/20 space-y-2">
//                     <Row label="Subtotal" value={`₹${subtotal}`} />
//                     {appliedCoupon && (
//                       <div className="flex justify-between items-center">
//                         <span className="flex items-center gap-1.5 font-serif text-sm font-semibold text-saffron-700">
//                           <Tag size={13} /> {appliedCoupon.code}
//                         </span>
//                         <span className="font-serif text-sm font-semibold text-saffron-700">− ₹{discount}</span>
//                       </div>
//                     )}
//                     <Row label="Shipping" value="Free" />
//                     {method === 'COD' && <Row label="COD Charges" value={`₹${COD_CHARGE}`} />}
//                     <div className="flex justify-between items-baseline pt-3 border-t border-gold-400/15 mt-3">
//                       <span className="font-royal text-sm font-bold tracking-royal uppercase text-ink/90">Total</span>
//                       <span className="font-display text-2xl text-ink font-bold">₹{total}</span>
//                     </div>
//                   </div>
//                   <div className="mt-6 space-y-2.5">
//                     <span className="flex items-center gap-2 font-sans text-sm font-medium text-ink/80">
//                       <Truck size={14} className="text-saffron-500" /> Delivered in 3–6 days
//                     </span>
//                     <span className="flex items-center gap-2 font-sans text-sm font-medium text-ink/80">
//                       <ShieldCheck size={14} className="text-saffron-500" /> Natural &amp; safe formula
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {step === 'placing' && (
//             <motion.div key="placing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
//               <Loader2 size={40} className="text-saffron-500 animate-spin mx-auto mb-6" />
//               <h3 className="font-display text-2xl text-ink font-bold">Placing your order…</h3>
//               <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Please wait while we prepare your seva.</p>
//             </motion.div>
//           )}

//           {step === 'redirecting-success' && (
//             <motion.div key="redirecting-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
//               <motion.div
//                 initial={{ scale: 0 }}
//                 animate={{ scale: 1 }}
//                 transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
//                 className="w-16 h-16 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 text-ivory flex items-center justify-center mx-auto mb-6 shadow-gold"
//               >
//                 <Check size={28} />
//               </motion.div>
//               <h3 className="font-display text-2xl text-ink font-bold">Order Placed with Devotion</h3>
//               <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Taking you to your confirmation…</p>
//             </motion.div>
//           )}

//           {step === 'online-redirect' && (
//             <motion.div key="redirect" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
//               <Loader2 size={40} className="text-saffron-500 animate-spin mx-auto mb-6" />
//               <h3 className="font-display text-2xl text-ink font-bold">Redirecting to payment…</h3>
//               <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Taking you to PhonePe securely.</p>
//             </motion.div>
//           )}

//           {step === 'error' && (
//             <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
//               <div className="w-16 h-16 rounded-full bg-maroon-50 border border-maroon-500/30 text-maroon-500 flex items-center justify-center mx-auto mb-6">
//                 <AlertCircle size={28} />
//               </div>
//               <h3 className="font-display text-2xl text-ink font-bold">Order could not be placed</h3>
//               <p className="font-serif text-lg text-ink/80 mt-2 max-w-md mx-auto font-medium">{error}</p>
//               <Button variant="outline" className="mt-6" onClick={() => setStep('form')}>Try Again</Button>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

// // --- Helper components ---
// function Field({
//   label,
//   value,
//   onChange,
//   placeholder,
//   type = 'text',
//   required,
//   maxLength,
//   inputMode,
//   pattern,
//   title,
// }: {
//   label: string;
//   value: string;
//   onChange: (v: string) => void;
//   placeholder?: string;
//   type?: string;
//   required?: boolean;
//   maxLength?: number;
//   inputMode?: 'text' | 'numeric' | 'tel' | 'email' | 'none' | 'search' | 'url' | 'decimal';
//   pattern?: string;
//   title?: string;
// }) {
//   return (
//     <label className="block">
//       <span className="font-royal text-sm font-bold tracking-royal uppercase text-ink block mb-2">
//         {label}
//       </span>
//       <input
//         required={required}
//         type={type}
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         maxLength={maxLength}
//         inputMode={inputMode}
//         pattern={pattern}
//         title={title}
//         className="w-full px-4 py-2.5 rounded-xl bg-white border border-gold-400/25 font-serif font-medium text-ink placeholder:text-ink/30 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
//       />
//     </label>
//   );
// }

// function Row({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex justify-between items-center">
//       <span className="font-serif text-sm font-medium text-ink/90">{label}</span>
//       <span className="font-serif text-sm font-semibold text-ink">{value}</span>
//     </div>
//   );
// }


'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Lock, Truck, ShieldCheck, Loader2, AlertCircle, Tag, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useAuth } from '@/lib/auth-context';
import { useCart, getCartToken } from '@/lib/cart-context';
import { api, apiRequest, ApiError, setToken } from '@/lib/api';
import type { Order, OrderResponse, PaymentMethod, ShippingAddress } from '@/lib/types';

type Step = 'form' | 'placing' | 'redirecting-success' | 'online-redirect' | 'error';

interface AvailableCoupon {
  _id?: string;
  code: string;
  discountType: 'PERCENTAGE' | 'FLAT' | string;
  amount: number;
  minOrderAmount?: number;
  expiryDate?: string | null;
  isActive?: boolean;
  usageLimit?: number | null;
  usedCount?: number;
}

// COD handling charge. Backend also adds this on its own (paymentMethod === 'COD'),
// so keep both values in sync.
const COD_CHARGE = 49;

const emptyForm: ShippingAddress = {
  name: '',
  phone: '',
  email: '',
  address: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
};

export default function CheckoutPage() {
  const { cart, loading: cartLoading, refresh: refreshCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  const items = cart.items;

  const [method, setMethod] = useState<PaymentMethod>('COD');
  const [form, setForm] = useState<ShippingAddress>(emptyForm);
  const [prefilled, setPrefilled] = useState(false);
  const [step, setStep] = useState<Step>('form');
  const [error, setError] = useState('');

  const [couponInput, setCouponInput] = useState('');
  const [couponStatus, setCouponStatus] = useState<'idle' | 'checking' | 'valid' | 'invalid'>('idle');
  const [couponMessage, setCouponMessage] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [availableCoupons, setAvailableCoupons] = useState<AvailableCoupon[]>([]);
  const [applyingCode, setApplyingCode] = useState<string | null>(null);

  const placedRef = useRef(false); // order place hone ke baad redirect-to-products na ho
  const firedRef = useRef(false); // Meta InitiateCheckout sirf ek baar

  // Cart load hone ke baad bhi khali hai -> wapas products pe bhejo
  useEffect(() => {
    if (cartLoading) return;
    if (items.length === 0 && !placedRef.current) {
      router.replace('/products');
    }
  }, [items, cartLoading, router]);

  // Available coupons fetch
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const res: any = await api.get('/api/coupons');
        const payload = res?.data ?? res;
        const list: AvailableCoupon[] = Array.isArray(payload) ? payload : payload?.data ?? [];

        const now = Date.now();
        const valid = list.filter(
          (c) =>
            c.isActive !== false &&
            (!c.expiryDate || new Date(c.expiryDate).getTime() > now) &&
            (c.usageLimit == null || (c.usedCount ?? 0) < c.usageLimit)
        );
        setAvailableCoupons(valid);
      } catch (err) {
        console.log('Error in Fetching Coupons', err);
        setAvailableCoupons([]);
      }
    };

    fetchCoupons();
  }, []);

  // Prefill user details + last order address
  useEffect(() => {
    if (prefilled) return;

    async function prefill() {
      if (user) {
        setForm((prev) => ({
          ...prev,
          name: user.name || prev.name,
          email: user.email || prev.email,
          phone: user.phone || prev.phone,
        }));
      }

      try {
        const orders = await api.get<Order[]>('/api/orders/me', undefined, true);
        const last = orders?.[0];
        if (last?.shippingAddress) {
          setForm((prev) => ({
            ...prev,
            name: last.shippingAddress.name || prev.name,
            email: last.shippingAddress.email || prev.email,
            phone: last.shippingAddress.phone || prev.phone,
            address: last.shippingAddress.address || prev.address,
            landmark: last.shippingAddress.landmark || prev.landmark,
            city: last.shippingAddress.city || prev.city,
            state: last.shippingAddress.state || prev.state,
            pincode: last.shippingAddress.pincode || prev.pincode,
          }));
        }
      } catch {
        // ignore
      } finally {
        setPrefilled(true);
      }
    }

    prefill();
  }, [user, prefilled]);

  // Meta Pixel: InitiateCheckout
  useEffect(() => {
    if (firedRef.current || items.length === 0) return;
    firedRef.current = true;
    const value = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
    (window as any).fbq?.('track', 'InitiateCheckout', {
      content_ids: items.map((it) => it.productId),
      content_type: 'product',
      value,
      currency: 'INR',
      num_items: items.reduce((s, it) => s + it.quantity, 0),
    });
  }, [items]);

  const subtotal = items.reduce((s, it) => s + it.unitPrice * it.quantity, 0);
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const codCharge = method === 'COD' ? COD_CHARGE : 0;
  const total = Math.max(subtotal - discount, 0) + codCharge;

  // codeArg dene par chip se seedha apply hota hai, warna input wala code
  const handleApplyCoupon = async (codeArg?: string) => {
    const code = (codeArg ?? couponInput).trim().toUpperCase();
    if (!code) return;
    setCouponStatus('checking');
    setApplyingCode(code);
    setCouponMessage('');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/coupons/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // COD charge is NOT part of the coupon's min-order check
        body: JSON.stringify({ code, orderAmount: subtotal }),
      });
      const data = await res.json();
      if (data.success) {
        setAppliedCoupon({ code: data.data.code, discount: data.data.discount });
        setCouponStatus('valid');
        setCouponMessage(`Coupon applied — ₹${data.data.discount} off`);
      } else {
        setAppliedCoupon(null);
        setCouponStatus('invalid');
        setCouponMessage(data.message || 'Invalid coupon');
      }
    } catch {
      setAppliedCoupon(null);
      setCouponStatus('invalid');
      setCouponMessage('Something went wrong, try again');
    } finally {
      setApplyingCode(null);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponStatus('idle');
    setCouponMessage('');
  };

  const couponLabel = (c: AvailableCoupon) =>
    c.discountType === 'PERCENTAGE' ? `${c.amount}% off` : `₹${c.amount} off`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setStep('placing');
    setError('');

    try {
      const cartToken = getCartToken();

      // Cart checkout: server apne cart se items leta hai, price DB se nikalta hai.
      const res = await apiRequest<OrderResponse>('/api/orders', {
        method: 'POST',
        auth: true,
        headers: cartToken ? { 'x-cart-token': cartToken } : {},
        body: {
          source: 'cart',
          paymentMethod: method,
          shippingAddress: form,
          couponCode: appliedCoupon?.code,
          // COD charge is added by the backend based on paymentMethod
        },
      });

      if (res.authToken) {
        setToken(res.authToken);
      }

      placedRef.current = true;

      if (method === 'ONLINE' && res.paymentUrl) {
        setStep('online-redirect');
        if (res.merchantTransactionId) {
          sessionStorage.setItem('pending_merchant_txn', res.merchantTransactionId);
        }
        setTimeout(() => {
          window.location.href = res.paymentUrl!;
        }, 1500);
        return;
      }

      // COD: dedicated success page pe bhejo taaki Purchase conversion real URL pe fire ho.
      const orderId =
        (res as any).order?._id ??
        (res as any).order?.id ??
        (res as any).id ??
        (res as any).orderId ??
        '';
      const params = new URLSearchParams({
        orderId: String(orderId),
        amount: String(total),
      });

      setStep('redirecting-success');
      router.push(`/order-success?${params.toString()}`);
      refreshCart(); // cart navbar count update
    } catch (err) {
      placedRef.current = false;
      const msg = err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
      setError(msg);
      setStep('error');
    }
  };

  if (cartLoading) return null;
  if (items.length === 0 && !placedRef.current) return null;

  return (
    <div className="min-h-screen bg-ivory pt-24">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid md:grid-cols-5 gap-8 md:gap-10"
            >
              {/* left side – form */}
              <form onSubmit={handleSubmit} className="md:col-span-3 space-y-6">
                {/* Account section */}
                <div>
                  <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
                    Account
                  </p>
                  {isAuthenticated ? (
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-saffron-50 border border-saffron-500/20">
                      <Check size={16} className="text-saffron-500" />
                      <span className="font-serif text-md text-ink/90 font-medium">
                        Welcome back{user?.name ? `, ${user.name}` : ''} — your details are pre‑filled below.
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-center font-sans text-sm text-ink/80">
                        Already have an account?{' '}
                        <Link
                          href="/auth/login"
                          className="text-saffron-700 font-bold hover:text-saffron-800 hover:underline transition-all"
                        >
                          Sign in
                        </Link>
                        {' '}or{' '}
                        <Link
                          href="/auth/signup"
                          className="text-saffron-700 font-bold hover:text-saffron-800 hover:underline transition-all"
                        >
                          Create an account
                        </Link>
                        {' '}— optional.
                      </p>
                    </div>
                  )}
                </div>

                {/* Shipping Details */}
                <div>
                  <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
                    Shipping Details
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                    <Field
                      label="Phone"
                      value={form.phone}
                      onChange={(v) => setForm({ ...form, phone: v.replace(/\D/g, '').slice(0, 10) })}
                      required
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      title="Enter a valid 10-digit phone number"
                    />
                  </div>
                  <div className="mt-4">
                    <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                  </div>
                  <div className="mt-4">
                    <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} required />
                    <Field label="Landmark (optional)" value={form.landmark || ''} onChange={(v) => setForm({ ...form, landmark: v })} />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4 mt-4">
                    <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} required />
                    <Field label="State" value={form.state} onChange={(v) => setForm({ ...form, state: v })} required />
                    <Field
                      label="Pincode"
                      value={form.pincode}
                      onChange={(v) => setForm({ ...form, pincode: v })}
                      required
                      maxLength={6}
                      inputMode="numeric"
                    />
                  </div>
                </div>

                {/* Coupon */}
                <div>
                  <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
                    Have a coupon?
                  </p>

                  <AnimatePresence mode="wait" initial={false}>
                    {appliedCoupon ? (
                      <motion.div
                        key="applied"
                        initial={{ opacity: 0, scale: 0.92, y: -8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                        className="flex items-center justify-between px-4 py-3 rounded-2xl bg-saffron-50 border border-saffron-500/30"
                      >
                        <div className="flex items-center gap-3">
                          <motion.span
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.1 }}
                            className="w-8 h-8 rounded-full bg-saffron-500 text-ivory flex items-center justify-center"
                          >
                            <Check size={16} strokeWidth={3} />
                          </motion.span>
                          <div>
                            <p className="font-sans text-sm font-bold text-saffron-800">
                              {appliedCoupon.code} applied
                            </p>
                            <p className="font-sans text-xs font-medium text-saffron-700 flex items-center gap-1">
                              <Sparkles size={11} /> You saved ₹{appliedCoupon.discount}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeCoupon}
                          aria-label="Remove coupon"
                          className="p-1.5 rounded-full text-ink/40 hover:text-maroon-500 hover:bg-white transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="input"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => {
                            setCouponInput(e.target.value.toUpperCase());
                            if (couponStatus === 'invalid') {
                              setCouponStatus('idle');
                              setCouponMessage('');
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleApplyCoupon();
                            }
                          }}
                          placeholder="Enter coupon code"
                          className="flex-1 min-w-0 px-4 py-3 rounded-full border border-gold-400/30 bg-white font-sans text-sm font-medium uppercase placeholder:normal-case placeholder:text-ink/35 focus:outline-none focus:border-saffron-500/40"
                        />
                        <motion.button
                          type="button"
                          onClick={() => handleApplyCoupon()}
                          disabled={couponStatus === 'checking' || !couponInput.trim()}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.93 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                          className="min-w-[96px] inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-ink text-ivory font-sans text-xs font-bold tracking-royal-sm uppercase disabled:opacity-40"
                        >
                          {couponStatus === 'checking' && applyingCode === couponInput.trim().toUpperCase() ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            'Apply'
                          )}
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {couponMessage && couponStatus === 'invalid' && (
                    <motion.p
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: [0, -4, 4, -3, 3, 0] }}
                      transition={{ duration: 0.4 }}
                      className="font-sans text-sm font-medium text-maroon-500 mt-2"
                    >
                      {couponMessage}
                    </motion.p>
                  )}

                  {/* Available coupons */}
                  {!appliedCoupon && availableCoupons.length > 0 && (
                    <div className="mt-4">
                      <p className="font-royal text-[10px] tracking-royal uppercase text-ink/60 mb-2">
                        Available Offers
                      </p>

                      <div className="flex flex-col gap-2">
                        {availableCoupons.map((c, i) => {
                          const minOrder = c.minOrderAmount ?? 0;
                          const short = minOrder > subtotal ? minOrder - subtotal : 0;
                          const isApplying = couponStatus === 'checking' && applyingCode === c.code;

                          return (
                            <motion.div
                              key={c._id ?? c.code}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.06 }}
                              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-dashed border-saffron-500/60 bg-saffron-50"
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <Tag size={15} className="text-saffron-500 mt-0.5 shrink-0" />
                                <div className="min-w-0">
                                  <p className="font-sans text-sm font-bold text-ink">
                                    {c.code}{' '}
                                    <span className="font-semibold text-saffron-700">· {couponLabel(c)}</span>
                                  </p>
                                  <p className="font-sans text-xs text-ink/60 mt-0.5">
                                    {short > 0
                                      ? `Add ₹${short} more to use this`
                                      : minOrder > 0
                                      ? `Min order ₹${minOrder}`
                                      : 'No minimum order'}
                                  </p>
                                </div>
                              </div>

                              <motion.button
                                type="button"
                                onClick={() => handleApplyCoupon(c.code)}
                                disabled={short > 0 || couponStatus === 'checking'}
                                whileHover={{ scale: 1.06 }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                className="shrink-0 min-w-[72px] inline-flex items-center justify-center gap-1 px-3.5 py-1.5 rounded-full border border-saffron-500 text-saffron-600 text-xs font-bold uppercase tracking-royal-sm hover:bg-saffron-500 hover:text-white transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-saffron-600"
                              >
                                {isApplying ? <Loader2 size={13} className="animate-spin" /> : 'Apply'}
                              </motion.button>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment */}
                <div>
                  <p className="font-royal text-sm font-bold tracking-royal uppercase text-saffron-700 mb-3">
                    Payment Method
                  </p>
                  <div className="space-y-2">
                    {([
                      ['COD', `Cash on Delivery + ₹${COD_CHARGE} COD Charges`, 'Pay when it arrives'],
                      ['ONLINE', 'Online Payment', 'UPI / Cards via PhonePe'],
                    ] as const).map(([val, title, sub]) => (
                      <label
                        key={val}
                        className="flex items-center gap-3 p-4 rounded-xl border border-gold-400/20 bg-white cursor-pointer hover:border-gold-400/50 transition-all has-[:checked]:border-saffron-500 has-[:checked]:bg-saffron-50"
                      >
                        <input
                          type="radio"
                          name="pay"
                          value={val}
                          checked={method === val}
                          onChange={() => setMethod(val)}
                          className="accent-saffron-500"
                        />
                        <div>
                          <p className="font-serif font-semibold text-ink">{title}</p>
                          <p className="font-sans text-sm text-ink/70">{sub}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <Button type="submit" variant="primary" size="lg" fullWidth>
                  {method === 'COD' ? `Place Order · ₹${total}` : `Pay ₹${total} Online`}
                </Button>

                <p className="flex items-center justify-center gap-2 font-sans text-sm font-medium text-ink/70">
                  <Lock size={12} /> Secure checkout · your details are protected
                </p>
              </form>

              {/* right side – summary */}
              <div className="md:col-span-2">
                <div className="md:sticky md:top-28 bg-sand/40 border border-gold-400/20 rounded-3xl p-6 sm:p-8">
                  <p className="font-royal font-bold text-base tracking-royal uppercase text-black mb-5">
                    Order Summary
                  </p>
                  <div className="space-y-4">
                    {items.map((it) => (
                      <div key={`${it.productId}:${it.variantLabel ?? ''}`} className="flex gap-3">
                        {it.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={it.image} alt={it.title} className="w-16 h-20 rounded-lg object-cover border border-gold-400/20" />
                        )}
                        <div>
                          <p className="font-display text-lg text-ink leading-tight font-semibold">{it.title}</p>
                          {it.variantLabel && (
                            <p className="font-sans text-sm font-semibold text-saffron-700 mt-0.5">{it.variantLabel}</p>
                          )}
                          <p className="font-sans text-sm font-medium text-ink/70">Qty {it.quantity}</p>
                          <p className="font-display text-lg text-ink mt-1 font-bold">₹{it.unitPrice * it.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-5 border-t border-gold-400/20 space-y-2">
                    <Row label="Subtotal" value={`₹${subtotal}`} />
                    <AnimatePresence>
                      {appliedCoupon && (
                        <motion.div
                          key="discount-row"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex justify-between items-center overflow-hidden"
                        >
                          <span className="flex items-center gap-1.5 font-serif text-sm font-semibold text-saffron-700">
                            <Tag size={13} /> {appliedCoupon.code}
                          </span>
                          <span className="font-serif text-sm font-semibold text-saffron-700">− ₹{discount}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <Row label="Shipping" value="Free" />
                    {method === 'COD' && <Row label="COD Charges" value={`₹${COD_CHARGE}`} />}
                    <div className="flex justify-between items-baseline pt-3 border-t border-gold-400/15 mt-3">
                      <span className="font-royal text-sm font-bold tracking-royal uppercase text-ink/90">Total</span>
                      <span className="font-display text-2xl text-ink font-bold">₹{total}</span>
                    </div>
                  </div>
                  <div className="mt-6 space-y-2.5">
                    <span className="flex items-center gap-2 font-sans text-sm font-medium text-ink/80">
                      <Truck size={14} className="text-saffron-500" /> Delivered in 3–6 days
                    </span>
                    <span className="flex items-center gap-2 font-sans text-sm font-medium text-ink/80">
                      <ShieldCheck size={14} className="text-saffron-500" /> Natural &amp; safe formula
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'placing' && (
            <motion.div key="placing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
              <Loader2 size={40} className="text-saffron-500 animate-spin mx-auto mb-6" />
              <h3 className="font-display text-2xl text-ink font-bold">Placing your order…</h3>
              <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Please wait while we prepare your seva.</p>
            </motion.div>
          )}

          {step === 'redirecting-success' && (
            <motion.div key="redirecting-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                className="w-16 h-16 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 text-ivory flex items-center justify-center mx-auto mb-6 shadow-gold"
              >
                <Check size={28} />
              </motion.div>
              <h3 className="font-display text-2xl text-ink font-bold">Order Placed with Devotion</h3>
              <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Taking you to your confirmation…</p>
            </motion.div>
          )}

          {step === 'online-redirect' && (
            <motion.div key="redirect" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-24 text-center">
              <Loader2 size={40} className="text-saffron-500 animate-spin mx-auto mb-6" />
              <h3 className="font-display text-2xl text-ink font-bold">Redirecting to payment…</h3>
              <p className="font-serif text-lg text-ink/80 mt-2 font-medium">Taking you to PhonePe securely.</p>
            </motion.div>
          )}

          {step === 'error' && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-maroon-50 border border-maroon-500/30 text-maroon-500 flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={28} />
              </div>
              <h3 className="font-display text-2xl text-ink font-bold">Order could not be placed</h3>
              <p className="font-serif text-lg text-ink/80 mt-2 max-w-md mx-auto font-medium">{error}</p>
              <Button variant="outline" className="mt-6" onClick={() => setStep('form')}>Try Again</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// --- Helper components ---
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
  maxLength,
  inputMode,
  pattern,
  title,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  inputMode?: 'text' | 'numeric' | 'tel' | 'email' | 'none' | 'search' | 'url' | 'decimal';
  pattern?: string;
  title?: string;
}) {
  return (
    <label className="block">
      <span className="font-royal text-sm font-bold tracking-royal uppercase text-ink block mb-2">
        {label}
      </span>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        inputMode={inputMode}
        pattern={pattern}
        title={title}
        className="w-full px-4 py-2.5 rounded-xl bg-white border border-gold-400/25 font-serif font-medium text-ink placeholder:text-ink/30 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 transition-all"
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="font-serif text-sm font-medium text-ink/90">{label}</span>
      <span className="font-serif text-sm font-semibold text-ink">{value}</span>
    </div>
  );
}