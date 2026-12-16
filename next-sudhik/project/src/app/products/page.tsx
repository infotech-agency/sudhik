// import { Suspense } from 'react';
// import {
//   fetchAllProducts,
//   fetchCategories,
//   resolveCategoryParam,
// } from '@/lib/catalog';
// import type { Category, Product } from '@/lib/types';
// import ShopCatalogClient from '@/components/product/ShopCatalogClient';

// export const dynamic = 'force-dynamic';

// interface ProductsPageProps {
//   searchParams?: { category?: string };
// }

// export default async function ProductsPage({ searchParams }: ProductsPageProps) {
//   const categoryParam = searchParams?.category?.trim() || null;

//   let categories: Category[] = [];
//   let products: Product[] = [];
//   let initialCategorySlug: string | null = null;
//   let initialUnknownCategory = false;
//   let initialError = false;

//   try {
//     categories = await fetchCategories();

//     if (categoryParam && categoryParam.toLowerCase() !== 'all') {
//       const matched = resolveCategoryParam(categoryParam, categories);
//       if (matched) {
//         initialCategorySlug = matched.slug;
//         products = await fetchAllProducts({ categoryId: matched._id });
//       } else {
//         initialCategorySlug = categoryParam;
//         initialUnknownCategory = true;
//         products = [];
//       }
//     } else {
//       products = await fetchAllProducts();
//     }
//   } catch {
//     initialError = true;
//   }

//   return (
//     <Suspense fallback={<div className="min-h-screen bg-ivory pt-24" />}>
//       <ShopCatalogClient
//         initialCategories={categories}
//         initialProducts={products}
//         initialCategorySlug={initialCategorySlug}
//         initialUnknownCategory={initialUnknownCategory}
//         initialError={initialError}
//       />
//     </Suspense>
//   );
// }

import { Suspense } from 'react';
import {
  fetchAllProducts,
  fetchCategories,
  resolveCategoryParam,
} from '@/lib/catalog';
import type { Category, Product } from '@/lib/types';
import ShopCatalogClient from '@/components/product/ShopCatalogClient';

export const dynamic = 'force-dynamic';

interface ProductsPageProps {
  searchParams?: { category?: string };
}

// In keywords wali categories/products sabse neeche dikhenge
const BOTTOM_KEYWORDS = ['offer', 'bundle', 'combo'];

const hasBottomKeyword = (...values: unknown[]) => {
  const text = values
    .filter((v): v is string => typeof v === 'string')
    .join(' ')
    .toLowerCase();
  return BOTTOM_KEYWORDS.some((k) => text.includes(k));
};

const isBottomCategory = (cat?: Partial<Category> | null) =>
  !!cat && hasBottomKeyword(cat.name, cat.slug);

// Kisi bhi shape (string id / object / array) se category refs nikalta hai
const collectCategoryRefs = (product: Product) => {
  const p = product as unknown as Record<string, unknown>;
  const raw = [
    p.category,
    p.categoryId,
    p.categories,
    p.categoryIds,
    p.categorySlug,
    p.categoryName,
  ].flat();

  const ids: string[] = [];
  const texts: string[] = [];

  for (const item of raw) {
    if (!item) continue;
    if (typeof item === 'string') {
      ids.push(item);
      texts.push(item);
    } else if (typeof item === 'object') {
      const o = item as { _id?: unknown; id?: unknown; name?: unknown; slug?: unknown };
      if (o._id) ids.push(String(o._id));
      if (o.id) ids.push(String(o.id));
      if (typeof o.name === 'string') texts.push(o.name);
      if (typeof o.slug === 'string') texts.push(o.slug);
    }
  }

  return { ids, texts };
};

function sortOffersAndBundlesLast(
  products: Product[],
  categories: Category[]
): Product[] {
  const bottomIds = new Set(
    categories.filter((c) => isBottomCategory(c)).map((c) => String(c._id))
  );

  const isBottomProduct = (product: Product) => {
    const p = product as unknown as Record<string, unknown>;
    const { ids, texts } = collectCategoryRefs(product);

    return (
      ids.some((id) => bottomIds.has(id)) ||
      hasBottomKeyword(...texts) ||
      hasBottomKeyword(p.name, p.slug, p.title)
    );
  };

  const normal: Product[] = [];
  const bottom: Product[] = [];
  for (const product of products) {
    (isBottomProduct(product) ? bottom : normal).push(product);
  }
  return [...normal, ...bottom];
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const categoryParam = searchParams?.category?.trim() || null;

  let categories: Category[] = [];
  let products: Product[] = [];
  let initialCategorySlug: string | null = null;
  let initialUnknownCategory = false;
  let initialError = false;

  try {
    categories = await fetchCategories();

    if (categoryParam && categoryParam.toLowerCase() !== 'all') {
      const matched = resolveCategoryParam(categoryParam, categories);
      if (matched) {
        initialCategorySlug = matched.slug;
        products = await fetchAllProducts({ categoryId: matched._id });
      } else {
        initialCategorySlug = categoryParam;
        initialUnknownCategory = true;
        products = [];
      }
    } else {
      // Default "All" view: single products upar, offers/bundles neeche
      products = sortOffersAndBundlesLast(await fetchAllProducts(), categories);
    }
  } catch {
    initialError = true;
  }

  const sortedCategories = [
    ...categories.filter((c) => !isBottomCategory(c)),
    ...categories.filter((c) => isBottomCategory(c)),
  ];

  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory pt-24" />}>
      <ShopCatalogClient
        initialCategories={sortedCategories}
        initialProducts={products}
        initialCategorySlug={initialCategorySlug}
        initialUnknownCategory={initialUnknownCategory}
        initialError={initialError}
      />
    </Suspense>
  );
}