"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import type { ApiFeature } from "../hooks/useAddressFetch";

interface SuggestionsListProps {
  isOpen: boolean;
  suggestions: ApiFeature[];
  highlightedIndex: number;
  onSelect: (feature: ApiFeature) => void;
}

export const SuggestionsList: React.FC<SuggestionsListProps> = ({
  isOpen,
  suggestions,
  highlightedIndex,
  onSelect,
}) => {
  return (
    <AnimatePresence>
      {isOpen && suggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
          className="absolute left-0 right-0 mt-2 z-50 bg-surface-card border border-border rounded-xl shadow-elevated overflow-hidden"
          role="region"
          aria-live="polite"
          aria-label="Résultats de suggestions d'adresse"
        >
          <ul
            id="address-suggestions-listbox"
            role="listbox"
            aria-label="Suggestions d'adresse"
            className="max-h-64 overflow-y-auto"
          >
            {suggestions.map((feature, index) => (
              <motion.li
                key={`${feature.properties.label}-${index}`}
                id={`address-suggestion-${index}`}
                role="option"
                aria-selected={index === highlightedIndex}
                onClick={() => onSelect(feature)}
                className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
                  index === highlightedIndex
                    ? "bg-surface-secondary"
                    : "hover:bg-surface-secondary"
                }`}
              >
                <MapPin size={18} className="text-text-secondary flex-shrink-0" aria-hidden="true" />
                <span className="text-[15px] text-text-primary truncate">
                  {feature.properties.label}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

SuggestionsList.displayName = "SuggestionsList";
