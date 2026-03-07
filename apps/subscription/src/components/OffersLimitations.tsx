"use client";

import { memo } from "react";
import { limitations, exclusions } from "@/lib/offersData";
import { X } from "lucide-react";

function OffersLimitations() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Colonne gauche */}
        <div>
          <h3 className="text-[17px] font-bold text-text-primary mb-4">
            Les principales limitations
          </h3>
          <ul className="flex flex-col gap-3.5">
            {limitations.map((item) => (
              <li key={`limit-${item.slice(0, 20)}`} className="flex items-start gap-2">
                <X size={14} strokeWidth={2.5} className="text-text-primary shrink-0 mt-[3px]" />
                <span className="text-[14px] text-text-secondary leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne droite */}
        <div>
          <h3 className="text-[17px] font-bold text-text-primary mb-4">
            Ce qu&apos;on ne couvre pas
          </h3>
          <ul className="flex flex-col gap-3.5">
            {exclusions.map((item) => (
              <li key={`excl-${item.slice(0, 20)}`} className="flex items-start gap-2">
                <X size={14} strokeWidth={2.5} className="text-text-primary shrink-0 mt-[3px]" />
                <span className="text-[14px] text-text-secondary leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default memo(OffersLimitations);
