// 'use client';

// import { Suspense, useEffect, useRef, useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { usePathname, useSearchParams } from 'next/navigation';
// import Link from 'next/link';
// import { Menu, X, User as UserIcon, ShoppingBag, ChevronRight } from 'lucide-react';
// import Image from 'next/image';
// import { useAuth } from '@/lib/auth-context';
// import { useCart } from '@/lib/cart-context';
// import { fetchCategories } from '@/lib/catalog';
// import type { Category } from '@/lib/types';

// type NavLink = { label: string; hi: string; href: string; section?: string };
// type HeaderUser = { name?: string } | null | undefined;

// const STORY_LINKS: NavLink[] = [
//   { label: 'Philosophy', hi: 'दर्शन', href: '/', section: 'philosophy' },
//   { label: 'Sacred Uses', hi: 'पवित्र उपयोग', href: '/', section: 'uses' },
//   { label: 'Blog', hi: 'ब्लॉग', href: '/blog' },
// ];

// const HEADER_HEIGHT = 76;

// const hrefFor = (l: NavLink) => (l.section ? `${l.href}#${l.section}` : l.href);

// function ProfileIcon({ user, onClick }: { user: HeaderUser; onClick: () => void }) {
//   const initial = user?.name?.charAt(0)?.toUpperCase();
//   return (
//     <Link
//       href="/profile"
//       aria-label="My profile"
//       onClick={onClick}
//       className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 font-display text-sm text-ivory shadow-gold transition-all hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2"
//     >
//       {initial || <UserIcon size={16} />}
//     </Link>
//   );
// }

// function CartIcon({ count, light, onClick }: { count: number; light: boolean; onClick: () => void }) {
//   return (
//     <Link
//       href="/cart"
//       aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
//       onClick={onClick}
//       className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 ${
//         light
//           ? 'border-white/40 text-white hover:bg-white/10'
//           : 'border-ink/15 text-ink hover:border-saffron-500/60 hover:bg-saffron-50'
//       }`}
//     >
//       <ShoppingBag size={17} />
//       {count > 0 && (
//         <motion.span
//           key={count}
//           initial={{ scale: 1.5 }}
//           animate={{ scale: 1 }}
//           transition={{ type: 'spring', stiffness: 500, damping: 18 }}
//           className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-saffron-500 px-1 font-sans text-[10px] font-semibold text-ivory"
//         >
//           {count > 9 ? '9+' : count}
//         </motion.span>
//       )}
//     </Link>
//   );
// }

// function Logo({ scrolled, onClick }: { scrolled: boolean; onClick: () => void }) {
//   return (
//     <Link href="/" aria-label="Shuddhik home" onClick={onClick} className="flex items-center justify-center shrink-0">
//       <Image
//         src="/assets/logo.png"
//         width={56}
//         height={56}
//         alt="Shuddhik"
//         priority
//         className={`object-contain transition-all duration-300 ${
//           scrolled ? 'h-9 w-9' : 'h-10 w-10 lg:h-11 lg:w-11'
//         }`}
//       />
//     </Link>
//   );
// }

// function HeaderInner() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [isOnDark, setIsOnDark] = useState(false);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const pathname = usePathname() ?? '/';
//   const searchParams = useSearchParams();
//   const activeCategoryParam = searchParams?.get('category')?.toLowerCase() ?? '';
//   const { user } = useAuth();
//   const { itemCount } = useCart();
//   const closeBtnRef = useRef<HTMLButtonElement>(null);

//   useEffect(() => {
//     let active = true;
//     fetchCategories()
//       .then((cats) => {
//         if (active) setCategories(cats);
//       })
//       .catch(() => {});
//     return () => {
//       active = false;
//     };
//   }, []);

