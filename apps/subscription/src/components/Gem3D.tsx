"use client";

import React, { useMemo, useRef } from "react";
import { OfferSlug } from "@/lib/offersData";
import { motion, useInView } from "framer-motion";

interface Gem3DProps {
  slug: OfferSlug;
  size?: number;
  className?: string;
  /** Enable hover scale+glow on desktop */
  interactive?: boolean;
}

/* ── CSS-variable mapping per slug ── */
const gemVarKeys: Record<
  OfferSlug,
  {
    main: string;
    light: string;
    dark: string;
    mid: string;
    glow: string;
    glowHover: string;
    specular: string;
    gradFrom: string;
    gradTo: string;
  }
> = {
  rubis: {
    main: "--gem-rubis-main",
    light: "--gem-rubis-light",
    dark: "--gem-rubis-dark",
    mid: "--gem-rubis-mid",
    glow: "--gem-rubis-glow",
    glowHover: "--gem-rubis-glow-hover",
    specular: "--gem-specular",
    gradFrom: "--gem-rubis-grad-from",
    gradTo: "--gem-rubis-grad-to",
  },
  emeraude: {
    main: "--gem-emeraude-main",
    light: "--gem-emeraude-light",
    dark: "--gem-emeraude-dark",
    mid: "--gem-emeraude-mid",
    glow: "--gem-emeraude-glow",
    glowHover: "--gem-emeraude-glow-hover",
    specular: "--gem-specular",
    gradFrom: "--gem-emeraude-grad-from",
    gradTo: "--gem-emeraude-grad-to",
  },
  saphir: {
    main: "--gem-saphir-main",
    light: "--gem-saphir-light",
    dark: "--gem-saphir-dark",
    mid: "--gem-saphir-mid",
    glow: "--gem-saphir-glow",
    glowHover: "--gem-saphir-glow-hover",
    specular: "--gem-specular",
    gradFrom: "--gem-saphir-grad-from",
    gradTo: "--gem-saphir-grad-to",
  },
};

