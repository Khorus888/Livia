"use client";

import { type LucideIcon } from "lucide-react";

interface FormSectionHeaderProps {
  icon: LucideIcon;
  title: string;
}

/**
 * En-tête de section de formulaire réutilisable.
 * Pattern : icône dans un badge carré + titre.
 */
export default function FormSectionHeader({ icon: Icon, title }: FormSectionHeaderProps) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center">
        <Icon size={16} className="text-primary" />
      </div>
      <h2 className="text-[18px] font-bold text-text-primary">{title}</h2>
    </div>
  );
}