//   useEffect(() => {
//     let ticking = false;
//     const update = () => {
//       ticking = false;
//       setScrolled(window.scrollY > 40);
//       const probeY = HEADER_HEIGHT / 2;
//       const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
//       let dark = false;
//       for (let i = 0; i < sections.length; i++) {
//         const rect = sections[i].getBoundingClientRect();
//         if (rect.top <= probeY && rect.bottom > probeY) {
//           dark = sections[i].dataset.headerTheme === 'dark';
//           break;
//         }
//       }
//       setIsOnDark(dark);
//     };
//     const onScroll = () => {
//       if (!ticking) {
//         ticking = true;
//         requestAnimationFrame(update);
//       }
//     };
//     update();
//     window.addEventListener('scroll', onScroll, { passive: true });
//     window.addEventListener('resize', onScroll);
//     return () => {
//       window.removeEventListener('scroll', onScroll);
//       window.removeEventListener('resize', onScroll);
//     };
//   }, [pathname]);

//   useEffect(() => {
//     setMobileOpen(false);
//   }, [pathname, activeCategoryParam]);

//   useEffect(() => {
//     if (!mobileOpen) return;
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     closeBtnRef.current?.focus();
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') setMobileOpen(false);
//     };
//     window.addEventListener('keydown', onKey);
//     return () => {
//       document.body.style.overflow = prevOverflow;
//       window.removeEventListener('keydown', onKey);
//     };
//   }, [mobileOpen]);

//   const isLight = isOnDark && !scrolled;
//   const closeMobile = () => setMobileOpen(false);
//   const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

//   const handleNavigate = (e: React.MouseEvent, link: NavLink) => {
//     setMobileOpen(false);
//     if (link.section && pathname === link.href) {
//       e.preventDefault();
//       document.getElementById(link.section)?.scrollIntoView({ behavior: 'smooth' });
//       window.history.replaceState(null, '', `#${link.section}`);
//     }
//   };

//   const navTextClass = (active: boolean) =>
//     `whitespace-nowrap font-sans text-sm font-medium transition-colors duration-200 ${
//       active
//         ? isLight
//           ? 'text-saffron-300'
//           : 'text-saffron-600'
//         : isLight
//           ? 'text-white/95 hover:text-saffron-300'
//           : 'text-ink/85 hover:text-saffron-600'
//     }`;

//   const isShopActive = pathname === '/products' && !activeCategoryParam;

//   return (
//     <>
//       <header
//         className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-300 sm:px-6 ${
//           scrolled ? 'pt-2.5' : 'pt-2'
//         }`}
//       >
//         <div
//           className={`mx-auto border transition-all duration-300 ease-out ${
//             scrolled
//               ? 'max-w-6xl rounded-full border-gold-400/30 bg-ivory/90 px-4 py-1.5 shadow-[0_10px_35px_-12px_rgba(120,60,10,0.25)] backdrop-blur-xl sm:px-6'
//               : 'max-w-7xl rounded-full border-transparent bg-transparent px-3 py-2 sm:px-6'
//           }`}
//         >
//           {/* Mobile / tablet compact bar */}
//           <div className="flex items-center justify-between gap-2 lg:hidden">
//             <Logo scrolled={scrolled} onClick={scrollTop} />

//             <div className="flex items-center gap-2">
//               <Link
//                 href="/products"
//                 className={`rounded-full border px-3 py-1.5 font-sans text-xs font-semibold transition-colors ${
//                   isLight
//                     ? 'border-white/35 bg-white/10 text-white hover:bg-white/20'
//                     : 'border-saffron-500/30 bg-saffron-50 text-saffron-600 hover:bg-saffron-100'
//                 }`}
//               >
//                 Shop
//               </Link>

//               {user ? (
//                 <ProfileIcon user={user} onClick={closeMobile} />
//               ) : (
//                 <Link
//                   href="/auth/login"
//                   aria-label="Login"
//                   className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
//                     isLight
//                       ? 'border-white/40 text-white hover:bg-white/10'
//                       : 'border-ink/15 text-ink hover:border-saffron-500/60 hover:bg-saffron-50'
//                   }`}
//                 >
//                   <UserIcon size={16} />
//                 </Link>
//               )}

