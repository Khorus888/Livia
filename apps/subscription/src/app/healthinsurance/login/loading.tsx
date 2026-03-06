/* ── Skeleton shimmer while the login page JS loads ── */
export default function LoginLoading() {
  const shimmer =
    "animate-pulse rounded-[var(--radius-card)] bg-surface-card";

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* Navbar placeholder */}
      <div className="h-14 bg-surface-card border-b border-border" />

      <div className="flex-1 flex justify-center">
        <div className="w-full max-w-[480px] px-5 sm:px-6 py-8 sm:py-12 space-y-8">
          {/* Title */}
          <div className="space-y-3">
            <div className={`${shimmer} h-8 w-2/3`} />
            <div className={`${shimmer} h-4 w-1/2`} />
          </div>

          {/* Method toggle */}
          <div className={`${shimmer} h-12 rounded-full`} />

          {/* Input field */}
          <div className={`${shimmer} h-14`} />

          {/* CTA button */}
          <div className={`${shimmer} h-14 rounded-full`} />
        </div>
      </div>
    </div>
  );
}
