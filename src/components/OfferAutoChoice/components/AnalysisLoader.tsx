"use client";

import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

interface AnalysisLoaderProps {
  onDone: () => void;
}

export function AnalysisLoader({ onDone }: AnalysisLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [shapeIdx, setShapeIdx] = useState(0);

  useEffect(() => {
    const shapes = setInterval(() => {
      setShapeIdx((prev) => (prev + 1) % 4);
    }, 600);
    return () => clearInterval(shapes);
  }, []);

  const morphShapes = [
    "rounded-[22px]",
    "rounded-[30px_12px_30px_12px]",
    "rounded-full",
    "rounded-[12px_30px_12px_30px]",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 200);
          return 100;
        }
        const step = prev < 60 ? 3 : prev < 85 ? 2 : 1;
        return Math.min(prev + step, 100);
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <section className="w-full">
      <div className="bg-surface-card rounded-card border border-border overflow-hidden p-8 sm:p-12">
        <div className="flex flex-col items-center justify-center py-10 sm:py-16 gap-6">
          <div className="relative">
            <div
              className={`w-20 h-20 ${morphShapes[shapeIdx]} bg-surface-container flex items-center justify-center shape-morph`}
            >
              <Sparkles size={32} className="text-text-primary" />
            </div>
            <div
              className="absolute inset-[-8px] rounded-[28px] border-2 border-transparent border-t-primary animate-spin"
              style={{ animationDuration: "1.2s" }}
            />
          </div>

          <div className="text-center">
            <p className="type-headline text-text-primary">
              Analyse de vos réponses...
            </p>
            <p className="text-[14px] text-text-tertiary mt-2">
              Nous trouvons la meilleure offre pour votre profil
            </p>
          </div>

          {/* Progress bar — noir → vert accent */}
          <div className="w-full max-w-[300px]">
            <div className="h-2.5 bg-surface-container rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-100 ease-out"
                style={{
                  width: `${progress}%`,
                  background: "var(--color-on-secondary-container)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