//               <CartIcon count={itemCount} light={isLight} onClick={closeMobile} />

//               <button
//                 type="button"
//                 onClick={() => setMobileOpen(true)}
//                 aria-label="Open menu"
//                 aria-expanded={mobileOpen}
//                 className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
//                   isLight ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-gold-400/15'
//                 }`}
//               >
//                 <Menu size={20} />
//               </button>
//             </div>
//           </div>

//           {/* Desktop compact storefront bar */}
//           <div className="hidden grid-cols-[1fr_auto_1fr] items-center gap-4 lg:grid">
//             {/* Left: Shop + Categories */}
//             <nav aria-label="Shop categories" className="flex items-center gap-6 overflow-x-auto no-scrollbar">
//               <Link href="/products" className={navTextClass(isShopActive)}>
//                 Shop
//               </Link>
//               {categories.slice(0, 4).map((cat) => {
//                 const catActive =
//                   pathname === '/products' &&
//                   (activeCategoryParam === cat.slug.toLowerCase() ||
//                     activeCategoryParam === cat._id.toLowerCase());
//                 return (
//                   <Link
//                     key={cat._id}
//                     href={`/products?category=${encodeURIComponent(cat.slug)}`}
//                     className={navTextClass(catActive)}
//                   >
//                     {cat.name}
//                   </Link>
//                 );
//               })}
//             </nav>

//             {/* Center: Logo */}
//             <Logo scrolled={scrolled} onClick={scrollTop} />

//             {/* Right: Story/Blog + Account + Cart */}
//             <div className="flex items-center justify-end gap-5">
//               <nav aria-label="Secondary" className="flex items-center gap-5">
//                 <Link
//                   href="/blog"
//                   className={navTextClass(pathname.startsWith('/blog'))}
//                 >
//                   Blog
//                 </Link>
//               </nav>

//               <div className="flex items-center gap-2.5">
//                 {user ? (
//                   <ProfileIcon user={user} onClick={closeMobile} />
//                 ) : (
//                   <Link
//                     href="/auth/login"
//                     className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium transition-colors duration-200 ${
//                       isLight
//                         ? 'border-white/40 text-white hover:bg-white/10'
//                         : 'border-ink/15 text-ink hover:border-saffron-500/60 hover:bg-saffron-50'
//                     }`}
//                   >
//                     <UserIcon size={14} />
//                     <span>Login</span>
//                   </Link>
//                 )}
//                 <CartIcon count={itemCount} light={isLight} onClick={closeMobile} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Mobile drawer */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={closeMobile}
//               className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm lg:hidden"
//             />
//             <motion.aside
//               role="dialog"
//               aria-modal="true"
//               aria-label="Menu"
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ type: 'spring', stiffness: 320, damping: 32 }}
//               className="fixed bottom-0 right-0 top-0 z-50 flex w-[86%] max-w-sm flex-col overflow-hidden bg-ivory shadow-premium lg:hidden"
//             >
//               <div className="flex items-center justify-between border-b border-gold-400/20 p-5">
//                 <div className="flex items-center gap-3">
//                   <Image src="/assets/logo.png" width={36} height={36} alt="" className="h-9 w-9 object-contain" />
//                   <span className="font-royal font-bold tracking-royal-sm text-ink">SHUDDHIK™</span>
//                 </div>
//                 <button
//                   ref={closeBtnRef}
//                   type="button"
//                   onClick={closeMobile}
//                   aria-label="Close menu"
//                   className="rounded-full p-2 hover:bg-gold-400/10"
//                 >
//                   <X size={20} className="text-ink" />
//                 </button>
//               </div>

