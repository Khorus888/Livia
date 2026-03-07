/* ── Skeleton shimmer while the signature page JS loads ── */
export default function SignatureLoading() {
  const shimmer =
    "animate-pulse rounded-[var(--radius-card)] bg-surface-card";

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* Navbar placeholder */}
      <div className="h-14 bg-surface-card border-b border-border" />

      <div className="flex-1 w-full max-w-[640px] mx-auto px-5 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Heading */}
        <div className="space-y-3">
          <div className={`${shimmer} h-8 w-3/4`} />
          <div className={`${shimmer} h-4 w-1/2`} />
        </div>

        {/* Document viewer skeleton */}
        <div className="flex gap-4">
          {/* Sidebar */}
          <div className="hidden sm:flex flex-col gap-3 w-48">
            {[1, 2, 3, 4].map((num) => (
              <div key={`sidebar-${num}`} className={`${shimmer} h-12`} />
            ))}
          </div>
          {/* Content area */}
          <div className={`${shimmer} flex-1 h-80`} />
        </div>

        {/* Checkboxes */}
        <div className="space-y-3">
          {[1, 2, 3].map((num) => (
            <div key={`checkbox-${num}`} className={`${shimmer} h-12`} />
          ))}
        </div>

        {/* CTA button */}
        <div className={`${shimmer} h-14 rounded-full`} />
      </div>
    </div>
  );
}
