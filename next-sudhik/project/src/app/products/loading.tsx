export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-ivory pt-20 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:py-10">
        <div className="mb-6 h-8 w-44 animate-pulse rounded-lg bg-sand/70" />
        <div className="mb-8 flex gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-9 w-28 animate-pulse rounded-full bg-sand/60" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-gold-400/15 bg-white p-3"
            >
              <div className="aspect-square w-full animate-pulse rounded-xl bg-sand/50" />
              <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-sand/60" />
              <div className="mt-2 h-5 w-1/3 animate-pulse rounded bg-sand/60" />
              <div className="mt-3 h-10 w-full animate-pulse rounded-full bg-sand/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
