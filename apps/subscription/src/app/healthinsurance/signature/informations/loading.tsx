/* ── Skeleton shimmer while the informations page JS loads ── */
export default function InformationsLoading() {
  const shimmer =
    "animate-pulse rounded-[var(--radius-card)] bg-surface-card";

  return (
    <div className="min-h-screen bg-surface-low flex flex-col">
      {/* Navbar placeholder */}
      <div className="h-14 bg-surface-card border-b border-border" />

      <div className="flex-1 w-full max-w-[640px] mx-auto px-5 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Heading */}
        <div className="space-y-3">
          <div className={`${shimmer} h-8 w-2/3`} />
          <div className={`${shimmer} h-4 w-1/2`} />
        </div>

        {/* Form fields */}
        <div className="space-y-5">
          {/* Two columns — Prénom / Nom */}
          <div className="grid grid-cols-2 gap-4">
            <div className={`${shimmer} h-14`} />
            <div className={`${shimmer} h-14`} />
          </div>
          {/* Date of birth */}
          <div className={`${shimmer} h-14`} />
          {/* Address */}
          <div className={`${shimmer} h-14`} />
          {/* City / Postal */}
          <div className="grid grid-cols-2 gap-4">
            <div className={`${shimmer} h-14`} />
            <div className={`${shimmer} h-14`} />
          </div>
          {/* IBAN */}
          <div className={`${shimmer} h-14`} />
        </div>

        {/* CTA button */}
        <div className={`${shimmer} h-14 rounded-full`} />
      </div>
    </div>
  );
}