//               <div className="flex-1 overflow-y-auto px-5 py-5">
//                 {user ? (
//                   <Link
//                     href="/profile"
//                     onClick={closeMobile}
//                     className="mb-5 flex items-center gap-3 rounded-2xl border border-gold-400/20 bg-gold-50 p-3"
//                   >
//                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 font-display text-sm text-ivory">
//                       {user.name?.charAt(0)?.toUpperCase() || <UserIcon size={16} />}
//                     </div>
//                     <div className="min-w-0">
//                       <p className="truncate font-serif text-sm text-ink">{user.name}</p>
//                       <p className="font-sans text-xs text-ink/50">View profile</p>
//                     </div>
//                   </Link>
//                 ) : (
//                   <Link
//                     href="/auth/login"
//                     onClick={closeMobile}
//                     className="mb-5 flex w-full items-center justify-center gap-2 rounded-full border border-saffron-500 py-2.5 font-sans text-sm font-medium text-saffron-600"
//                   >
//                     <UserIcon size={16} />
//                     <span>Login / Sign up</span>
//                   </Link>
//                 )}

//                 <p className="font-royal text-[10px] tracking-royal uppercase text-saffron-600">
//                   Shop
//                 </p>
//                 <nav aria-label="Mobile Shop" className="mt-2 flex flex-col divide-y divide-gold-400/15">
//                   <Link
//                     href="/products"
//                     onClick={closeMobile}
//                     className="flex items-center justify-between py-3.5 font-display text-lg text-ink hover:text-saffron-600"
//                   >
//                     <span>All Products</span>
//                     <ChevronRight size={16} className="text-ink/40" />
//                   </Link>
//                   {categories.map((cat) => (
//                     <Link
//                       key={cat._id}
//                       href={`/products?category=${encodeURIComponent(cat.slug)}`}
//                       onClick={closeMobile}
//                       className="flex items-center justify-between py-3.5 font-display text-lg text-ink hover:text-saffron-600"
//                     >
//                       <span>{cat.name}</span>
//                       <ChevronRight size={16} className="text-ink/40" />
//                     </Link>
//                   ))}
//                 </nav>

//                 <p className="mt-6 font-royal text-[10px] tracking-royal uppercase text-saffron-600">
//                   Explore
//                 </p>
//                 <nav aria-label="Mobile Explore" className="mt-2 flex flex-col divide-y divide-gold-400/15">
//                   {STORY_LINKS.map((l) => (
//                     <Link
//                       key={l.label}
//                       href={hrefFor(l)}
//                       onClick={(e) => handleNavigate(e, l)}
//                       className="flex items-baseline justify-between py-3.5 font-serif text-xl text-ink/85 hover:text-saffron-600"
//                     >
//                       <span>{l.label}</span>
//                       <span className="font-deva text-xs text-saffron-600/60">{l.hi}</span>
//                     </Link>
//                   ))}
//                 </nav>
//               </div>

//               <div className="border-t border-gold-400/20 p-5">
//                 <Link
//                   href="/products"
//                   onClick={closeMobile}
//                   className="flex w-full items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 py-3 font-sans text-sm font-semibold text-ivory shadow-gold"
//                 >
//                   Shop Now
//                 </Link>
//               </div>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

// export default function Header() {
//   return (
//     <Suspense fallback={null}>
//       <HeaderInner />
//     </Suspense>
//   );
// }

'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Menu,
  X,
  User as UserIcon,
  ShoppingBag,
  ChevronRight,
  ChevronDown,
  Search,
} from 'lucide-react';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { useCart } from '@/lib/cart-context';
import { fetchCategories } from '@/lib/catalog';
import type { Category } from '@/lib/types';
import SearchPanel from '../SearchPanel';

type NavLink = { label: string; hi: string; href: string; section?: string };
type HeaderUser = { name?: string } | null | undefined;

const OFFERS_HREF = '/offers'; // apna actual route yahan daal lena

const PHILOSOPHY_LINK: NavLink = {
  label: 'Our Philosophy',
  hi: 'दर्शन',
  href: '/',
  section: 'philosophy',
};

