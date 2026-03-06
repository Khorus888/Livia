"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface SlideToSignProps {
  onSlideComplete: () => void;
  disabled?: boolean;
}

const HANDLE_SIZE = 60;
const TRACK_HEIGHT = 72;
const COMPLETION_THRESHOLD = 0.92;

/**
 * Slider premium "Glissez pour signer" — style Yousign.
 * Handle draggable avec spring physics, progress fill, et snap-to-complete.
 */
export default function SlideToSign({
  onSlideComplete,
  disabled = false,
}: SlideToSignProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const completeTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const [trackWidth, setTrackWidth] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  /* Cleanup timer on unmount */
  useEffect(() => {
    return () => clearTimeout(completeTimerRef.current);
  }, []);

  const x = useMotionValue(0);
  const maxDrag = Math.max(0, trackWidth - HANDLE_SIZE - 12);

  /* Track width measurement */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => setTrackWidth(el.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Derived values */
  const progress = useTransform(x, [0, maxDrag || 1], [0, 1]);
  const fillWidth = useTransform(x, (v) => v + HANDLE_SIZE + 6);
  const textOpacity = useTransform(progress, [0, 0.3], [1, 0]);
  const checkScale = useTransform(progress, [0.85, 1], [0, 1]);

  /* Handle drag end */
  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    if (completed || disabled) return;

    const currentProgress = maxDrag > 0 ? x.get() / maxDrag : 0;

    if (currentProgress >= COMPLETION_THRESHOLD) {
      /* Snap to end */
      animate(x, maxDrag, {
        type: "spring",
        stiffness: 400,
        damping: 30,
      });
      setCompleted(true);
      clearTimeout(completeTimerRef.current);
      completeTimerRef.current = setTimeout(() => onSlideComplete(), 400);
    } else {
      /* Spring back to start */
      animate(x, 0, {
        type: "spring",
        stiffness: 300,
        damping: 25,
      });
    }
  }, [x, maxDrag, completed, disabled, onSlideComplete]);

  return (
    <div className="w-full max-w-[500px] mx-auto">
      {/* Track */}
      <div
        ref={trackRef}
        className={`relative overflow-hidden select-none ${
          disabled ? "opacity-50 pointer-events-none" : ""
        }`}
        style={{
          height: TRACK_HEIGHT,
          borderRadius: TRACK_HEIGHT / 2,
          background: "var(--color-slider-track)",
        }}
      >
        {/* Progress fill */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: fillWidth,
            background: completed
              ? "var(--color-slider-complete)"
              : "var(--color-slider-fill)",
            opacity: completed ? 0.15 : 0.08,
          }}
        />

        {/* Center text */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: textOpacity }}
        >
          <span
            className="text-[14px] font-semibold tracking-wide"
            style={{ color: "var(--color-text-secondary)", paddingLeft: HANDLE_SIZE }}
          >
            Glissez pour signer &rarr;
          </span>
        </motion.div>

        {/* Completed text */}
        {completed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <span className="text-[14px] font-bold text-primary">
              Signé !
            </span>
          </motion.div>
        )}

        {/* Shimmer effect — ambient animation on idle */}
        {!isDragging && !completed && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            style={{
              background: "linear-gradient(90deg, transparent, var(--color-slider-shimmer), transparent)",
              width: "30%",
            }}
          />
        )}

        {/* Draggable handle */}
        <motion.div
          role="slider"
          aria-label="Glissez pour signer"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completed ? 100 : Math.round((maxDrag > 0 ? x.get() / maxDrag : 0) * 100)}
          aria-valuetext={completed ? "Signé" : "Glissez pour signer"}
          tabIndex={0}
          onKeyDown={(e: React.KeyboardEvent) => {
            if (completed || disabled) return;
            const step = maxDrag / 10;
            const current = x.get();
            switch (e.key) {
              case "ArrowRight":
                e.preventDefault();
                animate(x, Math.min(current + step, maxDrag), { type: "spring", stiffness: 300, damping: 25 });
                break;
              case "ArrowLeft":
                e.preventDefault();
                animate(x, Math.max(current - step, 0), { type: "spring", stiffness: 300, damping: 25 });
                break;
              case "End":
                e.preventDefault();
                animate(x, maxDrag, { type: "spring", stiffness: 400, damping: 30 });
                setCompleted(true);
                clearTimeout(completeTimerRef.current);
                completeTimerRef.current = setTimeout(() => onSlideComplete(), 400);
                break;
              case "Home":
                e.preventDefault();
                animate(x, 0, { type: "spring", stiffness: 300, damping: 25 });
                break;
            }
          }}
          drag={completed ? false : "x"}
          dragConstraints={{ left: 0, right: maxDrag }}
          dragElastic={0}
          dragMomentum={false}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          style={{ x }}
          whileHover={completed ? {} : { scale: 1.04 }}
          whileDrag={{ scale: 1.08 }}
          className="absolute top-[6px] left-[6px] cursor-grab active:cursor-grabbing z-10"
        >
          <div
            className="flex items-center justify-center rounded-full shadow-elevated transition-colors duration-300"
            style={{
              width: HANDLE_SIZE,
              height: HANDLE_SIZE,
              background: completed
                ? "var(--color-slider-complete)"
                : "var(--color-slider-handle)",
            }}
          >
            {completed ? (
              <motion.div style={{ scale: checkScale }}>
                <Check size={24} strokeWidth={2.5} className="text-text-inverse" />
              </motion.div>
            ) : (
              <ArrowRight size={22} strokeWidth={2.5} className="text-text-inverse" />
            )}
          </div>
        </motion.div>
      </div>

      {/* Security badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-center gap-2 mt-4"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-text-tertiary" aria-hidden="true">
          <path
            d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-[11px] text-text-tertiary">
          Signature électronique sécurisée — conforme eIDAS
        </p>
      </motion.div>
    </div>
  );
}
