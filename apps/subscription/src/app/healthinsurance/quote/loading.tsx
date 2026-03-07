/* ── Skeleton shimmer while the quote page JS loads ── */
export default function QuoteLoading() {
  const shimmer =
    "animate-pulse rounded-[var(--radius-card)] bg-surface-card";

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* Navbar placeholder */}
      <div className="h-14 bg-surface-card border-b border-border" />

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left column */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-[620px] px-5 sm:px-6 py-8 sm:py-12 lg:py-14 space-y-6">
            {/* Title */}
            <div className="space-y-3">
              <div className={`${shimmer} h-9 w-3/4`} />
              <div className={`${shimmer} h-4 w-2/3`} />
            </div>

            {/* Offer header */}
            <div className="flex items-center justify-between">
              <div className={`${shimmer} h-7 w-40`} />
              <div className={`${shimmer} h-4 w-28`} />
            </div>

            {/* Quote rows */}
            <div className="space-y-0">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={`quote-row-${num}`}
                  className="flex items-center justify-between py-4 border-b border-border/30"
                >
                  <div className={`${shimmer} h-4 w-24`} />
                  <div className={`${shimmer} h-4 w-32`} />
                </div>
              ))}
            </div>

            {/* Total card */}
            <div className={`${shimmer} h-32 shadow-card`} />

            {/* CTA button */}
            <div className={`${shimmer} h-14 rounded-full`} />

            {/* Email link */}
            <div className="flex justify-center">
              <div className={`${shimmer} h-4 w-48`} />
            </div>
          </div>
        </div>

        {/* Right column (desktop) */}
        <div className="hidden lg:flex w-[400px] xl:w-[440px] border-l border-border/40 flex-col px-8 xl:px-10 pt-12 pb-12 space-y-8">
          <div className={`${shimmer} h-20`} />
          <div className={`${shimmer} h-28`} />
          <div className={`${shimmer} h-28`} />
          <div className={`${shimmer} h-64`} />
        </div>
      </div>
    </div>
  );
}
