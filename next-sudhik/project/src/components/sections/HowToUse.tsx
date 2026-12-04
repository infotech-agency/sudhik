

// 'use client';
// import { useRef } from 'react';
// import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
// import SectionHeading from '@/components/ui/SectionHeading';
// import { getIcon } from '@/components/ui/iconMap';
// import { howToSteps } from '@/data/content';

// // A node counts as "reached" once it is in the upper ~55% of the screen
// const NODE_VIEWPORT = { once: false, margin: '0px 0px -45% 0px' } as const;
// const LIT_GLOW = 'shadow-[0_0_24px_6px_rgba(255,166,64,0.45)]';

// export default function HowToUse() {
//   const listRef = useRef<HTMLDivElement>(null);
//   const reduce = useReducedMotion();

//   // The gold thread fills as you read down the steps
//   const { scrollYProgress } = useScroll({
//     target: listRef,
//     offset: ['start 70%', 'end 60%'],
//   });
//   const spring = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
//   const fill = reduce ? scrollYProgress : spring;

//   return (
//     <section
//       id="how-to-use"
//       className="relative py-24 sm:py-32 bg-gradient-to-b from-sand/40 to-ivory overflow-hidden scroll-mt-24"
//     >
//       <div className="absolute inset-0 bg-gold-radial opacity-40 pointer-events-none" />
//       <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
//         <SectionHeading
//           eyebrow="The Ritual"
//           hindiTitle="विधि"
//           title={
//             <>
//               Six Steps of <span className="text-saffron-gradient">Seva</span>
//             </>
//           }
//           subtitle="Cleaning a sacred space is a ritual, not a chore. Follow it slowly, with shraddha."
//         />

//         <div ref={listRef} className="relative mt-16 pb-14">
//           {/* the thread: dim track + gold fill that follows your scroll */}
//           <div
//             aria-hidden
//             className="absolute bottom-12 left-5 top-0 w-[2px] -translate-x-1/2 bg-gold-400/25 md:left-1/2"
//           >
//             <motion.div
//               style={{ scaleY: fill }}
//               className="absolute inset-0 origin-top bg-gradient-to-b from-saffron-500 via-gold-400 to-maroon-500"
//             />
//           </div>

//           <ol className="relative list-none">
//             {howToSteps.map((s, i) => {
//               const Icon = getIcon(s.icon);
//               const left = i % 2 === 0; // even steps sit left of the thread on desktop

//               const pointer = left
//                 ? '-left-2 border-b border-l md:left-auto md:-right-2 md:border-b-0 md:border-l-0 md:border-r md:border-t'
//                 : '-left-2 border-b border-l';

//               return (
//                 <li
//                   key={s.step}
//                   className="relative mb-8 pl-14 md:mb-0 md:-mt-12 md:grid md:grid-cols-2 md:pl-0 md:first:mt-0"
//                 >
//                   {/* numbered node – unlit until the thread reaches it */}
//                   <div className="absolute left-5 top-8 z-10 h-12 w-12 -translate-x-1/2 md:left-1/2">
//                     <div className="flex h-full w-full items-center justify-center rounded-full border border-gold-400/40 bg-white font-royal text-xl font-bold text-gold-400/70">
//                       {s.step}
//                     </div>
//                     <motion.div
//                       aria-hidden
//                       initial={{ opacity: 0, scale: 0.6 }}
//                       whileInView={{ opacity: 1, scale: 1 }}
//                       viewport={NODE_VIEWPORT}
//                       transition={{ type: 'spring', stiffness: 260, damping: 18 }}
//                       className={`absolute inset-0 flex items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-maroon-500 font-royal text-xl font-bold text-ivory ${LIT_GLOW}`}
//                     >
//                       {s.step}
//                     </motion.div>
//                   </div>

