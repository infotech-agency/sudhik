// app/offers/page.tsx
import Link from "next/link";
import { fetchAllProducts, fetchCategories } from "@/lib/catalog";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

const normalize = (v?: string) => (v ?? "").trim().toLowerCase();

// Product ke fields alag ho sakte hain, isliye yahan ek jagah adjust karo
function getCardData(p: Product) {
  const x = p as any;
  const price = Number(x.price ?? x.salePrice ?? 0);
  const mrp = Number(x.mrp ?? x.comparePrice ?? x.originalPrice ?? 0);
  const image =
    x.images?.[0]?.url ?? x.images?.[0] ?? x.image ?? x.thumbnail ?? null;
  const savePct =
    mrp > price && price > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;
  return {
    id: x._id ?? x.id ?? x.slug,
    name: x.name ?? x.title ?? "Bundle",
    slug: x.slug ?? x._id,
    price,
    mrp,
    image,
    savePct,
  };
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default async function OffersPage() {
  let products: Product[] = [];
  let hasError = false;
  let notFound = false;

  try {
    const categories = await fetchCategories();
    const bundles = categories.find(
      (c) => normalize(c.slug) === "bundles" || normalize(c.name) === "bundles",
    );

    if (bundles) {
      products = await fetchAllProducts({ categoryId: bundles._id });
    } else {
      notFound = true;
    }
  } catch {
    hasError = true;
  }

  return (
    <main className="min-h-screen bg-ivory pt-24 pb-20">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 text-center">
        <span className="inline-block rounded-full border border-amber-700/30 bg-amber-700/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
          Bundles &amp; Combos
        </span>
        <h1 className="mt-5 text-4xl font-bold leading-tight text-neutral-900 sm:text-5xl">
          Better Together.
          <span className="block text-amber-800">Combos that save more.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-neutral-600 sm:text-lg">
          Hand-picked combos, ek hi price mein. Zyada value, kam kharcha.
        </p>
      </section>

      {/* Content */}
      <section className="mx-auto mt-12 max-w-6xl px-4">
        {hasError ? (
          <StateBox
            title="Kuch gadbad ho gayi"
            text="Offers load nahi ho paaye. Thodi der baad dobara try karo."
          />
        ) : notFound || products.length === 0 ? (
          <StateBox
            title="Naye combos jaldi aa rahe hain"
            text="Abhi koi bundle available nahi hai. Tab tak baaki products dekh lo."
            cta
          />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {products.map((p) => {
              const d = getCardData(p);
              return (
                <Link
                  key={d.id}
                  href={`/products/${d.slug}`}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-square overflow-hidden bg-neutral-100">
                    {d.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={d.image}
                        alt={d.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-neutral-400">
                        No image
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-neutral-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      Combo
                    </span>
                    {d.savePct > 0 && (
                      <span className="absolute right-3 top-3 rounded-full bg-amber-600 px-3 py-1 text-[11px] font-bold text-white">
                        {d.savePct}% OFF
                      </span>
                    )}
                  </div>

                  <div className="p-4">
                    <h2 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-neutral-900 sm:text-base">
                      {d.name}
                    </h2>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-lg font-bold text-neutral-900">
                        {inr(d.price)}
                      </span>
                      {d.mrp > d.price && (
                        <span className="text-sm text-neutral-400 line-through">
                          {inr(d.mrp)}
                        </span>
                      )}
                    </div>
                    {d.mrp > d.price && (
                      <p className="mt-1 text-xs font-medium text-emerald-700">
                        Aap bachate ho {inr(d.mrp - d.price)}
                      </p>
                    )}
                    <span className="mt-4 block rounded-full bg-neutral-900 py-2.5 text-center text-sm font-semibold text-white transition group-hover:bg-amber-800">
                      Combo dekho
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

function StateBox({
  title,
  text,
  cta,
}: {
  title: string;
  text: string;
  cta?: boolean;
}) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-dashed border-neutral-300 bg-white/60 px-6 py-14 text-center">
      <h2 className="text-xl font-semibold text-neutral-900">{title}</h2>
      <p className="mt-2 text-sm text-neutral-600">{text}</p>
      {cta && (
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-800"
        >
          Saare products dekho
        </Link>
      )}
    </div>
  );
}
