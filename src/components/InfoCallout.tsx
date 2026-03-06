"use client";

import { type LucideIcon } from "lucide-react";

interface InfoCalloutProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

/**
 * Callout informatif réutilisable.
 * Pattern : icône + titre gras + description dans un encart neutre.
 */
export default function InfoCallout({ icon: Icon, title, description }: InfoCalloutProps) {
  return (
    <div className="bg-surface-container/50 rounded-xl px-5 py-4 flex items-start gap-3">
      <Icon size={20} className="text-text-secondary shrink-0 mt-0.5" />
      <div>
        <p className="text-[14px] font-bold text-text-primary">{title}</p>
        <p className="text-[13px] text-text-secondary mt-0.5 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
