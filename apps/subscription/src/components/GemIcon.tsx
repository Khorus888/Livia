"use client";

import React, { useMemo } from "react";
import { OfferSlug } from "@/lib/offersData";

interface GemIconProps {
  slug: OfferSlug;
  /** Taille en pixels (width & height du SVG) */
  size?: number;
  className?: string;
}

/* ── CSS-variable key mapping per gem ── */
const facetVarKeys: Record<OfferSlug, { f1: string; f2: string; f3: string; f4: string; f5: string; f6: string; delay: string }> = {
  rubis: {
    f1: "--gem-rubis-f1",
    f2: "--gem-rubis-f2",
    f3: "--gem-rubis-f3",
    f4: "--gem-rubis-f4",
    f5: "--gem-rubis-f5",
    f6: "--gem-rubis-f6",
    delay: "0s",
  },
  emeraude: {
    f1: "--gem-emeraude-f1",
    f2: "--gem-emeraude-f2",
    f3: "--gem-emeraude-f3",
    f4: "--gem-emeraude-f4",
    f5: "--gem-emeraude-f5",
    f6: "--gem-emeraude-f6",
    delay: "1s",
  },
  saphir: {
    f1: "--gem-saphir-f1",
    f2: "--gem-saphir-f2",
    f3: "--gem-saphir-f3",
    f4: "--gem-saphir-f4",
    f5: "--gem-saphir-f5",
    f6: "--gem-saphir-f6",
    delay: "2s",
  },
};

/** Read facet colors from CSS variables */
function useGemFacets(slug: OfferSlug) {
  return useMemo(() => {
    if (typeof window === "undefined") return null;
    const style = getComputedStyle(document.documentElement);
    const v = (key: string) => style.getPropertyValue(key).trim();
    const keys = facetVarKeys[slug];
    return {
      f1: v(keys.f1),
      f2: v(keys.f2),
      f3: v(keys.f3),
      f4: v(keys.f4),
      f5: v(keys.f5),
      f6: v(keys.f6),
      delay: keys.delay,
      shimmerStart: v("--gem-shimmer-start"),
      shimmerEnd: v("--gem-shimmer-end"),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);
}

function GemSVG({ size, slug }: { size: number; slug: OfferSlug }) {
  const c = useGemFacets(slug);
  const id = `gem-${slug}-${size}`;

  // SSR fallback
  if (!c) return null;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <polygon points="30,20 70,20 90,40 50,90 10,40" />
        </clipPath>
        <linearGradient id={`${id}-shimmer`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.shimmerStart} />
          <stop offset="45%" stopColor={c.shimmerStart} />
          <stop offset="50%" stopColor={c.shimmerEnd} />
          <stop offset="55%" stopColor={c.shimmerStart} />
          <stop offset="100%" stopColor={c.shimmerStart} />
        </linearGradient>
      </defs>
      <style>
        {`
          .${id}-anim {
            animation: ${id}-shine 6s ${c.delay} infinite;
          }
          @keyframes ${id}-shine {
            0% { transform: translate(-100%, -100%); }
            15% { transform: translate(100%, 100%); }
            100% { transform: translate(100%, 100%); }
          }
        `}
      </style>
      <g>
        <polygon points="10,40 30,20 40,40" fill={c.f1} />
        <polygon points="30,20 70,20 60,40 40,40" fill={c.f2} />
        <polygon points="70,20 90,40 60,40" fill={c.f3} />
        <polygon points="10,40 40,40 50,90" fill={c.f4} />
        <polygon points="40,40 60,40 50,90" fill={c.f5} />
        <polygon points="90,40 60,40 50,90" fill={c.f6} />
      </g>
      <g clipPath={`url(#${id}-clip)`}>
        <rect className={`${id}-anim`} x="0" y="0" width="100" height="100" fill={`url(#${id}-shimmer)`} />
      </g>
    </svg>
  );
}

const GemIcon = React.memo(function GemIcon({ slug, size = 40, className = "" }: GemIconProps) {
  return (
    <span
      className={`shrink-0 flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <GemSVG size={size} slug={slug} />
    </span>
  );
});

export default GemIcon;
