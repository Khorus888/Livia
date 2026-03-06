"use client";

import { Bot, Zap, Users, ShieldCheck, Unlock, Smartphone } from "lucide-react";

export default function LiviaAdvantages() {
  const advantages = [
    {
      icon: <Bot size={16} className="text-primary" />,
      label: "IA contractuelle 24h/24",
    },
    {
      icon: <Zap size={16} className="text-primary" />,
      label: "Remboursement en 48h",
    },
    {
      icon: <Users size={16} className="text-primary" />,
      label: "6 000 kinés réunis",
    },
    {
      icon: <ShieldCheck size={16} className="text-primary" />,
      label: "Loi Madelin intégrée",
    },
    {
      icon: <Unlock size={16} className="text-primary" />,
      label: "Résiliable à tout moment",
    },
    {
      icon: <Smartphone size={16} className="text-primary" />,
      label: "App tout-en-un",
    },
  ];

  return (
    <div>
      <p className="text-[14px] font-bold text-text-primary mb-3 flex items-center gap-2">
        <span>💎</span>
        Les avantages Livia
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {advantages.map((adv) => (
          <div
            key={adv.label}
            className="flex items-center gap-2.5 bg-surface-card rounded-xl border border-border/40 px-3 py-2.5"
          >
            <div className="w-7 h-7 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
              {adv.icon}
            </div>
            <p className="text-[11px] font-semibold text-text-primary leading-tight">
              {adv.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
