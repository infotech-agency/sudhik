import { api } from './api';
import type { Category, Product } from './types';

export interface CategoryGroup {
  category: Category;
  products: Product[];
}

export interface StorefrontCatalog {
  categories: Category[];
  products: Product[];
  groups: CategoryGroup[];
  uncategorized: Product[];
}

const DEFAULT_PAGE_LIMIT = 50;
const MAX_PAGES_GUARD = 25;

/**
 * Check if a category is visible to storefront customers.
 */
export function isCategoryVisible(category: Category): boolean {
  return category.isActive !== false && category.isVisible !== false;
}

/**
 * Check if a product is visible to storefront customers.
 */
export function isProductVisible(product: Product): boolean {
  return product.isActive !== false;
}

/**
 * Fetch all visible categories from the backend.
 */
export async function fetchCategories(): Promise<Category[]> {
  const data = await api.get<Category[]>('/api/products/categories/all');
  if (!Array.isArray(data)) return [];
  return data.filter(isCategoryVisible);
}

/**
 * Fetch all visible products across all pagination pages.
 * Uses server-side category filtering when categoryId is provided.
 */
export async function fetchAllProducts(options: {
  categoryId?: string;
  limitPerPage?: number;
} = {}): Promise<Product[]> {
  const limit = Math.min(100, Math.max(1, options.limitPerPage ?? DEFAULT_PAGE_LIMIT));
  const collected: Product[] = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= MAX_PAGES_GUARD) {
    const envelope = await api.getEnvelope<Product[]>('/api/products', {
      page,
      limit,
      ...(options.categoryId ? { category: options.categoryId } : {}),
    });

    const items = Array.isArray(envelope.data) ? envelope.data : [];
    collected.push(...items.filter(isProductVisible));

    if (envelope.pagination && typeof envelope.pagination.pages === 'number') {
      totalPages = Math.max(1, envelope.pagination.pages);
    } else if (items.length < limit) {
      break;
    } else {
      totalPages = page + 1;
    }

    page += 1;
  }

  return collected;
}

/**
 * Extract category ID, slug, or name from a product's category field
 * (supports populated Category objects as well as string ID/slug references).
 */
export function getProductCategoryRef(product: Product): {
  id?: string;
  slug?: string;
  name?: string;
} {
  const cat = product.category;
  if (!cat) return {};
  if (typeof cat === 'string') {
    const trimmed = cat.trim();
    return trimmed ? { id: trimmed, slug: trimmed.toLowerCase() } : {};
  }
  if (typeof cat === 'object') {
    return {
      id: cat._id ? String(cat._id) : undefined,
      slug: cat.slug ? cat.slug.toLowerCase() : undefined,
      name: cat.name ? cat.name.trim() : undefined,
    };
  }
  return {};
}

/**
 * Match a product to its Category from the backend categories list.
 */
export function matchProductToCategory(
  product: Product,
  categories: Category[]
): Category | null {
  const ref = getProductCategoryRef(product);
  if (!ref.id && !ref.slug && !ref.name) return null;

  return (
    categories.find((c) => {
      if (ref.id && (c._id === ref.id || c.slug.toLowerCase() === ref.id.toLowerCase())) {
        return true;
      }
      if (ref.slug && c.slug.toLowerCase() === ref.slug) {
        return true;
      }
      if (ref.name && c.name.trim().toLowerCase() === ref.name.toLowerCase()) {
        return true;
      }
      return false;
    }) ?? null
  );
}

/**
 * Resolve a URL ?category= parameter (slug or ID) to a backend Category.
 */
export function resolveCategoryParam(
  param: string | null | undefined,
  categories: Category[]
): Category | null {
  if (!param) return null;
  const normalized = param.trim().toLowerCase();
  if (!normalized || normalized === 'all') return null;

  return (
    categories.find(
      (c) => c.slug.toLowerCase() === normalized || c._id.toLowerCase() === normalized
    ) ?? null
  );
}

/**
 * Group products under their backend categories.
 */
export function groupProductsByCategory(
  products: Product[],
  categories: Category[]
): { groups: CategoryGroup[]; uncategorized: Product[] } {
  const bucketMap = new Map<string, Product[]>();
  for (const cat of categories) {
    bucketMap.set(cat._id, []);
  }

  const uncategorized: Product[] = [];

  for (const product of products) {
    const matched = matchProductToCategory(product, categories);
    if (matched) {
      bucketMap.get(matched._id)?.push(product);
    } else {
      uncategorized.push(product);
    }
  }

  const groups: CategoryGroup[] = categories
    .map((category) => ({
      category,
      products: bucketMap.get(category._id) ?? [],
    }))
    .filter((group) => group.products.length > 0);

  return { groups, uncategorized };
}

/**
 * Fetch full storefront catalog (categories + all paginated products + grouped).
 */
export async function fetchStorefrontCatalog(): Promise<StorefrontCatalog> {
  const [categories, products] = await Promise.all([
    fetchCategories(),
    fetchAllProducts(),
  ]);
  const { groups, uncategorized } = groupProductsByCategory(products, categories);
  return { categories, products, groups, uncategorized };
}
