

// "use client";
// import { useCallback, useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";

// // Apni banner image ki asli width x height yaha daalo
// const BANNER_W = 1920;
// const BANNER_H = 800;

// const BANNERS = [
//   { src: "/hero-slider/1.png", alt: "Shuddhik banner 1" },
 
//   { src: "/hero-slider/2.png", alt: "Shuddhik banner 2" },
//   { src: "/hero-slider/3.png", alt: "Shuddhik banner 3" },
//   { src: "/hero-slider/4.png", alt: "Shuddhik banner 3" },
//   { src: "/hero-slider/5.png", alt: "Shuddhik banner 3" },
// ];
// const MOBILE_BANNERS = [
//    { src: "/mobile/banner1.png", alt: "Shuddhik banner 1" },
//    { src: "/mobile/banner2.png", alt: "Shuddhik banner 1" },
//    { src: "/mobile/banner3.png", alt: "Shuddhik banner 1" },
//    { src: "/mobile/banner4.png", alt: "Shuddhik banner 1" },
// ]

// const AUTO_SLIDE_MS = 2000;

// export default function Hero() {
//   const [index, setIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const total = BANNERS.length;

//   const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
//   const prev = useCallback(
//     () => setIndex((i) => (i - 1 + total) % total),
//     [total]
//   );

//   // Auto slide: index badalte hi timer naye sire se shuru hota hai
//   useEffect(() => {
//     if (paused || total < 2) return;
//     const t = setTimeout(next, AUTO_SLIDE_MS);
//     return () => clearTimeout(t);
//   }, [index, paused, next, total]);

//   return (
//     <section
//       data-header-theme="light"
//       className="relative w-full pt-[calc(36px+4rem)] sm:pt-[calc(36px+4.5rem)] bg-white"
//       // sirf mouse pe pause, touch pe nahi
//       onPointerEnter={(e) => {
//         if (e.pointerType === "mouse") setPaused(true);
//       }}
//       onPointerLeave={(e) => {
//         if (e.pointerType === "mouse") setPaused(false);
//       }}
//     >
//       <div className="relative w-full overflow-hidden">
//         <Link href="/products" className="block w-full" aria-label="Shop products">
//           <div
//             className="flex transition-transform duration-700 ease-in-out"
//             style={{ transform: `translateX(-${index * 100}%)` }}
//           >
//             {BANNERS.map((b, i) => (
//               <div key={b.src} className="w-full shrink-0">
//                 <Image
//                   src={b.src}
//                   alt={b.alt}
//                   width={BANNER_W}
//                   height={BANNER_H}
//                   sizes="100vw"
//                   priority={i === 0}
//                   className="block w-full h-auto"
//                 />
//               </div>
//             ))}
//           </div>
//         </Link>

//         {total > 1 && (
//           <>
//             <button
//               type="button"
//               onClick={prev}
//               aria-label="Previous banner"
//               className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition"
//             >
//               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M15 18l-6-6 6-6" />
//               </svg>
//             </button>

//             <button
//               type="button"
//               onClick={next}
//               aria-label="Next banner"
//               className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition"
//             >
//               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M9 18l6-6-6-6" />
//               </svg>
//             </button>

//             <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
//               {BANNERS.map((_, i) => (
//                 <button
//                   key={i}
//                   type="button"
//                   onClick={() => setIndex(i)}
//                   aria-label={`Go to banner ${i + 1}`}
//                   className={`h-2 sm:h-2.5 rounded-full transition-all ${
//                     i === index ? "w-5 sm:w-6 bg-white" : "w-2 sm:w-2.5 bg-white/60"
//                   }`}
//                 />
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//     </section>
//   );
// }

"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Desktop banner ki asli width x height
const BANNER_W = 1920;
const BANNER_H = 800;

// Mobile banner ki asli width x height (apni image ke hisaab se badlo)
const MOBILE_W = 800;
const MOBILE_H = 1000;
// Mobile banner ki asli width x height (apni image ke hisaab se badlo)
const BANNERS = [
    { src: "/hero-slider/6.png", alt: "Shuddhik banner 1" },
  { src: "/hero-slider/1.png", alt: "Shuddhik banner 1" },
  { src: "/hero-slider/2.png", alt: "Shuddhik banner 2" },
  { src: "/hero-slider/3.png", alt: "Shuddhik banner 3" },
  { src: "/hero-slider/4.png", alt: "Shuddhik banner 4" },
  { src: "/hero-slider/5.png", alt: "Shuddhik banner 5" },
  
];

const MOBILE_BANNERS = [
  { src: "/mobile/banner1.png", alt: "Shuddhik mobile banner 1" },
  { src: "/mobile/banner5.png", alt: "Shuddhik mobile banner 1" },
  { src: "/mobile/banner2.png", alt: "Shuddhik mobile banner 2" },
  { src: "/mobile/banner3.png", alt: "Shuddhik mobile banner 3" },
  { src: "/mobile/banner4.png", alt: "Shuddhik mobile banner 4" },
    { src: "/mobile/banner6.png", alt: "Shuddhik mobile banner 4" },
];

const AUTO_SLIDE_MS = 2000;
const SWIPE_THRESHOLD = 50;

// Tailwind ka md breakpoint = 768px
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

export default function Hero() {
  const isMobile = useIsMobile();
  const banners = isMobile ? MOBILE_BANNERS : BANNERS;
  const imgW = isMobile ? MOBILE_W : BANNER_W;
  const imgH = isMobile ? MOBILE_H : BANNER_H;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const total = banners.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + total) % total),
    [total]
  );

  // Mobile/desktop switch hone par index reset
  useEffect(() => {
    setIndex(0);
  }, [isMobile]);

  // Auto slide: index badalte hi timer naye sire se shuru hota hai
  useEffect(() => {
    if (paused || total < 2) return;
    const t = setTimeout(next, AUTO_SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, paused, next, total]);

  // Swipe handlers (mobile)
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff < 0) next();
      else prev();
    }
    setTouchStartX(null);
  };

  return (
    <section
      data-header-theme="light"
      className="relative w-full pt-[calc(36px+4rem)] sm:pt-[calc(36px+4.5rem)] bg-white"
      // sirf mouse pe pause, touch pe nahi
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setPaused(false);
      }}
    >
      <div
        className="relative w-full overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <Link href="/products" className="block w-full" aria-label="Shop products">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {banners.map((b, i) => (
              <div key={b.src} className="w-full shrink-0">
                <Image
                  src={b.src}
                  alt={b.alt}
                  width={imgW}
                  height={imgH}
                  sizes="100vw"
                  priority={i === 0}
                  className="block w-full h-auto"
                />
              </div>
            ))}
          </div>
        </Link>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous banner"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next banner"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-sm transition"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
              {banners.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to banner ${i + 1}`}
                  className={`h-2 sm:h-2.5 rounded-full transition-all ${
                    i === index ? "w-5 sm:w-6 bg-white" : "w-2 sm:w-2.5 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}