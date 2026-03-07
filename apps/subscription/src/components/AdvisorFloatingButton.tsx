"use client";

/**
 * Bouton flottant "Besoin d'aide ?" avec avatar conseiller.
 * Affiché en bas-à-droite sur desktop, en bannière pleine largeur sur mobile.
 */
export default function AdvisorFloatingButton() {
  return (
    <>
      {/* ── Mobile: Banner pleine largeur ── */}
      <button
        type="button"
        className="lg:hidden w-full bg-primary hover:bg-primary-hover text-text-inverse px-4 py-3 flex items-center gap-3 transition-all duration-200 cursor-pointer"
      >
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-full bg-[var(--color-on-primary-overlay)] flex items-center justify-center text-[14px] font-bold">
            A
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-success border-2 border-primary rounded-full" />
        </div>
        <div className="text-left">
          <p className="text-[13px] font-bold leading-tight">
            Besoin d&apos;aide ?
          </p>
          <p className="text-[11px] opacity-75 mt-0.5">
            Anthony vous répond au plus vite
          </p>
        </div>
      </button>

      {/* ── Desktop: Floating pill ── */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-50">
        <button type="button" className="group flex items-center gap-3.5 bg-surface-card hover:bg-surface-secondary text-text-primary pl-3 pr-5 py-3 rounded-full shadow-elevated border border-border/60 hover:border-primary/30 transition-all duration-300 hover:shadow-glow btn-expressive">
          <div className="relative">
            <div className="w-11 h-11 rounded-full bg-primary-light flex items-center justify-center text-primary text-[15px] font-bold">
              A
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-surface-card rounded-full" />
          </div>
          <div className="text-left">
            <p className="text-[13px] font-bold leading-tight group-hover:text-primary transition-colors">
              Besoin d&apos;aide ?
            </p>
            <p className="text-[12px] text-text-secondary mt-0.5">
              Anthony vous répond au plus vite
            </p>
          </div>
        </button>
      </div>
    </>
  );
}