const STORY_LINKS: NavLink[] = [
  { label: 'Offers & Deals', hi: 'ऑफ़र', href: OFFERS_HREF },
  PHILOSOPHY_LINK,
  { label: 'Sacred Uses', hi: 'पवित्र उपयोग', href: '/', section: 'uses' },
  { label: 'Blog', hi: 'ब्लॉग', href: '/blog' },
];

const HEADER_HEIGHT = 76;

const hrefFor = (l: NavLink) => (l.section ? `${l.href}#${l.section}` : l.href);

/* ------------------------------------------------------------------ */
/* Small pieces                                                       */
/* ------------------------------------------------------------------ */

function ProfileIcon({ user, onClick }: { user: HeaderUser; onClick: () => void }) {
  const initial = user?.name?.charAt(0)?.toUpperCase();
  return (
    <Link
      href="/profile"
      aria-label="My profile"
      onClick={onClick}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 font-display text-sm text-ivory ring-2 ring-white/60 shadow-gold transition-all hover:scale-105 hover:shadow-glow focus-visible:outline-none focus-visible:ring-saffron-500"
    >
      {initial || <UserIcon size={16} />}
    </Link>
  );
}

function SearchButton({ light, onClick }: { light: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Search products"
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 ${
        light
          ? 'border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
          : 'border-ink/10 bg-white/70 text-ink hover:border-saffron-500/60 hover:bg-saffron-50'
      }`}
    >
      <Search size={17} />
    </button>
  );
}

function CartIcon({ count, light, onClick }: { count: number; light: boolean; onClick: () => void }) {
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
      onClick={onClick}
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 ${
        light
          ? 'border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
          : 'border-ink/10 bg-white/70 text-ink hover:border-saffron-500/60 hover:bg-saffron-50'
      }`}
    >
      <ShoppingBag size={17} />
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 px-1 font-sans text-[10px] font-semibold text-ivory shadow-sm"
        >
          {count > 9 ? '9+' : count}
        </motion.span>
      )}
    </Link>
  );
}

