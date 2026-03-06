"use client";

import { usePathname } from "next/navigation";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useOnboardingStore } from "@/store/useOnboardingStore";
import { getProgress } from "@/lib/tunnelSteps";

/* ── Persist progress in sessionStorage so it keeps its level ── */
const STORAGE_KEY = "livia-progress";

function getStoredProgress(): number {
  if (typeof window === "undefined") return 0;
  const val = sessionStorage.getItem(STORAGE_KEY);
  return val ? parseFloat(val) : 0;
}

function storeProgress(val: number) {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(STORAGE_KEY, String(val));
  }
}

/* ══════════════════════════════════════════════
   Liquid Progress Bar
   - Reads the insuranceType from the store to know
     which tunnel (and how many steps) to use
   - Proportional to the SPECIFIC insurance selected
   - Retains its level across navigations (sessionStorage)
   - Spring animation + shimmer + flash
   ══════════════════════════════════════════════ */
export default function StepProgressBar() {
  const pathname = usePathname();
  const insuranceType = useOnboardingStore((s) => s.insuranceType);

  const target = getProgress(pathname, insuranceType);

  // Not in any tunnel → hide the bar
  if (target < 0) return null;

  return <ProgressBarInner target={target} />;
}

/* Separate inner component to avoid hooks-after-early-return */
function ProgressBarInner({ target }: { target: number }) {
  const stored = useRef(getStoredProgress());
  const progress = useMotionValue(stored.current);
  const prevTarget = useRef(stored.current);
  const [flash, setFlash] = useState(false);

  const width = useTransform(progress, (v) => `${v}%`);

  useEffect(() => {
    const controls = animate(progress, target, {
      type: "spring",
      stiffness: 120,
      damping: 25,
      mass: 1,
    });

    storeProgress(target);

    if (target > prevTarget.current) {
      setTimeout(() => {
        setFlash(true);
        setTimeout(() => setFlash(false), 400);
      }, 300);
    }
    prevTarget.current = target;

    return () => controls.stop();
  }, [target, progress]);

  return (
    <div className="w-full h-[3px] bg-surface-container/60 relative overflow-hidden">
      {/* Main bar */}
      <motion.div
        className="absolute top-0 left-0 h-full rounded-r-full"
        style={{
          width,
          background: "var(--color-primary)",
        }}
      />

      {/* Liquid shimmer overlay */}
      <motion.div
        className="absolute top-0 left-0 h-full rounded-r-full overflow-hidden"
        style={{ width }}
      >
        <div
          className="absolute inset-0 animate-[shimmerSlide_2.5s_linear_infinite]"
          style={{
            background:
              `linear-gradient(90deg, transparent 0%, var(--color-shimmer-lo) 40%, var(--color-shimmer-hi) 50%, var(--color-shimmer-lo) 60%, transparent 100%)`,
            backgroundSize: "200% 100%",
          }}
        />
      </motion.div>

      {/* Flash pulse when step completes */}
      {flash && (
        <motion.div
          className="absolute top-0 left-0 h-full rounded-r-full"
          style={{ width }}
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-full h-full bg-[var(--color-shimmer-hi)]" />
        </motion.div>
      )}
    </div>
  );
}