/** Read a batch of CSS custom properties at once */
function useGemColors(slug: OfferSlug) {
  return useMemo(() => {
    if (typeof window === "undefined") return null;
    const style = getComputedStyle(document.documentElement);
    const v = (key: string) => style.getPropertyValue(key).trim();
    const keys = gemVarKeys[slug];
    return {
      main: v(keys.main),
      light: v(keys.light),
      dark: v(keys.dark),
      mid: v(keys.mid),
      glow: v(keys.glow),
      glowHover: v(keys.glowHover),
      specular: v(keys.specular),
      gradFrom: v(keys.gradFrom),
      gradTo: v(keys.gradTo),
      glossStart: v("--gem-gloss-start"),
      glossMid: v("--gem-gloss-mid"),
      glossEnd: v("--gem-gloss-end"),
      strokeHi: v("--gem-stroke-hi"),
      strokeMid: v("--gem-stroke-mid"),
      strokeLo: v("--gem-stroke-lo"),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);
}

/* ── Float animation (3.5s loop, gentle Y oscillation) ── */
const floatVariants = {
  initial: {
    y: 0,
    rotate: 0,
  },
  animate: {
    y: [0, -5, 0],
    rotate: [0, 0.8, 0],
    transition: {
      duration: 3.5,
      ease: "easeInOut" as const,
      repeat: Infinity,
    },
  },
};

const Gem3D = React.memo(function Gem3D({
  slug,
  size = 80,
  className = "",
  interactive = false,
}: Gem3DProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });
  const t = useGemColors(slug);
  const s = size;
  const uid = `g3d-${slug}-${size}`;

  // SSR fallback — render nothing (gems are decorative)
  if (!t) return <span className={className} style={{ width: s, height: s }} />;

  return (
    <motion.span
      ref={ref}
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: s, height: s }}
      variants={floatVariants}
      animate={isInView ? "animate" : "initial"}
      whileHover={interactive ? { scale: 1.08 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {/* ── Glow ── */}
      <span
        className="absolute inset-0 rounded-full blur-lg opacity-40 transition-opacity duration-300 group-hover:opacity-65"
        style={{
          background: `radial-gradient(circle, ${t.glow} 0%, transparent 65%)`,
          transform: "scale(1.2) translateY(12%)",
        }}
      />

      {/* ── SVG Gem ── */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        width={s}
        height={s}
        className="relative z-10"
        style={{ filter: `drop-shadow(0 4px 10px ${t.glow})` }}
        aria-hidden="true"
        role="img"
      >
        <defs>
          <linearGradient id={`${uid}-top`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={t.gradFrom} />
            <stop offset="100%" stopColor={t.gradTo} />
          </linearGradient>
          <linearGradient id={`${uid}-left`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={t.mid} />
            <stop offset="100%" stopColor={t.dark} />
          </linearGradient>
          <linearGradient id={`${uid}-center`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={t.main} />
            <stop offset="100%" stopColor={t.dark} />
          </linearGradient>
          <linearGradient id={`${uid}-right`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={t.light} />
            <stop offset="100%" stopColor={t.mid} />
          </linearGradient>
          <linearGradient id={`${uid}-spec`} x1="30%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor={t.specular} />
            <stop offset="40%" stopColor={t.strokeMid} />
            <stop offset="100%" stopColor={t.glossEnd} />
          </linearGradient>
          <radialGradient id={`${uid}-glass`} cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor={t.glossStart} />
            <stop offset="100%" stopColor={t.glossEnd} />
          </radialGradient>
          <linearGradient id={`${uid}-shimmer`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={t.glossEnd} />
            <stop offset="45%" stopColor={t.glossEnd} />
            <stop offset="50%" stopColor={t.glossMid} />
            <stop offset="55%" stopColor={t.glossEnd} />
            <stop offset="100%" stopColor={t.glossEnd} />
          </linearGradient>
          <clipPath id={`${uid}-clip`}>
            {slug === "rubis" ? (
              <path d="M18,14 L82,14 Q88,14 88,22 L88,48 Q88,68 50,90 Q12,68 12,48 L12,22 Q12,14 18,14 Z" />
            ) : (
              <polygon points="30,18 70,18 92,40 50,92 8,40" />
            )}
          </clipPath>
        </defs>

        <style>
          {`
            @keyframes ${uid}-sweep {
              0% { transform: translate(-120%, -120%); }
              18% { transform: translate(120%, 120%); }
              100% { transform: translate(120%, 120%); }
            }
            .${uid}-shimmer-rect {
              animation: ${uid}-sweep 5s 0.5s infinite;
            }
          `}
        </style>

        {slug === "rubis" ? (
          <>
            <g>
              <path d="M18,14 L82,14 Q88,14 88,22 L12,22 Q12,14 18,14 Z" fill={t.gradFrom} opacity="0.9" />
              <path d="M12,22 L50,22 L50,52 L12,48 Z" fill={`url(#${uid}-left)`} />
              <path d="M50,22 L88,22 L88,48 L50,52 Z" fill={`url(#${uid}-right)`} />
              <path d="M12,48 L50,52 L50,90 Q30,75 12,48 Z" fill={`url(#${uid}-center)`} />
              <path d="M88,48 L50,52 L50,90 Q70,75 88,48 Z" fill={t.mid} />
            </g>
            <g stroke={t.strokeHi} strokeWidth="0.8" fill="none">
              <line x1="50" y1="22" x2="50" y2="90" />
              <line x1="12" y1="48" x2="88" y2="48" />
              <line x1="12" y1="22" x2="88" y2="22" />
            </g>
            <path d="M18,14 L82,14 Q88,14 88,22 L12,22 Q12,14 18,14 Z" fill={`url(#${uid}-spec)`} opacity="0.8" />
            <path d="M12,22 L50,22 L50,52 L12,48 Z" fill={`url(#${uid}-glass)`} opacity="0.5" />
            <g clipPath={`url(#${uid}-clip)`}>
              <rect className={`${uid}-shimmer-rect`} x="0" y="0" width="100" height="100" fill={`url(#${uid}-shimmer)`} />
            </g>
            <path
              d="M18,14 L82,14 Q88,14 88,22 L88,48 Q88,68 50,90 Q12,68 12,48 L12,22 Q12,14 18,14 Z"
              fill="none" stroke={t.strokeMid} strokeWidth="1.2" strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <g>
              <polygon points="8,40 30,18 42,40" fill={`url(#${uid}-top)`} />
              <polygon points="30,18 70,18 58,40 42,40" fill={t.gradFrom} opacity="0.9" />
              <polygon points="70,18 92,40 58,40" fill={`url(#${uid}-right)`} />
              <polygon points="8,40 42,40 50,92" fill={`url(#${uid}-left)`} />
              <polygon points="42,40 58,40 50,92" fill={`url(#${uid}-center)`} />
              <polygon points="92,40 58,40 50,92" fill={t.mid} />
            </g>
            <g stroke={t.strokeHi} strokeWidth="0.8" fill="none">
              <line x1="30" y1="18" x2="42" y2="40" />
              <line x1="70" y1="18" x2="58" y2="40" />
              <line x1="42" y1="40" x2="50" y2="92" />
              <line x1="58" y1="40" x2="50" y2="92" />
              <line x1="42" y1="40" x2="58" y2="40" />
            </g>
            <polygon points="8,40 30,18 42,40" fill={`url(#${uid}-spec)`} opacity="0.8" />
            <polygon points="30,18 70,18 58,40 42,40" fill={`url(#${uid}-glass)`} opacity="0.6" />
            <g clipPath={`url(#${uid}-clip)`}>
              <rect className={`${uid}-shimmer-rect`} x="0" y="0" width="100" height="100" fill={`url(#${uid}-shimmer)`} />
            </g>
            <polygon points="30,18 70,18 92,40 50,92 8,40" fill="none" stroke={t.strokeLo} strokeWidth="1.2" strokeLinejoin="round" />
          </>
        )}
      </svg>
    </motion.span>
  );
});

export default Gem3D;
