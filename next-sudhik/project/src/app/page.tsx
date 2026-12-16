import Hero from '@/components/sections/Hero';
import HomeCatalog from '@/components/sections/HomeCatalog';
import WhyShuddhik from '@/components/sections/WhyShuddhik';
import Philosophy from '@/components/sections/Philosophy';
import PurityPromise from '@/components/sections/PurityPromise';
import dynamicNext from 'next/dynamic';
import { fetchStorefrontCatalog, type StorefrontCatalog } from '@/lib/catalog';

// Defer below-the-fold story & informational sections
const SacredUses = dynamicNext(() => import('@/components/sections/SacredUses'));
const Ingredients = dynamicNext(() => import('@/components/sections/Ingredients'));
const HowToUse = dynamicNext(() => import('@/components/sections/HowToUse'));
const Voices = dynamicNext(() => import('@/components/sections/Voices'), { ssr: false });
const ShortsReels = dynamicNext(() => import('@/components/sections/ShortsReels'), { ssr: false });
const CTA = dynamicNext(() => import('@/components/sections/CTA'));

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let catalog: StorefrontCatalog | null = null;
  let initialError = false;

  try {
    catalog = await fetchStorefrontCatalog();
  } catch {
    initialError = true;
  }

  return (
    <>
      <Hero />
      <HomeCatalog initialCatalog={catalog} initialError={initialError} />

      {/* Brand story & informational sections below the shopping flow */}
      <Philosophy />
      <WhyShuddhik />
      <PurityPromise />
      <SacredUses />
      <Ingredients />
      <HowToUse />
      <Voices />
      <ShortsReels />
      <CTA />
    </>
  );
}