function Logo({ scrolled, onClick }: { scrolled: boolean; onClick: () => void }) {
  return (
    <Link
      href="/"
      aria-label="Shuddhik home"
      onClick={onClick}
      className="flex shrink-0 items-center justify-center"
    >
      <Image
        src="/assets/logo.png"
        width={56}
        height={56}
        alt="Shuddhik"
        priority
        className={`object-contain drop-shadow-sm transition-all duration-300 ${
          scrolled ? 'h-9 w-9' : 'h-10 w-10 lg:h-11 lg:w-11'
        }`}
      />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                             */
/* ------------------------------------------------------------------ */

function HeaderInner() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [isOnDark, setIsOnDark] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const pathname = usePathname() ?? '/';
  const searchParams = useSearchParams();
  const activeCategoryParam = searchParams?.get('category')?.toLowerCase() ?? '';
  const { user } = useAuth();
  const { itemCount } = useCart();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((cats) => {
        if (active) setCategories(cats);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 40);

      // Announcement bar dikh raha ho to uski height bhi probe me jodo
      const announceH =
        parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--announce-h')
        ) || 0;
      const probeY = announceH + HEADER_HEIGHT / 2;

      const sections = document.querySelectorAll<HTMLElement>('[data-header-theme]');
      let dark = false;
      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          dark = sections[i].dataset.headerTheme === 'dark';
          break;
        }
      }
      setIsOnDark(dark);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setShopOpen(false);
  }, [pathname, activeCategoryParam]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  // Shop dropdown: bahar click ya Escape pe band
  useEffect(() => {
    if (!shopOpen) return;
    const onDown = (e: MouseEvent) => {
      if (shopRef.current && !shopRef.current.contains(e.target as Node)) setShopOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShopOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [shopOpen]);

  const isLight = isOnDark && !scrolled;
  const closeMobile = () => setMobileOpen(false);
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNavigate = (e: React.MouseEvent, link: NavLink) => {
    setMobileOpen(false);
    if (link.section && pathname === link.href) {
      e.preventDefault();
      document.getElementById(link.section)?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `#${link.section}`);
    }
  };

  // Desktop nav link: animated underline + color change
  const navTextClass = (active: boolean) =>
    `group relative whitespace-nowrap py-1 font-sans text-sm font-medium transition-colors duration-200 ${
      active
        ? isLight
          ? 'text-saffron-300'
          : 'text-saffron-600'
        : isLight
          ? 'text-white/95 hover:text-saffron-300'
          : 'text-ink/80 hover:text-saffron-600'
    }`;

  const underline = (active: boolean) => (
    <span
      aria-hidden
      className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-saffron-500 to-gold-400 transition-transform duration-300 ${
        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
      }`}
    />
  );

  const isShopActive = pathname === '/products';
  const isOffersActive = pathname.startsWith(OFFERS_HREF);
  const isPhilosophyActive = false; // anchor link hai, active state nahi chahiye

  return (
    <>
      <header
        // top = announcement bar ki height (AnnouncementBar ye CSS variable set karta hai)
        style={{ top: 'var(--announce-h, 0px)' }}
        className={`fixed inset-x-0 z-50 px-3 transition-[top,padding] duration-300 sm:px-6 ${
          scrolled ? 'pt-2.5' : 'pt-2'
        }`}
      >
        <div
          className={`relative mx-auto border transition-all duration-300 ease-out ${
            scrolled
              ? 'max-w-6xl rounded-full border-gold-400/40 bg-ivory/85 px-4 py-1.5 shadow-[0_12px_40px_-14px_rgba(120,60,10,0.35)] backdrop-blur-xl sm:px-6'
              : 'max-w-7xl rounded-full border-transparent bg-transparent px-3 py-2 sm:px-6'
          }`}
        >
          {/* Soft gold hairline on top edge when scrolled */}
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent transition-opacity duration-300 ${
              scrolled ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Mobile / tablet compact bar */}
          <div className="flex items-center justify-between gap-2 lg:hidden">
            <Logo scrolled={scrolled} onClick={scrollTop} />

            <div className="flex items-center gap-1.5 sm:gap-2">
              <SearchButton light={isLight} onClick={() => setSearchOpen(true)} />
              <Link
                href="/products"
                className={`rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                  isLight
                    ? 'border-white/35 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                    : 'border-saffron-500/30 bg-saffron-50 text-saffron-600 hover:bg-saffron-100'
                }`}
              >
                Shop
              </Link>

              {user ? (
                <ProfileIcon user={user} onClick={closeMobile} />
              ) : (
                <Link
                  href="/auth/login"
                  aria-label="Login"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isLight
                      ? 'border-white/40 bg-white/10 text-white hover:bg-white/20'
                      : 'border-ink/10 bg-white/70 text-ink hover:border-saffron-500/60 hover:bg-saffron-50'
                  }`}
                >
                  <UserIcon size={16} />
                </Link>
              )}

              <CartIcon count={itemCount} light={isLight} onClick={closeMobile} />

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                  isLight ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-gold-400/15'
                }`}
              >
                <Menu size={20} />
              </button>
            </div>
          </div>

          {/* Desktop storefront bar */}
          <div className="hidden grid-cols-[1fr_auto_1fr] items-center gap-4 lg:grid">
            {/* Left: Shop dropdown + Philosophy + Offers */}
            <nav aria-label="Primary" className="flex items-center gap-7">
              {/* Shop dropdown */}
              <div
                ref={shopRef}
                className="relative"
                onMouseEnter={() => setShopOpen(true)}
                onMouseLeave={() => setShopOpen(false)}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={shopOpen}
                  onClick={() => setShopOpen((o) => !o)}
                  className={`${navTextClass(isShopActive)} flex items-center gap-1`}
                >
                  Shop
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${shopOpen ? 'rotate-180' : ''}`}
                  />
                  {underline(isShopActive || shopOpen)}
                </button>

                <AnimatePresence>
                  {shopOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full z-50 pt-4"
                    >
                      <div
                        role="menu"
                        className="max-h-[70vh] w-64 overflow-y-auto rounded-2xl border border-gold-400/30 bg-ivory/95 p-2 shadow-premium backdrop-blur-xl"
                      >
                        <Link
                          href="/products"
                          role="menuitem"
                          onClick={() => setShopOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-sans text-sm font-semibold transition-colors hover:bg-saffron-50 hover:text-saffron-600 ${
                            pathname === '/products' && !activeCategoryParam
                              ? 'bg-saffron-50 text-saffron-600'
                              : 'text-ink'
                          }`}
                        >
                          All Products
                          <ChevronRight size={14} className="text-ink/40" />
                        </Link>

                        <div className="my-1 h-px bg-gold-400/20" />

                        {categories.map((cat) => {
                          const catActive =
                            pathname === '/products' &&
                            (activeCategoryParam === cat.slug.toLowerCase() ||
                              activeCategoryParam === cat._id.toLowerCase());
                          return (
                            <Link
                              key={cat._id}
                              href={`/products?category=${encodeURIComponent(cat.slug)}`}
                              role="menuitem"
                              onClick={() => setShopOpen(false)}
                              className={`flex items-center justify-between rounded-xl px-3 py-2.5 font-sans text-sm transition-colors hover:bg-saffron-50 hover:text-saffron-600 ${
                                catActive
                                  ? 'bg-saffron-50 font-semibold text-saffron-600'
                                  : 'text-ink/80'
                              }`}
                            >
                              {cat.name}
                              <ChevronRight size={14} className="text-ink/30" />
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Our Philosophy */}
              <Link
                href={hrefFor(PHILOSOPHY_LINK)}
                onClick={(e) => handleNavigate(e, PHILOSOPHY_LINK)}
                className={navTextClass(isPhilosophyActive)}
              >
                Our Philosophy
                {underline(isPhilosophyActive)}
              </Link>

              {/* Offers & Deals */}
              <Link href={OFFERS_HREF} className={navTextClass(isOffersActive)}>
                Offers &amp; Deals
                {underline(isOffersActive)}
              </Link>
            </nav>

            {/* Center: Logo */}
            <Logo scrolled={scrolled} onClick={scrollTop} />

            {/* Right: Blog + Account + Cart */}
            <div className="flex items-center justify-end gap-6">
              <nav aria-label="Secondary" className="flex items-center gap-6">
                <Link href="/blog" className={navTextClass(pathname.startsWith('/blog'))}>
                  Blog
                  {underline(pathname.startsWith('/blog'))}
                </Link>
              </nav>

              <div className="flex items-center gap-2.5">
                <SearchButton light={isLight} onClick={() => setSearchOpen(true)} />
                {user ? (
                  <ProfileIcon user={user} onClick={closeMobile} />
                ) : (
                  <Link
                    href="/auth/login"
                    className="flex items-center gap-1.5 rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 px-4 py-1.5 font-sans text-xs font-semibold text-ivory shadow-gold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-2"
                  >
                    <UserIcon size={14} />
                    <span>Login</span>
                  </Link>
                )}
                <CartIcon count={itemCount} light={isLight} onClick={closeMobile} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search panel (header ke bahar, kyunki blur wale pill ke andar fixed galat position leta hai) */}
      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobile}
              className="fixed inset-0 z-[70] bg-ink/45 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed bottom-0 right-0 top-0 z-[80] flex w-[86%] max-w-sm flex-col overflow-hidden rounded-l-3xl bg-ivory shadow-premium lg:hidden"
            >
              {/* Drawer header */}
              <div className="relative flex items-center justify-between border-b border-gold-400/25 bg-gradient-to-br from-saffron-50 via-ivory to-ivory p-5">
                <div className="flex items-center gap-3">
                  <Image
                    src="/assets/logo.png"
                    width={36}
                    height={36}
                    alt=""
                    className="h-10 w-10 object-contain"
                  />
                  <div className="leading-tight">
                    <p className="font-royal font-bold tracking-royal-sm text-ink">SHUDDHIK™</p>
                    <p lang="hi" className="font-deva text-xs text-saffron-600">
                      श्रद्धा से सफाई
                    </p>
                  </div>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeMobile}
                  aria-label="Close menu"
                  className="rounded-full border border-gold-400/30 bg-white/70 p-2 transition-colors hover:bg-gold-400/15"
                >
                  <X size={18} className="text-ink" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                {user ? (
                  <Link
                    href="/profile"
                    onClick={closeMobile}
                    className="mb-6 flex items-center gap-3 rounded-2xl border border-gold-400/25 bg-gold-50 p-3 transition-colors hover:bg-gold-100/60"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 font-display text-sm text-ivory">
                      {user.name?.charAt(0)?.toUpperCase() || <UserIcon size={16} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-sm text-ink">{user.name}</p>
                      <p className="font-sans text-xs text-ink/50">View profile</p>
                    </div>
                    <ChevronRight size={16} className="text-ink/40" />
                  </Link>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={closeMobile}
                    className="mb-6 flex w-full items-center justify-center gap-2 rounded-full border border-saffron-500 py-2.5 font-sans text-sm font-medium text-saffron-600 transition-colors hover:bg-saffron-50"
                  >
                    <UserIcon size={16} />
                    <span>Login / Sign up</span>
                  </Link>
                )}

                <p className="font-sans text-xs font-semibold text-saffron-600">Shop</p>
                <nav
                  aria-label="Mobile Shop"
                  className="mt-1 flex flex-col divide-y divide-gold-400/15"
                >
                  <Link
                    href="/products"
                    onClick={closeMobile}
                    className="group flex items-center justify-between py-3.5 font-display text-lg text-ink transition-colors hover:text-saffron-600"
                  >
                    <span className="transition-transform group-hover:translate-x-1">
                      All Products
                    </span>
                    <ChevronRight size={16} className="text-ink/40" />
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat._id}
                      href={`/products?category=${encodeURIComponent(cat.slug)}`}
                      onClick={closeMobile}
                      className="group flex items-center justify-between py-3.5 font-display text-lg text-ink transition-colors hover:text-saffron-600"
                    >
                      <span className="transition-transform group-hover:translate-x-1">
                        {cat.name}
                      </span>
                      <ChevronRight size={16} className="text-ink/40" />
                    </Link>
                  ))}
                </nav>

                <p className="mt-7 font-sans text-xs font-semibold text-saffron-600">Explore</p>
                <nav
                  aria-label="Mobile Explore"
                  className="mt-1 flex flex-col divide-y divide-gold-400/15"
                >
                  {STORY_LINKS.map((l) => (
                    <Link
                      key={l.label}
                      href={hrefFor(l)}
                      onClick={(e) => handleNavigate(e, l)}
                      className="group flex items-baseline justify-between py-3.5 font-serif text-xl text-ink/85 transition-colors hover:text-saffron-600"
                    >
                      <span className="transition-transform group-hover:translate-x-1">
                        {l.label}
                      </span>
                      <span lang="hi" className="font-deva text-xs text-saffron-600/60">
                        {l.hi}
                      </span>
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="border-t border-gold-400/25 bg-ivory p-5">
                <Link
                  href="/products"
                  onClick={closeMobile}
                  className="flex w-full items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 py-3 font-sans text-sm font-semibold text-ivory shadow-gold transition-shadow hover:shadow-glow"
                >
                  Shop now
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Header() {
  return (
    <Suspense fallback={null}>
      <HeaderInner />
    </Suspense>
  );
}