//                   <div className={left ? 'md:col-start-1 md:pr-12' : 'md:col-start-2 md:pl-12'}>
//                     <motion.div
//                       initial={{ opacity: 0, x: left ? -32 : 32 }}
//                       whileInView={{ opacity: 1, x: 0 }}
//                       viewport={{ once: true, margin: '-60px' }}
//                       transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//                       className="group relative rounded-3xl border border-gold-400/15 bg-white p-7 lg:p-8 lift hover:border-gold-400/40 hover:shadow-premium"
//                     >
//                       {/* small arrow pointing at the thread */}
//                       <span
//                         aria-hidden
//                         className={`absolute top-12 h-4 w-4 rotate-45 border-gold-400/15 bg-white transition-colors duration-500 group-hover:border-gold-400/40 ${pointer}`}
//                       />

//                       <div className="flex items-center gap-4">
//                         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-50 transition-transform duration-500 group-hover:scale-110">
//                           <Icon size={22} className="text-saffron-500" strokeWidth={1.5} />
//                         </div>
//                         <h3 className="font-display text-2xl font-bold text-ink">{s.title}</h3>
//                       </div>
//                       <p className="mt-4 font-serif text-lg font-medium leading-relaxed text-black sm:text-xl">
//                         {s.description}
//                       </p>
//                     </motion.div>
//                   </div>
//                 </li>
//               );
//             })}
//           </ol>

//           {/* end of the ritual – the final diya lights when the thread arrives */}
//           <div aria-hidden className="absolute bottom-0 left-5 h-12 w-12 -translate-x-1/2 md:left-1/2">
//             <div className="flex h-full w-full items-center justify-center rounded-full border border-gold-400/40 bg-white text-xl opacity-60">
//               🪔
//             </div>
//             <motion.div
//               initial={{ opacity: 0, scale: 0.6 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={NODE_VIEWPORT}
//               transition={{ type: 'spring', stiffness: 260, damping: 18 }}
//               className={`absolute inset-0 flex items-center justify-center rounded-full border border-gold-400/60 bg-ivory text-xl ${LIT_GLOW}`}
//             >
//               🪔
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const PRODUCT_GUIDES = [
  {
    id: 'kitchen-cleaner',
    name: 'Kitchen Cleaner',
    hindi: 'रसोई की सफाई',
    steps: [
      {
        title: 'Prepare the area',
        description: 'Move food and utensils away. Let hot surfaces cool before cleaning.',
      },
      {
        title: 'Apply as directed',
        description: 'Use on kitchen surfaces listed on the bottle. Follow the label for application and contact time.',
      },
      {
        title: 'Wipe clean',
        description: 'Wipe away loosened grease and grime. Follow the label for any rinsing needed on food-contact surfaces.',
      },
    ],
  },
  {
    id: 'home-fragrance',
    name: 'Home Fragrance',
    hindi: 'घर की सुगंध',
    steps: [
      {
        title: 'Choose a room',
        description: 'Use it to freshen a living room, bedroom or another indoor space.',
      },
      {
        title: 'Mist into the air',
        description: 'Follow the spray directions on the bottle. Keep the mist away from your face, food and open flames.',
      },
      {
        title: 'Let the scent settle',
        description: 'Give the fragrance time to spread through the room before deciding whether to spray again.',
      },
    ],
  },
  {
    id: 'attar',
    name: 'Attar',
    hindi: 'इत्र',
    steps: [
      {
        title: 'Check the label',
        description: 'Follow the bottle directions for where and how to apply the attar.',
      },
      {
        title: 'Test on a hidden spot',
        description: 'Before applying to clothes, test a small amount on an inside seam and check for marks.',
      },
      {
        title: 'Apply a little',
        description: 'If the fabric test is clear, apply a small amount to the garment as directed.',
      },
    ],
  },
  {
    id: 'temple-tiles-cleaner',
    name: 'Temple Tiles Cleaner',
    hindi: 'मंदिर की टाइलों की सफाई',
    steps: [
      {
        title: 'Clear loose dust',
        description: 'Move puja items aside and remove loose dust from the tiled area.',
      },
      {
        title: 'Clean the tiles',
        description: 'Check that your tile finish is listed on the bottle. Apply the cleaner as directed.',
      },
      {
        title: 'Finish as directed',
        description: 'Follow the label for wiping or rinsing, then let the tiles dry before putting items back.',
      },
    ],
  },
  {
    id: 'temple-surface-cleaner',
    name: 'Temple & Sacred Surface Cleaner',
    hindi: 'पूजा स्थल की सफाई',
    steps: [
      {
        title: 'Clear the mandir surface',
        description: 'Extinguish diyas and incense, let the area cool and move loose puja items aside.',
      },
      {
        title: 'Check the surface',
        description: 'Use only on materials listed on the bottle. Follow the label to clean diya soot and incense residue.',
      },
      {
        title: 'Wipe and let dry',
        description: 'Finish cleaning as directed and let the surface dry before returning puja items.',
      },
    ],
  },
  {
    id: 'temple-fragrance',
    name: 'Temple Fragrance',
    hindi: 'पूजा स्थल की सुगंध',
    steps: [
      {
        title: 'Choose your puja space',
        description: 'Use the fragrance in your mandir or puja room as directed on the bottle.',
      },
      {
        title: 'Mist into the air',
        description: 'Spray away from idols, offerings, lit diyas and burning incense.',
      },
      {
        title: 'Let the fragrance settle',
        description: 'Allow the scent to spread through the puja space before spraying again.',
      },
    ],
  },
];

