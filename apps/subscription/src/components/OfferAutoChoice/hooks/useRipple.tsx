import { useState, useCallback, useRef } from "react";

export function useRipple() {
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const triggerRipple = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      id: Date.now(),
    });
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setRipple(null), 600);
  }, []);

  const RippleSpan = ripple ? (
    <span
      key={ripple.id}
      className="absolute rounded-full bg-[var(--color-ripple)] animate-[rippleExpand_0.6s_ease-out_forwards] pointer-events-none"
      style={{
        left: ripple.x - 50,
        top: ripple.y - 50,
        width: 100,
        height: 100,
      }}
    />
  ) : null;

  return { triggerRipple, RippleSpan };
}
