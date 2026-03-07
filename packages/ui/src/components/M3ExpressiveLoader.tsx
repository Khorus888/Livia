"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

/* ══════════════════════════════════════════════
   M3 Expressive Loading Indicator — "Spin & Morph"

   The blob does a FULL 360° spin on each cycle.
   During the fast part of the spin it morphs into
   the next shape. It decelerates elastically when
   it reaches upright (0°), pauses briefly, then
   BOOM — launches into another spin.

   Sequence: heart → star → shield → star → (loop)

   Livia palette:
   - Container: surface-container
   - Blob: primary (near-black)
   ══════════════════════════════════════════════ */

const SHAPES = [
  {
    name: "heart",
    // Optically centered at (50,50) — shifted +3 Y for visual balance
    d: "M50,74 C50,74 26,60 26,46 C26,38 32,32 40,32 C44,32 48,35 50,40 C52,35 56,32 60,32 C68,32 74,38 74,46 C74,60 50,74 50,74 Z",
  },
  {
    name: "star",
    // Soft 8-point burst — rounded tips via Q curves, centered at (50,50)
    d: "M45,37 Q50,24 55,37 Q68,32 63,45 Q76,50 63,55 Q68,68 55,63 Q50,76 45,63 Q32,68 37,55 Q24,50 37,45 Q32,32 45,37 Z",
  },
  {
    name: "shield",
    // Centered at (50,50) — Y range 26–74, X range 30–70
    d: "M30,30 C30,28 34,26 50,26 C66,26 70,28 70,30 L70,48 C70,60 60,70 50,74 C40,70 30,60 30,48 Z",
  },
  {
    name: "star",
    // Same soft 8-point star between shield → heart
    d: "M45,37 Q50,24 55,37 Q68,32 63,45 Q76,50 63,55 Q68,68 55,63 Q50,76 45,63 Q32,68 37,55 Q24,50 37,45 Q32,32 45,37 Z",
  },
];

/* ── Scale pulse per shape ── */
const SCALES = [1, 1.08, 0.95, 1.08];

interface M3ExpressiveLoaderProps {
  size?: number;
  progress?: number;
  onDone?: () => void;
  title?: string;
  subtitle?: string;
}

export default function M3ExpressiveLoader({
  size = 80,
  progress: externalProgress,
  onDone,
  title = "Analyse de vos réponses...",
  subtitle = "Nous trouvons la meilleure offre pour votre profil",
}: M3ExpressiveLoaderProps) {
  const [shapeIdx, setShapeIdx] = useState(0);
  const [internalProgress, setInternalProgress] = useState(0);
  const progress = externalProgress ?? internalProgress;

  /* ── Viewport guard refs ── */
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false });

  /* ── Cumulative rotation target (360° per cycle) ── */
  const cycleRef = useRef(0);
  const controls = useAnimation();
  const cancelledRef = useRef(false);
  const pauseTimerRef = useRef<NodeJS.Timeout>();

  /* ── Spin-morph cycle loop ── */
  const runCycle = useCallback(async () => {
    if (cancelledRef.current) return;

    // Advance to next shape
    setShapeIdx((prev) => (prev + 1) % SHAPES.length);

    // Add 360° to cumulative rotation
    cycleRef.current += 1;
    const nextRotation = cycleRef.current * 360;

    // Animate the spin — spring gives elastic deceleration at top
    await controls.start({
      rotate: nextRotation,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 12,
        mass: 0.6,
        restDelta: 0.5,
        restSpeed: 2,
      },
    });

    if (cancelledRef.current) return;

    // Brief pause then loop — setTimeout instead of recursive await prevents stack buildup
    pauseTimerRef.current = setTimeout(() => {
      if (!cancelledRef.current) runCycle();
    }, 120);
  }, [controls]);

  useEffect(() => {
    if (!isInView) {
      cancelledRef.current = true;
      return;
    }

    cancelledRef.current = false;
    const timeout = setTimeout(() => runCycle(), 200);
    return () => {
      cancelledRef.current = true;
      clearTimeout(timeout);
      clearTimeout(pauseTimerRef.current);
    };
  }, [runCycle, isInView]);

  /* ── Auto-progress if no external progress ── */
  useEffect(() => {
    if (externalProgress !== undefined) return;
    const interval = setInterval(() => {
      setInternalProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onDone?.(), 300);
          return 100;
        }
        const step = prev < 60 ? 1.2 : prev < 85 ? 0.8 : 0.4;
        return Math.min(prev + step, 100);
      });
    }, 60);
    return () => clearInterval(interval);
  }, [externalProgress, onDone]);

  const shape = SHAPES[shapeIdx];

  return (
    <div className="flex flex-col items-center justify-center gap-6" ref={containerRef}>
      {/* ── Circular container ── */}
      <motion.div
        className="relative flex items-center justify-center rounded-full overflow-hidden"
        style={{
          width: size,
          height: size,
          background: "var(--color-surface-container)",
        }}
        /* Subtle container breathing — only animate when in view */
        animate={isInView ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={{
          duration: 2.4,
          repeat: isInView ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        {/* Spinning + morphing blob */}
        <motion.svg
          viewBox="0 0 100 100"
          width={size}
          height={size}
          className="absolute inset-0"
          animate={controls}
          style={{ transformOrigin: "50% 50%" }}
        >
          <motion.path
            d={shape.d}
            fill="var(--color-primary)"
            animate={{
              d: shape.d,
              scale: SCALES[shapeIdx],
            }}
            transition={{
              /* Shape morph — elastic so it wobbles into place */
              d: {
                type: "spring",
                stiffness: 90,
                damping: 5,
                mass: 0.5,
                restDelta: 0.3,
              },
              scale: {
                type: "spring",
                stiffness: 150,
                damping: 8,
                mass: 0.4,
              },
            }}
            style={{ transformOrigin: "50px 50px" }}
          />
        </motion.svg>
      </motion.div>

      {/* ── Text ── */}
      <div className="text-center">
        <p className="type-headline text-text-primary">{title}</p>
        <p className="text-[14px] text-text-tertiary mt-2">{subtitle}</p>
      </div>

      {/* ── Progress bar ── */}
      <div className="w-full max-w-[300px]">
        <div className="h-2.5 bg-surface-container rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full relative overflow-hidden"
            style={{ background: "var(--color-primary)" }}
            animate={{ width: `${progress}%` }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              mass: 0.5,
            }}
          >
            {/* Shimmer — only animate when in view */}
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, var(--color-shimmer-lo) 50%, transparent 100%)",
                width: "40%",
              }}
              animate={isInView ? { x: ["-100%", "350%"] } : { x: "-100%" }}
              transition={{
                duration: 1.4,
                repeat: isInView ? Infinity : 0,
                ease: "linear",
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
