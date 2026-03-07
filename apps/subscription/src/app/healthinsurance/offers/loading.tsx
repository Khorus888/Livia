/* ── Skeleton shimmer while the offers page JS loads ── */
export default function OffersLoading() {
  const shimmer =
    "animate-pulse rounded-[var(--radius-card)] bg-surface-card";

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* Navbar placeholder */}
      <div className="h-14 bg-surface-card border-b border-border" />

      <div className="flex-1 w-full max-w-[960px] mx-auto px-5 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* OfferAutoChoice skeleton */}
        <div className={`${shimmer} h-64`} />

        {/* OffersShow — 3 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((num) => (
            <div key={`offer-card-${num}`} className={`${shimmer} h-80`} />
          ))}
        </div>

        {/* OffersTable skeleton */}
        <div className={`${shimmer} h-72`} />
      </div>
    </div>
  );
}
