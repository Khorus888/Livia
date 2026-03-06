"use client";

import { OfferSlug } from "@/lib/offersData";

interface GemIconProps {
  slug: OfferSlug;
  /** Taille en pixels (width & height du SVG) */
  size?: number;
  className?: string;
}

/* ── Palette de couleurs par gemme (même forme, couleurs différentes) ── */
const gemColors: Record<OfferSlug, { f1: string; f2: string; f3: string; f4: string; f5: string; f6: string; delay: string }> = {
  rubis: {
    f1: "#FF8FA3", // haut gauche — clair
    f2: "#FFB3C1", // haut centre — très clair
    f3: "#FF4D6D", // haut droite — moyen
    f4: "#C9184A", // bas gauche — foncé
    f5: "#A01A58", // bas centre — très foncé
    f6: "#800F2F", // bas droite — le plus foncé
    delay: "0s",
  },
  emeraude: {
    f1: "#86EFAC", // haut gauche
    f2: "#BBF7D0", // haut centre
    f3: "#4ADE80", // haut droite
    f4: "#16A34A", // bas gauche
    f5: "#15803D", // bas centre
    f6: "#14532D", // bas droite
    delay: "1s",
  },
  saphir: {
    f1: "#93C5FD", // haut gauche
    f2: "#BFDBFE", // haut centre
    f3: "#60A5FA", // haut droite
    f4: "#2563EB", // bas gauche
    f5: "#1D4ED8", // bas centre
    f6: "#1E3A8A", // bas droite
    delay: "2s",
  },
};

function GemSVG({ size, slug }: { size: number; slug: OfferSlug }) {
  const c = gemColors[slug];
  const id = `gem-${slug}-${size}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <polygon points="30,20 70,20 90,40 50,90 10,40" />
        </clipPath>
        <linearGradient id={`${id}-shimmer`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="45%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.8)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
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

export default function GemIcon({ slug, size = 40, className = "" }: GemIconProps) {
  return (
    <span
      className={`shrink-0 flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <GemSVG size={size} slug={slug} />
    </span>
  );
}