export default function HowToUse() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const guide = PRODUCT_GUIDES[activeIndex];

  return (
    <section
      id="how-to-use"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-sand/40 to-ivory py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gold-radial opacity-30"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How to Use"
          hindiTitle="इस्तेमाल की विधि"
          title={
            <>
              How to Use Your{' '}
              <span className="text-maroon-700">Shuddhik Products</span>
            </>
          }
          subtitle="Choose a product to view its guide."
        />

        <div
          role="group"
          aria-label="Choose a Shuddhik product"
          className="mx-auto mt-7 grid max-w-4xl grid-cols-2 gap-2 sm:mt-9 sm:grid-cols-3"
        >
          {PRODUCT_GUIDES.map(({ id, name }, index) => {
            const selected = index === activeIndex;

            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                aria-controls="shuddhik-product-guide"
                onClick={() => setActiveIndex(index)}
                className={`min-h-12 rounded-xl border px-3 py-2.5 font-display text-sm font-bold leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700 sm:text-base ${
                  selected
                    ? 'border-maroon-700 bg-maroon-700 text-ivory'
                    : 'border-gold-400/35 bg-white/80 text-maroon-700 hover:bg-gold-50'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        <div
          id="shuddhik-product-guide"
          aria-labelledby="shuddhik-guide-title"
          className="mt-6 rounded-2xl border border-gold-400/25 bg-white/80 px-4 py-5 sm:mt-8 sm:rounded-3xl sm:p-7"
        >
          <motion.div
            key={guide.id}
            initial={reduceMotion ? false : { opacity: 0.65, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
          >
            <div className="border-b border-gold-400/25 pb-4">
              <h3
                id="shuddhik-guide-title"
                aria-live="polite"
                className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl"
              >
                {guide.name}
              </h3>
              <p lang="hi" className="mt-1 font-deva text-base text-maroon-700">
                {guide.hindi}
              </p>
            </div>

            <ol className="mt-4 grid gap-2.5 md:grid-cols-3 md:gap-4">
              {guide.steps.map(({ title, description }, index) => (
                <li
                  key={title}
                  className="flex items-start gap-3 rounded-xl border border-gold-400/20 bg-[#fffaf2] p-4"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-maroon-700 font-royal text-sm font-bold text-ivory"
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display text-lg font-bold leading-snug text-ink">
                      {title}
                    </h4>
                    <p className="mt-1 font-serif text-base leading-relaxed text-ink/85">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}